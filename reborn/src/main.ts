import * as THREE from 'three';
import { loadArt } from './view/assets';
import { advance, resetClock } from './view/clock';
import { Sparks } from './view/fx';
import { Stage, wx, wy } from './view/stage';
import { Table } from './view/table';
import { hush, mood, play, toggleMute, unlock } from './view/sound';
import { run } from './game';
import type { Level } from './core/ai';
import { Menu } from './ui/menu';
import { settings } from './settings';
import { NetMatch, TURN } from './net/match';
import { runOnline } from './online';
import { Hud } from './ui/hud';
import { Lobby, words } from './ui/lobby';
import { LAYOUT } from './data/tuning';

declare global { interface Window { __GAME__?: { ready: boolean; table: Table; frame: (ms: number) => void; games: boolean[] }; __metrics?: Record<string, unknown> } }

/** Экран загрузки из index.html: полоса, а если не вышло — понятные слова и кнопка. */
const curtain = document.getElementById('load')!;
function fail(text: string): never {
  const p = document.createElement('p'), b = document.createElement('button'); p.textContent = text; b.textContent = 'Попробовать ещё раз'; b.onclick = () => location.reload();
  curtain.querySelector('i')?.remove(); curtain.append(p, b); throw new Error(text);
}
const renderer = (() => { try { return new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' }); } catch { return fail('Браузер не смог включить графику. Открой игру в Safari или Chrome.'); } })();
renderer.setPixelRatio(Math.min(2, devicePixelRatio));
document.body.append(renderer.domElement);
await loadArt(Math.min(4, renderer.capabilities.getMaxAnisotropy()), (k) => curtain.style.setProperty('--p', String(k))).catch(() => fail('Игра не загрузилась. Проверь интернет.'));

const stage = new Stage(), sparks = new Sparks(stage.scene), table = new Table(stage, sparks);
const query = new URLSearchParams(location.search), film = query.has('film'), auto = query.has('auto'), games: boolean[] = [];
if (query.has('ai')) settings.level = query.get('ai') as Level;
let paused = false, menuUp = false, ticked = 0;
const begin = (resume: boolean) => { paused = menuUp = false; stage.menu.t = 0; void run(table, resume, auto, (won) => { games.push(won); return new Promise((again) => { if (auto) again(); else menu.over(again); }); }); };
let net: NetMatch | null = null;
/** Уйти из партии по сети: на сервере она закончена или закончится сама. */
const unplug = () => { if (net?.over) net.leave(); net?.stop(); net = null; menu.online = false; stage.fuse = null; hud.close(); };
const REASON: Record<string, [string, string]> = { TIMEOUT: ['Соперник не успел сходить', 'Время на ход вышло'], SURRENDER: ['Соперник сдался', 'Партия сдана'] };
/** Партии по сети одна за другой, пока оба хотят реванша. */
async function duel(first: NetMatch) {
  for (let n: NetMatch | null = first; n; ) {
    net = n; const now: NetMatch = n; paused = menuUp = false; menu.online = true; menu.show('game'); stage.menu.t = 0; mood('game'); hud.open(now);
    const won = await runOnline(table, now, import.meta.env.DEV && query.has('bot')); if (won === null) return;
    games.push(won); const why = REASON[now.view.state.split('\n')[7].split(';')[1]]?.[won ? 0 : 1] ?? '';
    const next = await new Promise<string>((go) => {
      let asked = false;
      const news = () => { const { left, rematch, next } = now.view.note; if (next) return go(next); if (left) menu.say('Соперник ушёл', true); else if (asked) menu.say(`Ждём ответа: ${now.foe}`, true); else if (rematch) menu.say(`${now.foe} зовёт сыграть ещё раз`); else menu.say(why); };
      menu.over(() => { asked = true; news(); now.rematch().then((id) => { if (id) go(id); }, (e) => { asked = false; menu.say(words(e)); }); }); now.onNote = news; news(); void now.refresh();
    });
    if (net !== now) return;
    now.stop(); hud.close();
    for (let i = 0; i < 5; i++) { n = await NetMatch.current(true).catch(() => null); if (n?.id === next || net !== now) break; n?.stop(); n = null; await new Promise((r) => setTimeout(r, 700)); }
    if (net !== now) { n?.stop(); return; }
    if (!n) { unplug(); leave(); menu.show('menu'); }
  }
}
const leave = () => { resetClock(); table.clear(); paused = menuUp = false; stage.menu.t = 1; mood('menu'); };
const menu = new Menu({ start: begin, online: () => void lobby.open(), surrender: () => { net?.surrender().catch(() => net?.refresh()); }, pause: (on) => { paused = on && !net; menuUp = on; }, leave: () => { unplug(); leave(); } });
const hud = new Hud((x, y) => { const k = innerHeight / Math.max(LAYOUT.h, (LAYOUT.w * innerHeight) / innerWidth); return [innerWidth / 2 + wx(x) * k, innerHeight / 2 - wy(y) * k, k]; });
const lobby = new Lobby(menu, (n) => { resetClock(); table.clear(); void duel(n); });
// закрыли вкладку, пока ждали: стол не должен остаться пустым
addEventListener('pagehide', () => { if (!net) lobby.close(); });

function resize() {
  renderer.setSize(innerWidth, innerHeight); if (stage.resize(innerWidth / innerHeight)) table.relayout();
  sparks.resize(innerHeight * renderer.getPixelRatio(), stage.camera.fov);
  const k = innerHeight / Math.max(LAYOUT.h, (LAYOUT.w * innerHeight) / innerWidth);
  menu.place(innerWidth / 2 + wx(LAYOUT.gear[0]) * k, innerHeight / 2 - wy(LAYOUT.gear[1]) * k, Math.max(40, 92 * k)); hud.place();
}
addEventListener('resize', resize); resize();

const ray = new THREE.Raycaster(), ground = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0), at = new THREE.Vector3();
function world(e: PointerEvent) {
  ray.setFromCamera(new THREE.Vector2((e.clientX / innerWidth) * 2 - 1, 1 - (e.clientY / innerHeight) * 2), stage.camera);
  ray.ray.intersectPlane(ground, at); return at;
}
const onTable = (e: Event) => e.target === renderer.domElement && !paused && !menuUp && stage.menu.t === 0;
addEventListener('pointermove', (e) => { if (!onTable(e)) return; const p = world(e); table.point(p.x, p.y); });
// звук телефон разрешает по отпусканию пальца, компьютер — по нажатию
for (const e of ['touchend', 'mousedown', 'click', 'keydown']) addEventListener(e, () => void unlock(), { capture: true });
document.addEventListener('visibilitychange', () => hush(document.hidden));
addEventListener('pointerdown', (e) => { if (!onTable(e)) return; const p = world(e); table.point(p.x, p.y); });
addEventListener('pointerup', (e) => { if (!onTable(e)) return; const p = world(e); table.tap(p.x, p.y); });
addEventListener('keydown', (e) => { if (e.code === 'KeyM' && !(e.target instanceof HTMLInputElement)) toggleMute(); });

let t = 0, frames = 0, calls = 0, last = performance.now();
const spent: number[] = [];
function frame(dt: number) {
  t += dt / 1000; frames++;
  if (net && !net.over) {
    const left = net.left(), s = net.view.state.split('\n'), mine = (s[6].split(';')[0] || s[3].split(';')[0]) === 'YOU'; stage.fuse = { k: Math.max(0, Math.min(1, left / TURN)), mine };
    if (mine && left < 10 && left > 0 && Math.ceil(left) !== ticked) { ticked = Math.ceil(left); play('choose', 0, 0.35); }
  } else stage.fuse = null;
  advance(dt);
  for (let i = 0; i < 4; i++) { const h = dt / 4000; stage.step(h, t); table.step(h, stage.dim.v); }
  sparks.step(dt / 1000, t); table.glowStep(dt / 1000, t);
  renderer.render(stage.scene, stage.camera); calls = Math.max(calls, renderer.info.render.calls);
}
// ?film — съёмка: время двигает скрипт, кадры ровные при любой нагрузке
window.__GAME__ = { ready: true, table, frame, games };
if (!film) renderer.setAnimationLoop((ms) => {
  const raw = Math.max(0, ms - last); last = ms;
  if (frames > 60) { spent.push(raw); if (spent.length > 240) spent.shift(); }
  frame(paused ? 0 : Math.min(50, raw));
  if (frames % 30 === 0) { const s = [...spent].sort((a, b) => a - b); window.__metrics = { frames, medianMs: s[s.length >> 1], p99Ms: s[Math.floor(s.length * 0.99)], maxDrawCalls: calls, ratio: renderer.getPixelRatio() };
    // телефон не успевает — чуть снижаем чёткость, плавность важнее
    if (spent.length === 240 && s[120] > 36 && renderer.getPixelRatio() > 1) { renderer.setPixelRatio(Math.max(1, renderer.getPixelRatio() - 0.25)); resize(); spent.length = 0; } }
});
// съёмка и проверки начинают сразу с партии
if (film) curtain.remove(); else { curtain.style.opacity = '0'; curtain.style.pointerEvents = 'none'; setTimeout(() => curtain.remove(), 600); }
if (film || auto) { stage.menu.set(0); menu.show('game'); begin(false); } else menu.show('menu');
