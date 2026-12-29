import { settings } from '../settings';

/** Звук: эффекты — art/sound/sfx.py, музыка — art/sound/score. До первого касания браузер молчит — это его правило. */
const NAMES = ['hover', 'pick', 'draw', 'whoosh', 'land', 'turn', 'choose', 'ice', 'icebreak', 'gold', 'phoenix', 'blade', 'embers', 'water', 'jaws', 'fizzle', 'ready', 'win', 'lose', 'ambience', 'note_F', 'note_I', 'note_R', 'note_S', 'note_T'] as const;
export type SoundName = (typeof NAMES)[number];
export const VOLUME = { sfx: 0.9, ambience: 0.22, music: 0.62 };
/** Шорохи каждый раз чуть другие. У остальных звуков есть нота, её не расстраиваем. */
const LOOSE = new Set<SoundName>(['hover', 'pick', 'draw', 'whoosh', 'land']);
/** Громкие моменты на секунду приглушают музыку. */
const DUCK: Partial<Record<SoundName, number>> = { ice: 0.45, gold: 0.5, phoenix: 0.35, blade: 0.5, jaws: 0.45, win: 0.1, lose: 0.1 };

/** Музыка идёт за партией: меню — главная тема, партия — две спокойные, до победы одна карта — погоня. */
export type Mood = 'menu' | 'game' | 'edge' | 'silence';
const SCORE: Record<Mood, string[]> = { menu: ['main', 'main'], game: ['court', 'sands'], edge: ['edge', 'edge'], silence: [] };
/** Последние секунды дорожки — хвост зала: он звучит уже поверх следующей. */
const TAIL = 6, FADE: Record<Mood, [number, number]> = { menu: [2, 1.5], game: [3, 1.5], edge: [0.25, 3], silence: [0, 0.8] };

const buffers = new Map<SoundName, AudioBuffer>();
let ctx: AudioContext | null = null, master: GainNode, bed: GainNode, sound: GainNode, tune: GainNode, muted = localStorage.getItem('reborn.muted') === '1';

export async function unlock() {
  if (ctx) { if (ctx.state !== 'running') void ctx.resume(); return; }
  ctx = new AudioContext(); void ctx.resume();
  master = ctx.createGain(); master.gain.value = muted ? 0 : 1;
  const soft = ctx.createDynamicsCompressor(); soft.threshold.value = -12; soft.ratio.value = 3; master.connect(soft).connect(ctx.destination);
  bed = ctx.createGain(); sound = ctx.createGain(); tune = ctx.createGain(); sound.connect(master); tune.connect(bed).connect(master); applyVolume();
  for (const m of ['menu', 'game', 'edge'] as const) decks[m] = SCORE[m].map(deck);
  const m = want; want = 'silence'; mood(m);
  await Promise.all(NAMES.map(async (n) => buffers.set(n, await load(n))));
  const s = ctx.createBufferSource(), g = ctx.createGain(), b = buffers.get('ambience')!;
  s.buffer = b; s.loop = true; s.loopStart = 0.3; s.loopEnd = b.duration - 0.3; g.gain.setValueAtTime(0, ctx.currentTime); g.gain.linearRampToValueAtTime(VOLUME.ambience, ctx.currentTime + 4);
  s.connect(g).connect(sound); s.start(0, 0.3);
}

const load = async (name: string) => ctx!.decodeAudioData(await (await fetch(`sound/${name}.m4a`)).arrayBuffer());

interface Deck { el: HTMLAudioElement; gain: GainNode }
const decks: Record<Mood, Deck[]> = { menu: [], game: [], edge: [], silence: [] };
let want: Mood = 'menu', on: Deck | null = null, timer = 0;
/** Дорожки читаются потоком: две минуты в памяти телефона не держим. Касание разрешает играть сразу всем. */
function deck(name: string): Deck {
  const el = new Audio(`sound/${name}.m4a`), gain = ctx!.createGain(); el.preload = name === 'edge' ? 'auto' : 'metadata'; gain.gain.value = 0;
  ctx!.createMediaElementSource(el).connect(gain).connect(tune); el.play().catch(() => 0); el.pause(); return { el, gain };
}
const glide = (g: AudioParam, v: number, s: number) => { const t = ctx!.currentTime; g.cancelScheduledValues(t); g.setValueAtTime(g.value, t); g.linearRampToValueAtTime(v, t + Math.max(0.02, s)); };

/** Сменить настроение. Спокойная музыка продолжится с того места, где её прервали, погоня всегда начинается с удара. */
export function mood(next: Mood, delay = 0) {
  if (next === want) return;
  want = next; clearTimeout(timer);
  if (!ctx) return;
  on = null;
  for (const d of Object.values(decks).flat()) if (!d.el.paused) { glide(d.gain.gain, 0, FADE[next][1]); setTimeout(() => { if (on !== d) d.el.pause(); }, FADE[next][1] * 1000 + 50); }
  if (next !== 'silence') timer = window.setTimeout(() => { const L = decks[next], i = Math.max(0, L.findIndex((d) => d.el.currentTime > 0 && !d.el.ended)); if (next !== 'game') L[i].el.currentTime = 0; start(next, i, FADE[next][0]); }, delay * 1000);
}
function start(m: Mood, i: number, fade: number) {
  const d = decks[m][i]; on = d; void d.el.play().catch(() => 0); glide(d.gain.gain, VOLUME.music, fade);
  const next = () => {
    if (on !== d) return;
    const left = d.el.duration - TAIL - d.el.currentTime;
    if (!(left <= 0.01)) { timer = window.setTimeout(next, Number.isFinite(left) ? Math.min(2000, left * 1000) : 300); return; }
    const j = (i + 1) % decks[m].length; d.el.onended = () => { d.el.currentTime = 0; d.el.onended = null; }; decks[m][j].el.currentTime = 0; start(m, j, 0.05);
  };
  next();
}

/** x — место на столе от −540 до 540: звук идёт оттуда, где событие. */
export function play(name: SoundName, x = 0, vol = 1) {
  const b = buffers.get(name);
  if (!ctx || !b) return;
  const s = ctx.createBufferSource(), g = ctx.createGain(), p = ctx.createStereoPanner();
  s.buffer = b; s.playbackRate.value = LOOSE.has(name) ? 0.96 + Math.random() * 0.08 : 1; g.gain.value = vol * VOLUME.sfx; p.pan.value = Math.max(-0.7, Math.min(0.7, x / 700));
  s.connect(g).connect(p).connect(sound); s.start();
  const low = DUCK[name], long = name === 'win' || name === 'lose';
  if (low) { const t = ctx.currentTime; bed.gain.cancelScheduledValues(t); bed.gain.setTargetAtTime(low, t, 0.06); bed.gain.setTargetAtTime(1, t + (long ? 7 : 1.1), long ? 1.5 : 0.6); }
}
/** Свернули игру или погас экран — тишина; вернулись — музыка с того же места. */
export function hush(hidden: boolean) {
  if (!ctx) return;
  if (hidden) { on?.el.pause(); void ctx.suspend(); } else { void ctx.resume(); if (on) void on.el.play().catch(() => 0); }
}
export function toggleMute() { muted = !muted; localStorage.setItem('reborn.muted', muted ? '1' : '0'); if (ctx) master.gain.setTargetAtTime(muted ? 0 : 1, ctx.currentTime, 0.05); }

/** Громкость из настроек; квадрат — чтобы ползунок ощущался ровно. */
export function applyVolume() { if (!ctx) return; sound.gain.setTargetAtTime(settings.sound ** 2, ctx.currentTime, 0.03); tune.gain.setTargetAtTime(settings.music ** 2, ctx.currentTime, 0.03); }
