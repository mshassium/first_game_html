import { settings } from '../settings';

/** Звук: эффекты делает art/sound/make.py, темы — art/sound/themes. До первого касания браузер молчит — это его правило. */
const NAMES = ['hover', 'pick', 'draw', 'whoosh', 'land', 'turn', 'choose', 'ice', 'icebreak', 'gold', 'phoenix', 'blade', 'embers', 'water', 'jaws', 'fizzle', 'ready', 'win', 'lose', 'ambience'] as const;
export type SoundName = (typeof NAMES)[number];
export const VOLUME = { sfx: 0.9, ambience: 0.3, music: 0.5 };
/** Темы идут по кругу без повтора подряд, хвост одной ложится на начало следующей. */
const THEMES = ['theme_1', 'theme_2', 'theme_3'], CROSSFADE = 5;
/** Эффекты с нотами не расстраиваем случайной высотой: они звучат в тональности музыки. */
const TUNED = new Set<SoundName>(['turn', 'choose', 'ice', 'icebreak', 'gold', 'phoenix', 'blade', 'water', 'fizzle', 'ready', 'win', 'lose']);

const buffers = new Map<SoundName, AudioBuffer>();
let ctx: AudioContext | null = null, master: GainNode, bed: GainNode, sound: GainNode, tune: GainNode, muted = localStorage.getItem('reborn.muted') === '1';

export async function unlock() {
  if (ctx) { if (ctx.state === 'suspended') void ctx.resume(); return; }
  ctx = new AudioContext(); void ctx.resume();
  master = ctx.createGain(); master.gain.value = muted ? 0 : 1;
  const soft = ctx.createDynamicsCompressor(); soft.threshold.value = -14; soft.ratio.value = 3; master.connect(soft).connect(ctx.destination);
  bed = ctx.createGain(); sound = ctx.createGain(); tune = ctx.createGain(); sound.connect(master); tune.connect(bed).connect(master); applyVolume();
  void music();
  await Promise.all(NAMES.map(async (n) => buffers.set(n, await load(n))));
  const s = ctx.createBufferSource(), g = ctx.createGain(), b = buffers.get('ambience')!;
  s.buffer = b; s.loop = true; s.loopStart = 0.3; s.loopEnd = b.duration - 0.3; g.gain.setValueAtTime(0, ctx.currentTime); g.gain.linearRampToValueAtTime(VOLUME.ambience, ctx.currentTime + 4);
  s.connect(g).connect(sound); s.start(0, 0.3);
}

const load = async (name: string) => ctx!.decodeAudioData(await (await fetch(`sound/${name}.m4a`)).arrayBuffer());

/** Музыка без конца. Следующая тема грузится заранее, в памяти не больше двух. */
async function music(i = 0, at = 0) {
  const b = await load(THEMES[i]), s = ctx!.createBufferSource(), g = ctx!.createGain(), t = Math.max(at, ctx!.currentTime + 0.05), end = t + b.duration;
  s.buffer = b; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(VOLUME.music, t + (at ? 1.5 : 3)); g.gain.setValueAtTime(VOLUME.music, end - CROSSFADE); g.gain.linearRampToValueAtTime(0, end);
  s.connect(g).connect(tune); s.start(t);
  // время звука стоит, пока вкладка спит, поэтому следим за ним, а не за часами
  const watch = setInterval(() => { if (ctx!.currentTime < end - 25) return; clearInterval(watch); void music((i + 1) % THEMES.length, end - CROSSFADE); }, 3000);
  s.onended = () => { s.disconnect(); g.disconnect(); };
}

/** x — место на столе от −540 до 540: звук идёт оттуда, где событие. */
export function play(name: SoundName, x = 0, vol = 1) {
  const b = buffers.get(name);
  if (!ctx || !b) return;
  const s = ctx.createBufferSource(), g = ctx.createGain(), p = ctx.createStereoPanner();
  s.buffer = b; s.playbackRate.value = TUNED.has(name) ? 1 : 0.96 + Math.random() * 0.08; g.gain.value = vol * VOLUME.sfx; p.pan.value = Math.max(-0.7, Math.min(0.7, x / 700));
  s.connect(g).connect(p).connect(sound); s.start();
  if (name === 'win' || name === 'lose') { const t = ctx.currentTime; bed.gain.setTargetAtTime(0.25, t, 0.2); bed.gain.setTargetAtTime(1, t + 4, 1.2); }
}
export function toggleMute() { muted = !muted; localStorage.setItem('reborn.muted', muted ? '1' : '0'); if (ctx) master.gain.setTargetAtTime(muted ? 0 : 1, ctx.currentTime, 0.05); }

/** Громкость из настроек; квадрат — чтобы ползунок ощущался ровно. */
export function applyVolume() { if (!ctx) return; sound.gain.setTargetAtTime(settings.sound ** 2, ctx.currentTime, 0.03); tune.gain.setTargetAtTime(settings.music ** 2, ctx.currentTime, 0.03); }
