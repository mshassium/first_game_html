import lib from '../../vendor/rules.mjs';
import type { Letter } from '../data/tuning';

const rules = lib.com.first.game.domain.js.MatchFacade;

export type Side = 'me' | 'foe';
export type ChoiceKind = 'FORBID_LETTER' | 'RECOVER_LETTER' | 'STEAL_TARGET' | 'TRAP_DISCARD';
export interface Piles { deck: Letter[]; hand: Letter[]; space: Letter[]; discard: Letter[] }
export interface Choice { side: Side; kind: ChoiceKind; options: { index: number; letter: Letter }[] }
export interface State {
  me: Piles; foe: Piles; turn: Side; head: string[];
  forbidOnMe: Letter | null; forbidOnFoe: Letter | null; trapsOnMe: number; trapsOnFoe: number;
  phase: string; pending: Choice | null; winner: Side | null; reason: string;
}
export type Command = `play;${number}` | `choose;${number}`;
export interface GameEvent { kind: string; side: Side; letter: Letter; n: number; rest: string[] }

const side = (s: string): Side => (s === 'YOU' ? 'me' : 'foe');
const letters = (s: string) => (s ? s.split(',') : []) as Letter[];

/** Формат строки описан в gdx/rules StateCodec: восемь строк. */
export function decode(raw: string): State {
  const l = raw.split('\n');
  const piles = (s: string): Piles => { const [deck, hand, space, discard] = s.split(';').map(letters); return { deck, hand, space, discard }; };
  const head = l[3].split(';'), t = l[4].split(';'), p = l[6].split(';'), end = l[7].split(';');
  return {
    me: piles(l[1]), foe: piles(l[2]), turn: side(head[0]), head,
    forbidOnMe: (t[0] || null) as Letter | null, forbidOnFoe: (t[1] || null) as Letter | null, trapsOnMe: +t[2], trapsOnFoe: +t[3], phase: l[5],
    pending: l[6] ? { side: side(p[0]), kind: p[1] as ChoiceKind, options: p[2].split(',').filter(Boolean).map((o) => { const [i, letter] = o.split(':'); return { index: +i, letter: letter as Letter }; }) } : null,
    winner: l[7] ? side(end[0]) : null, reason: end[1] ?? '',
  };
}

export function encode(s: State): string {
  const piles = (p: Piles) => [p.deck, p.hand, p.space, p.discard].map((x) => x.join(',')).join(';'), who = (x: Side) => (x === 'me' ? 'YOU' : 'AI');
  return ['2', piles(s.me), piles(s.foe), s.head.join(';'), [s.forbidOnMe ?? '', s.forbidOnFoe ?? '', s.trapsOnMe, s.trapsOnFoe].join(';'), s.phase,
    s.pending ? `${who(s.pending.side)};${s.pending.kind};${s.pending.options.map((o) => `${o.index}:${o.letter}`).join(',')}` : '',
    s.winner ? `${who(s.winner)};${s.reason}` : ''].join('\n');
}

export const parseEvents = (raw: string): GameEvent[] => raw.split('\n').filter(Boolean).map((line) => {
  const [kind, who, letter, n, ...rest] = line.split(';');
  return { kind, side: side(who), letter: letter as Letter, n: +n, rest };
});

/** Команда без случайности соперника: для просчёта ходов ИИ на своей копии. */
export const simulate = (raw: string, command: Command) => rules.apply(raw, 'A', command, '1').state;

export class Match {
  private raw: string; private version = 0;
  events: GameEvent[];
  /** Строка для сохранения; продолжение даёт тот же расклад. */
  save() { return JSON.stringify([this.seed, this.raw, this.version]); }
  static load(saved: string | null): Match | null {
    try { const [seed, raw, version] = JSON.parse(saved!); const m = new Match(seed); if (decode(raw).winner || !rules.viewFor(raw, 'A')) return null; m.raw = raw; m.version = version; return m; } catch { return null; }
  }
  constructor(private seed: string) { const r = rules.newMatch(seed); this.raw = r.state; this.events = parseEvents(r.events); }
  get state() { return decode(this.raw); }
  get acting(): Side { const s = this.state; return s.pending?.side ?? s.turn; }

  apply(command: Command): GameEvent[] {
    const r = rules.apply(this.raw, this.acting === 'me' ? 'A' : 'B', command, `${this.seed}-${++this.version}`);
    if (!r.ok) throw new Error(`${r.error}: ${command}`);
    this.raw = r.state;
    return parseEvents(r.events);
  }

  /**
   * Стол глазами стороны: чужая рука и колоды скрыты. Буква запрета тоже скрыта (в сетевом виде она видна):
   * сторона знает только, что запрет висит. На этом держится честный блеф.
   */
  viewOf(s: Side): { view: State; forbidden: boolean } {
    const view = decode(rules.viewFor(this.raw, s === 'me' ? 'A' : 'B')!), forbidden = view.forbidOnMe !== null;
    view.forbidOnMe = null;
    return { view, forbidden };
  }
}
