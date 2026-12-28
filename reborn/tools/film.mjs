// Съёмка целых партий ИИ против ИИ управляемым временем. Нужна свежая сборка dist/.
// node tools/film.mjs [партий=2] → captures/film/<событие>/: по 12 кадров на каждый вид события, листы и сверка стола с правилами.
import { chromium } from 'playwright';
import { preview } from 'vite';
import { mkdirSync, rmSync } from 'node:fs';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
const GAMES = +(process.argv[2] ?? 2), SHOTS = 12, OUT = '.studioigor/captures/film';
rmSync(OUT, { recursive: true, force: true });
const server = await preview({ preview: { port: 0, host: '127.0.0.1' }, logLevel: 'error' });
const url = `http://127.0.0.1:${server.httpServer.address().port}/?film&auto`, browser = await chromium.launch({ args: ['--use-angle=metal', '--enable-gpu'] });
const errors = [], shots = {}, turns = []; let owner = {};
await Promise.all([0, 1, 2].map(async (w) => {
  const page = await browser.newPage({ viewport: { width: 450, height: 800 } });
  page.on('pageerror', (e) => errors.push(e.message)); page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  await page.goto(url); await page.waitForFunction('window.__GAME__?.ready');
  let last = '', clock = 0, foeFrom = 0;
  for (let i = 0; i < 6000; i++) {
    const r = await page.evaluate(async () => { const g = window.__GAME__; for (let i = 0; i < 9; i++) { g.frame(20); await new Promise((r) => setTimeout(r)); } return { now: g.table.now, games: g.games.length }; });
    clock += 180;
    if (r.now !== last) { if (r.now === 'TURN_foe') foeFrom = clock; if (r.now === 'TURN_me' && foeFrom) { turns.push(clock - foeFrom); foeFrom = 0; } last = r.now; if (!owner[last]) { owner[last] = w; shots[last] = []; } }
    if (owner[last] === w && shots[last].length < SHOTS) { mkdirSync(`${OUT}/${last}`, { recursive: true }); const f = `${OUT}/${last}/f${String(shots[last].length).padStart(2, '0')}.jpg`; shots[last].push(f); await page.screenshot({ path: f, type: 'jpeg', quality: 86 }); }
    if (r.games >= GAMES) break;
  }
}));
await browser.close(); await server.close();
await Promise.all(Object.entries(shots).filter(([, f]) => f.length).map(([k, f]) => promisify(execFile)('magick', ['montage', ...f, '-tile', '12x', '-geometry', '225x+2+2', '-background', '#111', `${OUT}/${k}.jpg`])));
turns.sort((a, b) => a - b);
console.log('события:', Object.keys(shots).join(' ')); console.log(`ход соперника, с: медиана ${turns[turns.length >> 1] / 1000}, самый долгий ${turns.at(-1) / 1000}, ходов ${turns.length}`);
console.log(errors.length ? `ОШИБКИ ${errors.length}: ${[...new Set(errors)].slice(0, 5).join('\n')}` : 'ошибок нет'); process.exit(errors.length ? 1 : 0);
