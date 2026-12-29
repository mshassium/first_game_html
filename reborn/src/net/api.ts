/** Связь с сервером: вход без регистрации, запросы и поток изменений. Сервер — ../server. */
const local = import.meta.env.DEV ? new URLSearchParams(location.search).get('server') : null;
const API = local ?? 'https://first-game-api.vercel.app', BASE = local ?? 'https://zugfqmlvohvxqdfbmiee.supabase.co';
/** Открытый ключ: он и должен быть в клиенте, доступ к данным закрывают правила базы. */
const KEY = 'sb_publishable_PninOTHDbXfn-x60uKmYNw_8P_qtzJ9', STORE = 'reborn.net';

export class NetError extends Error { constructor(public code: string) { super(code); } }

interface Me { access: string; refresh: string; until: number; name: string }
const me: Me = { access: '', refresh: '', until: 0, name: '', ...(() => { try { return JSON.parse(localStorage.getItem(STORE) ?? '{}'); } catch { return {}; } })() };
const keep = () => localStorage.setItem(STORE, JSON.stringify(me));
export const myName = () => me.name;
const myId = (): string => JSON.parse(atob(me.access.split('.')[1].replaceAll('-', '+').replaceAll('_', '/'))).sub;

async function request(url: string, body: unknown, headers: Record<string, string>) {
  let r: Response;
  try { r = await fetch(url, { method: body === undefined ? 'GET' : 'POST', headers: { 'Content-Type': 'application/json', ...headers }, body: body === undefined ? undefined : JSON.stringify(body), signal: AbortSignal.timeout(12000) }); } catch { throw new NetError('offline'); }
  const out = await r.json().catch(() => ({}));
  if (!r.ok) throw new NetError(out.error ?? (r.status >= 500 ? 'server_error' : String(r.status)));
  return out;
}

let entering: Promise<void> | null = null;
/** Анонимный игрок живёт в этом браузере: после перезагрузки возвращается тот же. */
function enter() {
  return (entering ??= (async () => {
    const auth = async (path: string, body: unknown) => { const s = await request(`${BASE}/auth/v1/${path}`, body, { apikey: KEY }); Object.assign(me, { access: s.access_token, refresh: s.refresh_token, until: Date.now() + s.expires_in * 1000 }); keep(); };
    if (me.refresh) try { return await auth('token?grant_type=refresh_token', { refresh_token: me.refresh }); } catch (e) { if ((e as NetError).code === 'offline' || (e as NetError).code === 'server_error') throw e; }
    await auth('signup', {});
  })().finally(() => { entering = null; }));
}

export async function call<T>(path: string, body?: unknown): Promise<T> {
  if (me.until < Date.now() + 60_000) await enter();
  const go = () => request(`${API}/api/${path}`, body, { Authorization: `Bearer ${me.access}` });
  try { return await go(); } catch (e) { if ((e as NetError).code !== 'unauthorized') throw e; await enter(); return go(); }
}

export async function rename(name: string) { await call('profile', { nickname: name }); me.name = name; keep(); }

/** Поток изменений своей партии (протокол Phoenix). Оборвался — поднимается сам; пока его нет, партию спасает опрос. */
export function listen(onRow: (row: Record<string, unknown>) => void, onLive: (live: boolean) => void): () => void {
  let ws: WebSocket | null = null, closed = false, tries = 0, ref = 0, retry = 0;
  const send = (topic: string, event: string, payload: unknown) => ws?.readyState === 1 && ws.send(JSON.stringify({ topic, event, payload, ref: String(++ref) }));
  const open = () => {
    ws = new WebSocket(`${BASE.replace('http', 'ws')}/realtime/v1/websocket?apikey=${KEY}&vsn=1.0.0`);
    ws.onopen = () => send('realtime:match', 'phx_join', { config: { postgres_changes: [{ event: '*', schema: 'public', table: 'match_views', filter: `player_id=eq.${myId()}` }] }, access_token: me.access });
    ws.onmessage = (e) => {
      const m = JSON.parse(e.data);
      if (m.event === 'phx_reply' && m.topic === 'realtime:match') { if (m.payload.status !== 'ok') ws?.close(); }
      // подписку принимают сразу, а строки пойдут только после этого подтверждения
      else if (m.event === 'system' && m.payload.status === 'ok' && m.payload.extension === 'postgres_changes') { tries = 0; onLive(true); }
      else if (m.event === 'postgres_changes' && m.payload.data?.record) onRow(m.payload.data.record);
      else if (m.event === 'system' && m.payload.status === 'error') ws?.close();
    };
    ws.onclose = () => { onLive(false); if (!closed) retry = window.setTimeout(() => { if (me.until < Date.now() + 60_000) enter().then(open, open); else open(); }, Math.min(20_000, 1000 * 2 ** tries++)); };
  };
  open();
  const beat = window.setInterval(() => send('phoenix', 'heartbeat', {}), 25_000);
  return () => { closed = true; clearInterval(beat); clearTimeout(retry); ws?.close(); };
}
