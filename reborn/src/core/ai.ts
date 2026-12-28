import { Letter, LETTERS } from '../data/tuning';
import { Command, encode, decode, Piles, simulate, State } from './match';

/** Соперник видит то же, что живой игрок: свою руку, оба стола, оба сброса и размеры стопок. В `view` он всегда «me». */
export type Level = 'easy' | 'normal' | 'hard';
export interface Seen { view: State; forbidden: boolean }
type Rnd = () => number;

export const AI = {
  /** Как часто соперник подозревает, что запрещена самая нужная ему буква, и обходит её. */
  suspicion: { easy: 0, normal: 0.45, hard: 0.4 },
  samples: 8, margin: 25,
  /** Цена позиции, где соперник (в этом раскладе) выигрывает следующим ходом. */
  danger: 160,
  set: [0, 4, 14, 40, 220, 500], same: [0, 0.5, 10, 34, 190, 500],
  foe: 1.05, card: 0.4, missing: 4, sameInHand: 1.5, forbid: 3, forbidByThreat: 45, trap: 2.5, deck: 0.08,
};

const count = (p: Letter[], l: Letter) => p.filter((x) => x === l).length;
const distinct = (p: Letter[]) => new Set(p).size;
const most = (p: Letter[]) => Math.max(...LETTERS.map((l) => count(p, l)));
const tallest = (p: Letter[]) => LETTERS.reduce((a, b) => (count(p, b) > count(p, a) ? b : a));
const pickFrom = <T>(a: T[], r: Rnd) => a[Math.floor(r() * a.length)];

export const winning = (p: Letter[]) => LETTERS.filter((l) => distinct([...p, l]) === 5 || count(p, l) >= 4);

export function wanted(p: Letter[]): Letter[] {
  const missing = LETTERS.filter((l) => !p.includes(l)), top = tallest(p);
  return [...new Set([...(missing.length <= 2 ? missing : []), ...(count(p, top) >= 3 ? [top] : []), ...missing, top, ...LETTERS])];
}

export function decide(level: Level, seen: Seen, rnd: Rnd = Math.random): Command {
  if (seen.view.pending) return `choose;${choose(level, seen.view, rnd)}`;
  const { hand, space } = seen.view.me;
  // подозрение: «нужную букву мне наверняка и запретили»
  const suspect = seen.forbidden && rnd() < AI.suspicion[level] ? wanted(space)[0] : null;
  const planned = level === 'easy' ? easy(seen.view) : plan(seen.view, suspect, rnd);
  return `play;${level === 'hard' ? search(seen, planned, suspect, rnd) : Math.max(0, hand.indexOf(planned))}`;
}

function easy({ me, foe }: State): Letter {
  const has = (l: Letter) => me.hand.includes(l);
  if (foe.space.length && has('S')) return 'S';
  if (me.discard.length && has('R')) return 'R';
  return (['F', 'T', 'I'] as Letter[]).find(has) ?? me.hand[0];
}

function plan({ me, foe, forbidOnFoe }: State, suspect: Letter | null, rnd: Rnd): Letter {
  const has = (l: Letter) => l !== suspect && me.hand.includes(l);
  const win = winning(me.space).find(has);
  if (win) return win;
  if (winning(foe.space).length) { if (foe.space.length && has('S')) return 'S'; if (has('F')) return 'F'; }
  if (distinct(me.space) >= 3 || most(me.space) >= 3) { const w = wanted(me.space).find(has); if (w) return w; }
  if (foe.space.length && has('S')) return 'S';
  if (me.discard.length && has('R')) return 'R';
  if (!forbidOnFoe && has('F')) return 'F';
  if (foe.hand.length && has('T')) return 'T';
  if (has('I')) return 'I';
  return pickFrom(me.hand.filter(has), rnd) ?? me.hand[0];
}

function choose(level: Level, view: State, rnd: Rnd): number {
  const { me, foe } = view, { kind, options } = view.pending!;
  const at = (l: Letter) => Math.max(0, options.map((o) => o.letter).lastIndexOf(l));
  switch (kind) {
    case 'FORBID_LETTER':
      if (level === 'easy') return at(foe.space.length ? tallest(foe.space) : pickFrom(LETTERS, rnd));
      // иногда запрещает вторую по нужности: иначе запрет слишком легко угадать
      return at(foe.space.length ? wanted(foe.space)[rnd() < 0.75 ? 0 : 1] : pickFrom(LETTERS, rnd));
    case 'RECOVER_LETTER':
      return level === 'easy' ? options.length - 1 : at(wanted(me.space).find((l) => options.some((o) => o.letter === l))!);
    case 'STEAL_TARGET': {
      if (level === 'easy') return options.length - 1;
      const single = distinct(foe.space) >= 4 && LETTERS.find((l) => count(foe.space, l) === 1);
      return at(most(foe.space) >= 4 ? tallest(foe.space) : single || tallest(foe.space));
    }
    case 'TRAP_DISCARD': {
      if (level === 'easy') return Math.floor(rnd() * options.length);
      const order = wanted(me.space), cost = (l: Letter) => order.indexOf(l) * 10 + count(me.hand, l);
      return at(me.hand.reduce((a, b) => (cost(b) > cost(a) ? b : a)));
    }
  }
}

/** Перебор своих ходов на случайных раскладах, совместимых с тем, что видно. */
function search({ view, forbidden }: Seen, planned: Letter, suspect: Letter | null, rnd: Rnd): number {
  const cards = [...new Set(view.me.hand)], total = new Map(cards.map((l) => [l, 0]));
  for (let i = 0; i < AI.samples; i++) {
    const world = guess(view, rnd);
    if (forbidden) world.forbidOnMe = suspect ?? pickFrom(LETTERS, rnd);
    const raw = encode(world);
    for (const l of cards) total.set(l, total.get(l)! + value(simulate(raw, `play;${view.me.hand.indexOf(l)}`)));
  }
  const best = cards.reduce((a, b) => (total.get(b)! > total.get(a)! ? b : a));
  return view.me.hand.indexOf((total.get(best)! - total.get(planned)!) / AI.samples > AI.margin ? best : planned);
}

function value(raw: string): number {
  const s = decode(raw);
  if (s.pending?.side === 'me' && s.pending.kind !== 'FORBID_LETTER' && s.pending.kind !== 'TRAP_DISCARD')
    return Math.max(...s.pending.options.map((_, i) => score(decode(simulate(raw, `choose;${i}`)))));
  return score(s);
}

function guess(view: State, rnd: Rnd): State {
  const s = structuredClone(view);
  const hidden = (...known: Letter[][]) => {
    const pool = LETTERS.flatMap((l) => Array<Letter>(Math.max(0, 10 - known.reduce((n, p) => n + count(p, l), 0))).fill(l));
    for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
    return pool;
  };
  s.me.deck = hidden(s.me.hand, s.me.space, s.me.discard).slice(0, s.me.deck.length);
  const pool = hidden(s.foe.space, s.foe.discard);
  s.foe.hand = pool.slice(0, s.foe.hand.length); s.foe.deck = pool.slice(s.foe.hand.length, s.foe.hand.length + s.foe.deck.length);
  return s;
}

function score(s: State): number {
  if (s.winner) return s.winner === 'me' ? 1e6 : -1e6;
  const seen = (p: Piles, forbid: boolean, traps: number) => AI.set[distinct(p.space)] + AI.same[Math.min(5, most(p.space))] + p.hand.length * AI.card + p.deck.length * AI.deck
    - traps * AI.trap - (forbid ? AI.forbid + AI.forbidByThreat * Math.max(distinct(p.space), most(p.space)) / 5 : 0);
  const lost = s.turn === 'foe' && winning(s.foe.space).some((l) => l !== s.forbidOnFoe && s.foe.hand.includes(l));
  const top = tallest(s.me.space), h = count(s.me.space, top);
  const hand = s.me.hand.reduce((v, l) => v + (s.me.space.includes(l) ? 0 : AI.missing) + (l === top && h >= 2 ? AI.sameInHand * h : 0), 0);
  return (lost ? -AI.danger : 0) + seen(s.me, !!s.forbidOnMe, s.trapsOnMe) + hand - AI.foe * seen(s.foe, !!s.forbidOnFoe, s.trapsOnFoe);
}
