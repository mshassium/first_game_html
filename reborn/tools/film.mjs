// Съёмка эффекта ровными кадрами: node tools/film.mjs S I … → captures/film_<буква>/sheet.jpg. Нужна свежая сборка dist/.
import { chromium } from 'playwright';
import { preview } from 'vite';
import { mkdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
const server = await preview({ preview: { port: 0, host: '127.0.0.1' }, logLevel: 'error' });
const url = `http://127.0.0.1:${server.httpServer.address().port}/`, browser = await chromium.launch({ args: ['--use-angle=metal', '--enable-gpu'] });
let bad = 0;
await Promise.all(process.argv.slice(2).map(async (name) => {
  const out = `.studioigor/captures/film_${name}`; mkdirSync(out, { recursive: true });
  const page = await browser.newPage({ viewport: { width: 450, height: 800 } });
  page.on('pageerror', (e) => { bad++; console.log(name, e.message); });
  await page.goto(url + '?film'); await page.waitForFunction('window.__GAME__?.ready');
  const run = (ms, js = '') => page.evaluate(async ([ms, js]) => { const g = window.__GAME__; if (js) eval(js); for (let i = 0; i < ms; i += 20) { g.frame(20); await 0; await 0; await new Promise((r) => setTimeout(r)); } }, [ms, js]);
  await run(3000, name === 'win' ? "g.table.me.I.length||0" : '');
  if (name === 'win') { await run(3000, "void g.table.deal('RSIFT','FIST','FIIRRS')"); await run(2600, 'void g.table.play(g.table.hand[0])'); }
  else await run(20, `void g.table.play(g.table.hand.find((c)=>c.letter==='${name}'))`);
  const files = [];
  for (let i = 0; i < 18; i++) { await run(name === 'win' ? 220 : 180); const f = `${out}/f${String(i).padStart(2, '0')}.jpg`; await page.screenshot({ path: f, type: 'jpeg', quality: 88 }); files.push(f); }
  execFileSync('magick', ['montage', ...files, '-tile', '9x', '-geometry', '300x+3+3', '-background', '#111', `${out}/sheet.jpg`]);
}));
await browser.close(); await server.close();
console.log(bad ? `ошибок ${bad}` : 'снято'); process.exit(bad ? 1 : 0);
