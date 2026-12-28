/** Игровое время: пауза вкладки не ломает последовательность. */
let now = 0;
const waits: { at: number; done: () => void }[] = [];
const tweens: { from: number; ms: number; run: (k: number) => void; done: () => void }[] = [];

export const wait = (ms: number) => new Promise<void>((done) => waits.push({ at: now + ms, done }));
export const tween = (ms: number, run: (k: number) => void) => new Promise<void>((done) => tweens.push({ from: now, ms, run, done }));

export function advance(ms: number) {
  now += ms;
  for (let i = tweens.length - 1; i >= 0; i--) {
    const t = tweens[i], k = Math.min(1, (now - t.from) / t.ms);
    t.run(k);
    if (k === 1) { tweens.splice(i, 1); t.done(); }
  }
  for (let i = waits.length - 1; i >= 0; i--) if (now >= waits[i].at) waits.splice(i, 1)[0].done();
}

/** Забыть всё начатое: партия, которая этого ждала, просто не продолжится. */
export function resetClock() { waits.length = 0; tweens.length = 0; }
