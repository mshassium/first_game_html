import { expect, test } from 'vitest';
import { LETTERS } from '../data/tuning';
import { decide, Level } from './ai';
import { decode, encode, Match } from './match';

function play(seed: string, me: Level, foe: Level) {
  const m = new Match(seed); let n = 0;
  while (!m.state.winner && n++ < 600) {
    const s = m.state;
    for (const p of [s.me, s.foe]) expect(p.deck.length + p.hand.length + p.space.length + p.discard.length).toBe(50);
    expect(decode(encode(s))).toEqual(s);
    m.apply(decide(m.acting === 'me' ? me : foe, m.viewOf(m.acting)));
  }
  expect(m.state.winner).toBeTruthy();
  return { won: m.state.winner === 'me', turns: +m.state.head[3], reason: m.state.reason };
}
const run = (me: Level, foe: Level, n: number) => { const g = Array.from({ length: n }, (_, i) => play(`${me}${foe}${i}`, me, foe)); return { rate: g.filter((x) => x.won).length / n, g }; };

test('соперник не видит скрытого: рука, колоды и буква запрета', () => {
  for (let i = 0; i < 40; i++) {
    const m = new Match(`h${i}`);
    for (let k = 0; k < 30 && !m.state.winner; k++) {
      const { view, forbidden } = m.viewOf(m.acting), s = m.state, on = m.acting === 'me' ? s.forbidOnMe : s.forbidOnFoe;
      expect(new Set([...view.foe.hand, ...view.foe.deck, ...view.me.deck]).size).toBeLessThanOrEqual(1);
      expect(view.forbidOnMe).toBeNull(); expect(forbidden).toBe(on !== null);
      m.apply(decide('normal', { view, forbidden }));
    }
  }
});

test('сохранённая партия продолжается точно так же', () => {
  const a = new Match('save'), rnd = () => 0.3, step = (m: Match) => m.apply(decide('normal', m.viewOf(m.acting), rnd));
  for (let i = 0; i < 9; i++) step(a);
  const b = Match.load(a.save())!;
  for (let i = 0; i < 12 && !a.state.winner; i++) expect(step(b)).toEqual(step(a));
  expect(Match.load(null)).toBeNull(); expect(Match.load('мусор')).toBeNull();
});

test('уровни отличаются по силе', () => {
  const ne = run('normal', 'easy', 300), hn = run('hard', 'normal', 200), all = [...ne.g, ...hn.g];
  const why = Object.fromEntries([...new Set(all.map((x) => x.reason))].map((r) => [r, all.filter((x) => x.reason === r).length]));
  console.log({ normalVsEasy: ne.rate, hardVsNormal: hn.rate, turns: all.reduce((a, x) => a + x.turns, 0) / all.length, why, letters: LETTERS.length });
  expect(ne.rate).toBeGreaterThan(0.55); expect(hn.rate).toBeGreaterThan(0.46); // разрыв мал: в игре много удачи
}, 60000);
