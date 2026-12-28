import * as THREE from 'three';
import { loadArt } from './view/assets';
import { advance } from './view/clock';
import { Sparks } from './view/fx';
import { Stage } from './view/stage';
import { Table } from './view/table';

declare global { interface Window { __GAME__?: { ready: boolean; table: Table; frame: (ms: number) => void }; __metrics?: Record<string, unknown> } }

const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(2, devicePixelRatio));
document.body.append(renderer.domElement);
await loadArt(Math.min(4, renderer.capabilities.getMaxAnisotropy()));

const stage = new Stage(), sparks = new Sparks(stage.scene), table = new Table(stage, sparks);
function resize() {
  renderer.setSize(innerWidth, innerHeight); stage.resize(innerWidth / innerHeight);
  sparks.resize(innerHeight * renderer.getPixelRatio(), stage.camera.fov);
}
addEventListener('resize', resize); resize();

const ray = new THREE.Raycaster(), ground = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0), at = new THREE.Vector3();
function world(e: PointerEvent) {
  ray.setFromCamera(new THREE.Vector2((e.clientX / innerWidth) * 2 - 1, 1 - (e.clientY / innerHeight) * 2), stage.camera);
  ray.ray.intersectPlane(ground, at); return at;
}
addEventListener('pointermove', (e) => { const p = world(e); table.point(p.x, p.y); });
addEventListener('pointerdown', (e) => { const p = world(e); table.point(p.x, p.y); });
addEventListener('pointerup', (e) => { const p = world(e); void table.play(table.pick(p.x, p.y)); });

let t = 0, frames = 0, calls = 0, last = performance.now();
const spent: number[] = [];
function frame(dt: number) {
  t += dt / 1000; frames++;
  advance(dt);
  for (let i = 0; i < 4; i++) { const h = dt / 4000; stage.step(h, t); table.step(h, stage.dim.v); }
  sparks.step(dt / 1000, t);
  renderer.render(stage.scene, stage.camera); calls = Math.max(calls, renderer.info.render.calls);
}
// ?film — съёмка: время двигает скрипт, кадры ровные при любой нагрузке
const film = new URLSearchParams(location.search).has('film');
window.__GAME__ = { ready: true, table, frame };
if (!film) renderer.setAnimationLoop((ms) => {
  const raw = Math.max(0, ms - last); last = ms;
  if (frames > 60) spent.push(raw);
  frame(Math.min(50, raw));
  if (frames % 30 === 0) { const s = [...spent].sort((a, b) => a - b); window.__metrics = { frames, medianMs: s[s.length >> 1], p99Ms: s[Math.floor(s.length * 0.99)], maxDrawCalls: calls }; }
});
void table.deal('SIRFT', 'FSS', 'FIIRRS');
