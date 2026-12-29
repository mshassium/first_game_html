/**
 * Весь сервер на своём компьютере: временный Postgres с настоящими миграциями,
 * сама серверная функция и ровно столько Supabase, сколько ей нужно — вход,
 * REST и поток изменений. Настоящую базу не трогает, после выхода ничего не
 * остаётся.
 *
 *   node checks/local.mjs [порт]      база и сервер живут, пока не нажать Ctrl+C
 */
import { execFile, execFileSync, spawn } from 'node:child_process';
import { createHash, randomUUID } from 'node:crypto';
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';

const port = Number(process.argv[2] ?? 5191), base = `http://127.0.0.1:${port}`;
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'first-db-')), data = path.join(dir, 'data');
execFileSync('initdb', ['-D', data, '-U', 'postgres', '-A', 'trust', '-E', 'UTF8', '--locale=C', '--no-sync'], { stdio: 'ignore' });
const db = spawn('postgres', ['-D', data, '-k', dir, '-c', 'listen_addresses=', '-c', 'fsync=off', '-c', 'max_connections=60'], { stdio: 'ignore' });
const stop = () => { db.kill('SIGINT'); setTimeout(() => { fs.rmSync(dir, { recursive: true, force: true }); process.exit(0); }, 400); };
process.on('SIGINT', stop); process.on('SIGTERM', stop);

const run = promisify(execFile), args = ['-h', dir, '-U', 'postgres', '-d', 'postgres', '-v', 'ON_ERROR_STOP=1', '-qAt'];
for (let i = 0; ; i++) { try { execFileSync('psql', [...args, '-c', 'select 1'], { stdio: 'ignore' }); break; } catch (e) { if (i > 80) throw e; await new Promise((r) => setTimeout(r, 100)); } }
execFileSync('psql', [...args, '-c', `create role anon; create role authenticated; create role service_role; create schema extensions; create schema auth;
  create table auth.users (id uuid primary key); create function auth.uid() returns uuid language sql as 'select null::uuid'; create publication supabase_realtime;`]);
const migrations = fileURLToPath(new URL('../supabase/migrations/', import.meta.url));
for (const f of fs.readdirSync(migrations).sort()) execFileSync('psql', [...args, '-f', path.join(migrations, f)], { stdio: ['ignore', 'ignore', 'inherit'] });

const lit = (v) => (v === null || v === undefined ? 'null' : `'${String(typeof v === 'object' ? JSON.stringify(v) : v).replaceAll("'", "''")}'`);
const query = async (sql) => { const { stdout } = await run('psql', [...args, '-c', sql], { maxBuffer: 1 << 26 }); return JSON.parse(stdout.trim() || 'null'); };
const rows = (sql) => query(`with q as (${sql}) select coalesce(json_agg(q), '[]') from q`);

// ------------------------------------------------------------- REST как у Supabase
const OPS = { eq: '=', neq: '<>', gte: '>=', lte: '<=', gt: '>', lt: '<' };
function condition(column, raw) {
  const [, op, value] = raw.match(/^(\w+)\.(.*)$/s);
  if (op === 'is') return `${column} is ${value}`;
  if (op === 'in') return `${column} in (${value.slice(1, -1).split(',').map(lit)})`;
  return `${column} ${OPS[op]} ${lit(value)}`;
}
function where(params) {
  const list = [];
  for (const [k, v] of params) {
    if (['select', 'order', 'limit'].includes(k)) continue;
    list.push(k === 'or' ? `(${v.slice(1, -1).split(',').map((p) => { const i = p.indexOf('.'); return condition(p.slice(0, i), p.slice(i + 1)); }).join(' or ')})` : condition(k, v));
  }
  return list.length ? `where ${list.join(' and ')}` : '';
}
const KEYS = { profiles: ['id'], match_views: ['match_id', 'player_id'] };
async function rest(method, table, params, body, prefer) {
  if (table.startsWith('rpc/')) {
    const name = table.slice(4), call = Object.entries(body ?? {}).map(([k, v]) => `${k} => ${lit(v)}`).join(', ');
    if (name === 'leave_note') { await query(`select to_json(public.leave_note(${call})::text)`); publish(await rows(`select * from match_views where match_id=${lit(body.p_match)} and player_id=${lit(body.p_player)}`)); return null; }
    if (name === 'expire_matches') return rows(`select * from public.${name}(${call})`);
    return query(`select to_json(public.${name}(${call}))`);
  }
  if (method === 'GET') { const o = params.get('order'), l = params.get('limit'); return rows(`select ${params.get('select') ?? '*'} from ${table} ${where(params)} ${o ? `order by ${o.replace('.', ' ')}` : ''} ${l ? `limit ${+l}` : ''}`); }
  let out;
  if (method === 'POST') {
    const list = [].concat(body), cols = Object.keys(list[0]), key = KEYS[table];
    const merge = prefer.includes('merge-duplicates') ? `on conflict (${key}) do update set ${cols.filter((c) => !key.includes(c)).map((c) => `${c}=excluded.${c}`)}` : '';
    out = await rows(`insert into ${table} (${cols}) values ${list.map((r) => `(${cols.map((c) => lit(r[c]))})`)} ${merge} returning *`);
  } else if (method === 'PATCH') out = await rows(`update ${table} set ${Object.entries(body).map(([k, v]) => `${k}=${lit(v)}`)} ${where(params)} returning *`);
  else out = await rows(`delete from ${table} ${where(params)} returning *`);
  if (table === 'match_views' && method !== 'DELETE') publish(out);
  return out;
}

// ---------------------------------------------------------------- поток изменений
const sockets = new Map();
function send(socket, value) {
  const text = Buffer.from(JSON.stringify(value)), n = text.length;
  const head = n < 126 ? Buffer.from([0x81, n]) : Buffer.from([0x81, 126, n >> 8, n & 255]);
  if (n > 65535) throw new Error('кадр слишком длинный'); socket.write(Buffer.concat([head, text]));
}
const publish = (list) => { for (const record of list) for (const [s, player] of sockets) if (player === record.player_id) send(s, { topic: 'realtime:match', event: 'postgres_changes', payload: { data: { record } } }); };
function upgrade(req, socket) {
  socket.write(`HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Accept: ${createHash('sha1').update(req.headers['sec-websocket-key'] + '258EAFA5-E914-47DA-95CA-C5AB0DC85B11').digest('base64')}\r\n\r\n`);
  let buf = Buffer.alloc(0); const bye = () => sockets.delete(socket); socket.on('close', bye); socket.on('error', bye);
  socket.on('data', (chunk) => {
    buf = Buffer.concat([buf, chunk]);
    for (;;) {
      if (buf.length < 2) return;
      let n = buf[1] & 127, at = 2; if (n === 126) { if (buf.length < 4) return; n = buf.readUInt16BE(2); at = 4; }
      if (buf.length < at + 4 + n) return;
      const mask = buf.subarray(at, at + 4), body = Buffer.from(buf.subarray(at + 4, at + 4 + n)).map((b, i) => b ^ mask[i % 4]), op = buf[0] & 15; buf = buf.subarray(at + 4 + n);
      if (op === 8) { socket.end(); return; } if (op !== 1) continue;
      const m = JSON.parse(body.toString());
      if (m.event === 'phx_join') sockets.set(socket, sub(m.payload.access_token));
      send(socket, { topic: m.topic, event: 'phx_reply', ref: m.ref, payload: { status: 'ok', response: {} } });
      if (m.event === 'phx_join') send(socket, { topic: m.topic, event: 'system', payload: { status: 'ok', extension: 'postgres_changes' } });
    }
  });
}

// ------------------------------------------------------------------------- вход
const b64 = (v) => Buffer.from(JSON.stringify(v)).toString('base64url');
const session = (id) => ({ access_token: `${b64({})}.${b64({ sub: id })}.local`, refresh_token: id, expires_in: 3600, user: { id } });
const sub = (token) => { try { return JSON.parse(Buffer.from(token.split('.')[1], 'base64url')).sub ?? null; } catch { return null; } };
async function auth(route, body, req) {
  if (route === 'user') { const id = sub((req.headers.authorization ?? '').slice(7)); return id ? { id } : null; }
  const id = route === 'signup' ? randomUUID() : body.refresh_token;
  if (route === 'signup') await query(`insert into auth.users values (${lit(id)})`);
  return session(id);
}

Object.assign(process.env, { SUPABASE_URL: base, SUPABASE_SECRET_KEY: 'local', SUPABASE_PUBLISHABLE_KEY: 'local' });
const { default: api } = await import('../api/index.js');
http.createServer(async (req, res) => {
  const url = new URL(req.url, base);
  if (url.pathname.startsWith('/api')) return api(req, res);
  res.setHeader('Access-Control-Allow-Origin', '*'); res.setHeader('Access-Control-Allow-Headers', '*,Authorization'); res.setHeader('Content-Type', 'application/json');
  if (req.method === 'OPTIONS') return res.end();
  try {
    const chunks = []; for await (const c of req) chunks.push(c);
    const body = chunks.length ? JSON.parse(Buffer.concat(chunks)) : null, [, kind, , ...rest_] = url.pathname.split('/'), route = rest_.join('/');
    const out = kind === 'auth' ? await auth(route, body, req) : await rest(req.method, route, url.searchParams, body, req.headers.prefer ?? '');
    if (kind === 'auth' && !out) res.statusCode = 401;
    res.end(JSON.stringify(out));
  } catch (e) { console.error(String(e.stderr || e).slice(0, 600)); res.statusCode = 500; res.end('{}'); }
}).on('upgrade', upgrade).listen(port, '127.0.0.1', () => console.log(`готово: ${base}`));
