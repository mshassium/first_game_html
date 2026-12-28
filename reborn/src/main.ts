import * as THREE from 'three';
import { loadArt } from './view/assets';
import { advance, resetClock } from './view/clock';
import { Sparks } from './view/fx';
import { Stage, wx, wy } from './view/stage';
import { Table } from './view/table';
import { mood, toggleMute, unlock } from './view/sound';
import { run } from './game';
import type { Level } from './core/ai';
import { Menu } from './ui/menu';
import { settings } from './settings';
import { LAYOUT } from './data/tuning';

declare global { interface Window { __GAME__?: { ready: boolean; table: Table; frame: (ms: number) => void; games: boolean[] }; __metrics?: Record<string, unknown> } }

const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(2, devicePixelRatio));
document.body.append(renderer.domElement);
await loadArt(Math.min(4, renderer.capabilities.getMaxAnisotropy()));

const stage = new Stage(), sparks = new Sparks(stage.scene), table = new Table(stage, sparks);
const query = new URLSearchParams(location.search), film = query.has('film'), auto = query.has('auto'), games: boolean[] = [];
if (query.has('ai')) settings.level = query.get('ai') as Level;
let paused = false;
const begin = (resume: boolean) => { paused = false; stage.menu.t = 0; void run(table, resume, auto, (won) => games.push(won)); };
const menu = new Menu({ start: begin, pause: (on) => { paused = on; }, leave: () => { resetClock(); table.clear(); paused = false; stage.menu.t = 1; mood('menu'); } });

function resize() {
  renderer.setSize(innerWidth, innerHeight); stage.resize(innerWidth / innerHeight);
  sparks.resize(innerHeight * renderer.getPixelRatio(), stage.camera.fov);
  const k = innerHeight / Math.max(LAYOUT.h, (LAYOUT.w * innerHeight) / innerWidth);
  menu.place(innerWidth / 2 + wx(1010) * k, innerHeight / 2 - wy(LAYOUT.midY) * k, Math.max(40, 92 * k));
}
addEventListener('resize', resize); resize();

const ray = new THREE.Raycaster(), ground = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0), at = new THREE.Vector3();
function world(e: PointerEvent) {
  ray.setFromCamera(new THREE.Vector2((e.clientX / innerWidth) * 2 - 1, 1 - (e.clientY / innerHeight) * 2), stage.camera);
  ray.ray.intersectPlane(ground, at); return at;
}
const onTable = (e: Event) => e.target === renderer.domElement && !paused && stage.menu.t === 0;
addEventListener('pointermove', (e) => { if (!onTable(e)) return; const p = world(e); table.point(p.x, p.y); });
addEventListener('pointerdown', (e) => { void unlock(); if (!onTable(e)) return; const p = world(e); table.point(p.x, p.y); });
addEventListener('pointerup', (e) => { if (!onTable(e)) return; const p = world(e); table.tap(p.x, p.y); });
addEventListener('keydown', (e) => { if (e.code === 'KeyM') toggleMute(); });

let t = 0, frames = 0, calls = 0, last = performance.now();
const spent: number[] = [];
function frame(dt: number) {
  t += dt / 1000; frames++;
  advance(dt);
  for (let i = 0; i < 4; i++) { const h = dt / 4000; stage.step(h, t); table.step(h, stage.dim.v); }
  sparks.step(dt / 1000, t); table.glowStep(dt / 1000, t);
  renderer.render(stage.scene, stage.camera); calls = Math.max(calls, renderer.info.render.calls);
}
// ?film — съёмка: время двигает скрипт, кадры ровные при любой нагрузке
window.__GAME__ = { ready: true, table, frame, games };
if (!film) renderer.setAnimationLoop((ms) => {
  const raw = Math.max(0, ms - last); last = ms;
  if (frames > 60) spent.push(raw);
  frame(paused ? 0 : Math.min(50, raw));
  if (frames % 30 === 0) { const s = [...spent].sort((a, b) => a - b); window.__metrics = { frames, medianMs: s[s.length >> 1], p99Ms: s[Math.floor(s.length * 0.99)], maxDrawCalls: calls }; }
});
// съёмка и проверки начинают сразу с партии
if (film || auto) { stage.menu.set(0); menu.show('game'); begin(false); } else menu.show('menu');
