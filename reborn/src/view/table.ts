import { COLOR, DANGER, GLOW, GOLD, LAYOUT as L, Letter, LETTERS, spot, TIME } from '../data/tuning';
import type { Choice, GameEvent, Side, State } from '../core/match';
import { CardView } from './card';
import { tex } from './assets';
import { tween, wait } from './clock';
import { Aura, Chain, Glow, Shards, shock, Sparks } from './fx';
import { mood, play } from './sound';
import { Stage, wx, wy } from './stage';

const ACTIVE = 300, FX_UNDER = ACTIVE * 4 - 4, FX_OVER = 1600, FX_CRUST = ACTIVE * 4 + 3;
/** Пять карт победы поют главную тему: паузы между нотами — её ритм, мс. */
const FINALE = [330, 480, 380, 230, 520];
/** Плавный ход от 0 до 1. */
const ease = (k: number) => { const x = Math.max(0, Math.min(1, k)); return x * x * (3 - 2 * x); };
const out = (k: number) => 1 - (1 - Math.max(0, Math.min(1, k))) ** 3;
const ICE = [0x9fdcff, 0xe8f8ff, 0x4f9fe0], STONE = [0x7d7366, 0x4c453d, 0xb06cff], STEEL = [0x59645f, 0x2e3633, 0x54f08a], LEAF = [0xffd560, 0xffb020, 0xfff0b0];
/** Гнездо буквы в мировых координатах. */
const nest = (s: Side, l: Letter, n = 0): [number, number] => { const [x, y] = spot(s, LETTERS.indexOf(l), n); return [wx(x), wy(y)]; };
const DEG = Math.PI / 180, SIDES: Side[] = ['me', 'foe'];
const other = (s: Side): Side => (s === 'me' ? 'foe' : 'me');
interface Half { hand: CardView[]; space: CardView[]; deck: CardView[]; left: number; traps: number }
interface Target { index: number; x: number; y: number; w: number; h: number }

/** Стол показывает события правил по одному. Сам ничего не решает: порядок карт в руке и на столе тот же, что в правилах. */
export class Table {
  now = '';
  private half: Record<Side, Half> = { me: this.empty(), foe: this.empty() };
  private all = new Set<CardView>(); private hover: CardView | null = null;
  /** Карта, ход которой ещё летит на сервер: остаётся приподнятой. */
  private held: CardView | null = null; private gone = false;
  private actor: CardView | null = null; private byI = false; private myTurn = false;
  private targets: Target[] = []; private answer: ((i: number) => void) | null = null; private mode: 'wait' | 'play' | 'pick' = 'wait'; private place: (() => void) | null = null;
  private auras: Aura[]; private calls: Record<Side, Aura>;
  /** Иней на гнезде буквы, которую игрок запретил сопернику: свой запрет помнит стол, чужой остаётся тайной. */
  private frost: Aura; private frosted: Letter = 'F';
  private shards: Shards;
  /** Пленная карта под печатью: своя видна буквой, чужая лежит рубашкой вверх. */
  private captive: Record<Side, CardView | null> = { me: null, foe: null };
  constructor(private stage: Stage, private sparks: Sparks) {
    this.shards = new Shards(stage.scene);
    this.auras = Array.from({ length: 9 }, (_, i) => new Aura(stage.scene, i * 0.5));
    this.calls = { me: new Aura(stage.scene), foe: new Aura(stage.scene, 2) };
    this.frost = new Aura(stage.scene, 1); this.frost.color.set(COLOR.F);
    for (const s of SIDES) {
      stage.addProp(`seal_${s}`, 'seal', L.sealX, L.threat[s] + 40, L.sealH, 14).show.set(0);
      for (let i = 0; i < 4; i++) stage.addProp(`trap_${s}_${i}`, 'trap', L.trapX + i * L.trapStep, L.threat[s], L.threatH, 1 + i * 2).show.set(0);
    }
  }
  private empty(): Half { return { hand: [], space: [], deck: [], left: 50, traps: 0 }; }
  private make(l: Letter, x: number, y: number, h: number, up: boolean) { const c = new CardView(l, wx(x), wy(y), h, up); this.all.add(c); c.addTo(this.stage.scene); return c; }
  private drop(c: CardView) { c.remove(); this.all.delete(c); }
  private fromDeck(s: Side, l: Letter) {
    const h = this.half[s], [x, y] = L.altar[s]; h.left--;
    h.deck.forEach((c, i) => { c.fade.t = h.left > i * 12 ? 1 : 0; });
    return this.make(l, x, y, L.deckH[s], false);
  }

  // ---------------------------------------------------------------- раскладка

  layout() {
    for (const s of SIDES) {
      const { hand, space } = this.half[s], seen: Partial<Record<Letter, number>> = {};
      for (const c of space) {
        const n = seen[c.letter] ?? 0; seen[c.letter] = n + 1;
        if (c === this.actor && c.focus.t) continue;
        [c.x.t, c.y.t] = nest(s, c.letter, n); c.size.t = L.cardH; c.roll.t = 0; c.z.t = 0; c.order = 20 + n;
      }
      const n = hand.length, { y } = L.hand[s], mid = L.w / 2;
      // полная рука мельче: буква на каждой карте должна читаться
      const h = s === 'me' ? L.hand.me.sizes[Math.max(0, Math.min(3, n - 5))] : L.hand.foe.h;
      if (s === 'me') {
        const full = L.hand.me.gap, gap = Math.min(full, (L.hand.me.max - h * 0.7) / Math.max(1, n - 1)), { arc, tilt } = L.hand.me, rest = this.myTurn ? 0 : L.hand.me.rest;
        hand.forEach((c, i) => {
          const u = i - (n - 1) / 2, up = c === this.hover || c === this.held; c.calm = this.mode === 'play' || this.mode === 'pick';
          c.x.t = wx(mid + u * gap); c.y.t = wy(y + rest + u * u * arc * (gap / full) ** 2 - (up ? 84 : 0)); c.size.t = h;
          c.roll.t = up ? 0 : (-u * tilt * DEG * gap) / full; c.z.t = up ? 60 : 12; c.order = up ? 90 : 60 + i; c.glow.t = up ? 1.1 : this.myTurn ? GLOW.rest : 0.15;
        });
      } else {
        const full = L.hand.foe.gap, gap = Math.min(full, L.hand.foe.max / Math.max(1, n - 1));
        hand.forEach((c, i) => { const u = i - (n - 1) / 2; c.x.t = wx(mid + u * gap); c.y.t = wy(y - u * u * 6 * (gap / full) ** 2); c.size.t = h; c.roll.t = Math.PI - (u * 5 * DEG * gap) / full; c.z.t = 12; c.order = 40 + i; });
      }
      this.callFifth(s);
    }
  }

  /** Команда зовёт пятого: до победы одна карта — её гнездо пульсирует, у соперника тревожным красным. */
  private callFifth(s: Side) {
    const { space } = this.half[s], n = (l: Letter) => space.filter((c) => c.letter === l).length, kinds = LETTERS.filter((l) => n(l));
    const want = kinds.length === 4 ? LETTERS.find((l) => !n(l)) : LETTERS.find((l) => n(l) === 4), a = this.calls[s];
    if (!want || kinds.length === 5) { a.power.t = 0; return; }
    if (a.power.t === 0) play('ready', nest(s, want)[0], s === 'me' ? 1 : 0.7);
    a.color.set(s === 'me' ? GOLD : DANGER); a.power.t = 0.75;
    a.at(...nest(s, want, Math.max(0, n(want) - 1)), L.cardH * 1.02, n(want) ? 79 : 3);
  }

  /** Сверка картинки с правилами: расхождение — ошибка показа. */
  check(st: State) {
    mood(SIDES.some((s) => LETTERS.filter((l) => st[s].space.includes(l)).length === 4 || LETTERS.some((l) => st[s].space.filter((o) => o === l).length === 4)) ? 'edge' : 'game');
    for (const s of SIDES) {
      const h = this.half[s], a = [h.space.map((c) => c.letter).join(''), s === 'me' ? h.hand.map((c) => c.letter).join('') : h.hand.length, h.left, h.traps].join('|');
      const b = [st[s].space.join(''), s === 'me' ? st[s].hand.join('') : st[s].hand.length, st[s].deck.length, s === 'me' ? st.trapsOnMe : st.trapsOnFoe].join('|');
      if (a !== b) console.error(`стол разошёлся с правилами (${s}): ${a} ≠ ${b}`);
    }
  }

  // ------------------------------------------------------------------- игрок

  private hit(x: number, y: number) {
    let best: Target | null = null, d = Infinity;
    for (const t of this.targets) { const dx = Math.abs(x - t.x) / t.w, dy = Math.abs(y - t.y) / t.h; if (dx < 0.5 && dy < 0.5 && dx + dy < d) { d = dx + dy; best = t; } }
    return best;
  }
  private inHand(x: number, y: number) {
    if (y < wy(L.hand.me.y - L.hand.me.reach)) for (const c of [...this.half.me.hand].reverse()) if (Math.abs(x - c.x.t) < c.size.t * 0.35 && y < c.y.t + c.size.t * 0.55) return c;
    return null;
  }
  point(x: number, y: number) {
    const fromHand = this.mode === 'play' || (this.mode === 'pick' && !this.targets.length), hit = fromHand ? this.inHand(x, y) : null;
    if (hit !== this.hover) { this.hover = hit; this.layout(); if (hit) play('hover', x, 0.6); }
  }
  /** Касание во время анимации ничего не делает: пропуска нет (решение Rail). */
  tap(x: number, y: number) {
    if (!this.answer) return;
    const c = this.targets.length ? null : this.inHand(x, y), i = c ? this.half.me.hand.indexOf(c) : (this.hit(x, y)?.index ?? -1);
    if (i >= 0) this.reply(i);
  }
  private reply(i: number) { const a = this.answer!; this.answer = null; this.mode = 'wait'; this.hover = null; this.targets = []; this.place = null; for (const u of this.auras) u.power.t = 0; a(i); }
  private ask(mode: 'play' | 'pick') { if (this.gone) return Promise.resolve(-1); this.mode = mode; return new Promise<number>((r) => { this.answer = r; }); }

  /** Партия ушла вперёд сама (вышло время, соперник сдался): вопрос снимается, ответ -1. */
  withdraw() { this.gone = true; if (this.answer) { this.reply(-1); this.layout(); } }
  hold(i: number) { this.held = this.half.me.hand[i] ?? null; this.layout(); }
  /** Ход не приняли: всё поднятое возвращается на место. */
  release() { this.held = null; const c = this.picked; this.picked = null; if (c) void this.sink(c, 'me', true); this.stage.calm(); this.layout(); }

  askCard() { this.gone = false; const r = this.ask('play'); this.layout(); return r; }

  /** Цель выбирают прямо на столе: светится то, что можно взять. */
  async askChoice({ kind, options }: Choice): Promise<number> {
    this.gone = false; this.now = `CHOICE_${kind}`; this.stage.dark();
    const mark = (n: number, x: number, y: number, h: number, color: number, order: number, roll = 0) => { const a = this.auras[n]; a.color.set(color); a.at(x, y, h, order, roll); a.power.t = color === COLOR.S ? 2.4 : 1; };
    if (kind === 'TRAP_DISCARD') {
      for (const c of this.half.me.hand) c.focus.t = 0.9;
      this.layout(); this.put(() => this.half.me.hand.forEach((c, i) => mark(i, c.x.t, c.y.t, c.size.t, COLOR.T, c.order * 4 - 1, c.roll.t)));
      const i = await this.ask('pick'); for (const c of this.half.me.hand) c.focus.t = 0;
      if (i < 0) this.stage.calm(); else play('choose'); return i;
    }
    if (kind === 'RECOVER_LETTER' || kind === 'FORBID_LETTER') {
      // выбирают букву, а не карту на столе: все варианты встают веером и светятся одинаково
      const ban = kind === 'FORBID_LETTER', [bx, by] = L.bowl.me, fx = L.show.fx, color = ban ? COLOR.F : COLOR.R;
      if (ban) { play('whoosh'); this.stage.flash(0, 0, COLOR.F, 1500); } else { this.stage.props.bowl_me.scale.v = 1.2; play('water', wx(bx)); this.stage.flash(wx(bx), wy(by), COLOR.R, 1500); }
      const fan = options.map((o, i) => {
        const c = ban ? this.make(o.letter, ...spot('foe', i), 200, true) : this.make(o.letter, bx, by, 80, true), u = i - (options.length - 1) / 2; c.focus.t = 1; c.order = ACTIVE + i; c.glow.t = 1; c.z.t = 160; c.roll.t = -u * 4 * DEG; return c;
      });
      const spread = () => fan.forEach((c, i) => { const u = i - (options.length - 1) / 2; c.x.t = u * L.show.fanStep; c.y.t = wy((ban ? L.show.ban : L.show.revive) + u * u * 12); c.size.t = Math.min(330, L.show.fanStep * 1.45); });
      spread(); await wait(420);
      this.put(() => { spread(); fan.forEach((c, i) => { mark(i, c.x.t, c.y.t, c.size.t * 1.07, color, FX_UNDER, c.roll.t); this.targets.push({ index: i, x: c.x.t, y: c.y.t, w: L.show.fanStep * 1.05, h: c.size.t * 1.14 }); }); });
      const i = await this.ask('pick'); if (i < 0) this.stage.calm(); else play('choose', fan[i].x.v);
      this.picked = fan[i] ?? null; for (const c of fan) if (c !== this.picked) { if (ban) { c.fade.t = 0; c.y.t = wy(L.row.foe); c.size.t = 200 * fx; void wait(450).then(() => this.drop(c)); } else void this.sink(c, 'me', true); }
      return i;
    }
    // S: столбцы соперника. Одинаковые карты равноценны, берём верхнюю.
    const foe = this.half.foe.space;
    this.put(() => LETTERS.forEach((l, i) => {
      const mine = options.filter((o) => o.letter === l); if (!mine.length) return;
      const n = Math.max(0, foe.filter((c) => c.letter === l).length - 1), [x, y] = nest('foe', l, n), [sx, sy] = L.step;
      mark(i, x, y, L.cardH * 1.02, COLOR.S, 79); this.targets.push({ index: options.lastIndexOf(mine[mine.length - 1]), x: x - (n * sx) / 2, y: y - (n * sy) / 2, w: L.slot[0] + n * sx, h: L.slot[1] + n * sy });
      for (const c of foe) if (c.letter === l) c.focus.t = 0.8;
    }));
    const i = await this.ask('pick'); for (const c of foe) c.focus.t = 0;
    if (i < 0) this.stage.calm(); else play('choose'); return i;
  }
  private picked: CardView | null = null;

  /** Соперник перебирает карты: видно, что он думает. */
  async think(index: number) {
    const hand = this.half.foe.hand; if (!hand.length) return;
    const lift = async (c: CardView, ms: number) => { const y = c.y.t; c.y.t = y - 46; c.z.t = 60; play('hover', c.x.t, 0.35); await wait(ms); c.y.t = y; c.z.t = 12; };
    for (let i = 0; i < 1 + Math.floor(Math.random() * 2); i++) { await lift(hand[Math.floor(Math.random() * hand.length)], TIME.think); await wait(90); }
    if (index >= 0) await lift(hand[index], TIME.think * 0.8);
  }

  // ----------------------------------------------------------------- события

  async deal(events: GameEvent[]) {
    for (const c of [...this.all]) { c.x.t = wx(L.altar.me[0]); c.y.t = wy(c.y.v > 0 ? L.altar.foe[1] : L.altar.me[1]); c.flip.t = -1; c.size.t = 160; c.focus.t = 0; }
    if (this.all.size) { play('whoosh'); await wait(620); }
    for (const c of [...this.all]) this.drop(c);
    this.half = { me: this.empty(), foe: this.empty() }; this.actor = null; this.myTurn = false; this.frost.power.t = 0; this.captive = { me: null, foe: null }; this.stage.calm();
    for (const s of SIDES) {
      this.calls[s].power.t = 0; this.stage.props[`seal_${s}`].show.t = 0; for (let i = 0; i < 4; i++) this.stage.props[`trap_${s}_${i}`].show.t = 0;
      const [x, y] = L.altar[s]; for (let i = 0; i < 4; i++) { const c = this.make('I', x - i * 2, y + 16 - i * 4, L.deckH[s], false); c.order = 3 + i; c.castsShadow = false; this.half[s].deck.push(c); }
    }
    // часы раскручиваются и показывают, кто начинает
    const first = events.find((e) => e.kind === 'START')!.side, dial = this.stage.props.sundial;
    play('turn'); dial.turn.v -= Math.PI * 4; await wait(700); this.stage.turnSide.t = first === 'me' ? 1 : -1; await wait(250);
    for (const e of events.filter((x) => x.kind === 'DEAL')) { const c = this.fromDeck(e.side, e.letter); this.half[e.side].hand.push(c); if (e.side === 'me') c.flip.t = 1; play('draw', c.x.v, 0.7); this.layout(); await wait(110); }
    await wait(300);
  }

  /** Убрать всё со стола сразу: выход в меню посреди любой анимации. Время к этому моменту уже сброшено. */
  clear() {
    for (const c of [...this.all]) this.drop(c);
    Glow.clear(); this.shards.clear(); this.answer = null; this.mode = 'wait'; this.hover = this.actor = this.picked = this.held = null; this.gone = false; this.targets = []; this.place = null; this.byI = false; this.now = '';
    this.captive = { me: null, foe: null }; this.half = { me: this.empty(), foe: this.empty() }; this.myTurn = false; this.stage.calm(); this.stage.turnSide.t = 0;
    for (const a of [...this.auras, this.frost, ...Object.values(this.calls)]) a.power.set(0);
    for (const s of SIDES) { this.stage.props[`seal_${s}`].show.set(0); for (let i = 0; i < 4; i++) this.stage.props[`trap_${s}_${i}`].show.set(0); }
  }

  /** Разложить сохранённую партию. */
  async restore(st: State) {
    this.clear(); this.myTurn = st.turn === 'me'; this.stage.turnSide.t = this.myTurn ? 1 : -1;
    for (const s of SIDES) {
      const h = this.half[s], [x, y] = L.altar[s]; h.left = st[s].deck.length; h.traps = s === 'me' ? st.trapsOnMe : st.trapsOnFoe;
      for (let i = 0; i < 4; i++) { const c = this.make('I', x - i * 2, y + 16 - i * 4, L.deckH[s], false); c.order = 3 + i; c.castsShadow = false; c.fade.t = h.left > i * 12 ? 1 : 0; h.deck.push(c); }
      const put = (l: Letter, up: boolean) => { const c = this.make(l, x, y, L.deckH[s], false); if (up) c.flip.t = 1; return c; };
      h.space = st[s].space.map((l) => put(l, true)); h.hand = st[s].hand.map((l) => put(l, s === 'me'));
      for (let i = 0; i < Math.min(4, h.traps); i++) this.stage.props[`trap_${s}_${i}`].show.t = 1;
      const ban = s === 'me' ? st.forbidOnMe : st.forbidOnFoe;
      if (!ban) continue;
      this.captive[s] = this.make(s === 'foe' ? ban : 'F', x, y, 100, s === 'foe'); this.restCaptive(s); this.stage.props[`seal_${s}`].show.t = 1;
      if (s === 'foe') { this.frosted = ban; this.frost.at(...nest('foe', ban), L.cardH * 1.04, 3); this.frost.power.t = 0.6; }
    }
    this.layout(); play('whoosh'); await wait(900);
  }

  async show(events: GameEvent[]) {
    for (const e of events) { const f = this.on[e.kind]; if (f) { this.now = `${e.kind}_${e.side}`; await f(e); } }
    this.layout();
  }

  private on: Record<string, (e: GameEvent) => Promise<void>> = {
    TURN: async ({ side }) => {
      this.myTurn = side === 'me'; this.layout();
      const p = this.stage.props.sundial; p.turn.v -= Math.PI * 2; p.scale.v = 1.12; this.stage.turnSide.t = side === 'me' ? 1 : -1; play('turn', 0, 0.8);
      await wait(TIME.turn);
    },
    DRAW: async ({ side, letter }) => {
      if (this.byI) { this.byI = false; return this.burst(side, letter); }
      const c = this.fromDeck(side, letter); this.half[side].hand.push(c); if (side === 'me') c.flip.t = 1;
      play('draw', c.x.v); this.layout(); await wait(TIME.draw);
    },
    OVERFLOW: async ({ side, letter, n }) => { const c = this.take(side, n, letter); c.order = ACTIVE; c.flip.t = 1; c.roll.t = 0; c.x.t = 0; c.y.t = wy(L.show.overflow[side]); c.z.t = 200; c.size.t = 320; await wait(520); await this.sink(c, side); this.layout(); },
    PLAY: async ({ side, letter, n }) => {
      const c = await this.raise(side, letter, n), half = this.half[side], twins = half.space.filter((o) => o.letter === letter);
      half.space.push(c); c.focus.t = 0; this.layout(); c.order = ACTIVE; c.z.t = 60; c.z.k = 420; play('whoosh', c.x.t, 0.6);
      await wait(TIME.land);
      c.z.t = 0; c.z.d = -900; this.stage.shake.d += 260; this.sparks.burst(c.x.t, c.y.t - 100, COLOR[letter], 26, 420); play('land', c.x.t); play(`note_${letter}`, c.x.t, side === 'me' ? 0.9 : 0.6);
      this.stage.flash(c.x.t, c.y.t, COLOR[letter], 900); this.stage.power.t = 0;
      for (const o of twins) { o.y.d -= 260; o.glow.v = 1.4; }
      await wait(TIME.settle);
      c.z.k = 200; this.actor = c; this.byI = letter === 'I'; this.layout();
    },
    /** Соперник угадал: цепи смыкаются на карте, она уходит в сброс. */
    BLOCKED: async ({ side, letter, n }) => {
      const c = await this.raise(side, letter, n), x = c.x.t, y = c.y.t, seal = this.stage.props[`seal_${side}`];
      this.stage.dark(); c.focus.t = 1; await wait(TIME.dimIn);
      seal.show.t = 0; this.dropCaptive(side); if (side === 'foe') this.frost.power.t = 0;
      this.sparks.burst(seal.mesh.position.x, seal.mesh.position.y, COLOR.F, 20, 260);
      this.shards.burst(seal.mesh.position.x, seal.mesh.position.y, ICE, 16, 420, 20, [80, 80]);
      const { x: sx, y: sy } = seal.mesh.position, ring = new Glow(this.stage.scene, 'ring', x, y, 900, FX_UNDER, { dissolve: true }).play(180, 900, 420, (m, k) => { m.rotation.z = -out(k) * 1.8; m.scale.setScalar((1000 - 90 * Math.min(1, k * 5)) * L.show.fx); });
      // осколки печати летят к карте: видно, что сработал именно тот запрет. Цепи — целые, из-за обоих краёв экрана
      for (let i = 0; i < 14; i++) { const v = 1.6 + Math.random() * 1.6; this.shards.add(sx, sy, ICE[i % 3], (x - sx) * v + (Math.random() - 0.5) * 260, (y - sy) * v + (Math.random() - 0.5) * 260, 14 + Math.random() * 16, { g: 0, life: 0.5 }); }
      const bound = this.freeze(c, x, y, [[-1700, y + 940], [1700, y + 940], [-1700, y - 940], [1700, y - 940]]);
      await wait(240); c.glow.t = 0; c.x.d = 0;
      for (let i = 0; i < 3; i++) { c.roll.d += i % 2 ? -7 : 7; await wait(110); }
      await Promise.all([ring, bound]); c.focus.t = 0; await this.sink(c, side); this.stage.calm(); this.layout();
    },
    FORBID: async ({ side: by, letter }) => {
      const on = other(by), x = wx(L.sealX), y = wy(L.threat[on]), p = this.stage.props[`seal_${on}`];
      // сначала крупно показать пленную карту, потом заковать и положить под печать
      const mine = by === 'me', cx = 0, fx = L.show.fx, cy = wy(L.show.forbid[by]), from = mine ? spot('foe', LETTERS.indexOf(letter)) : L.altar.foe;
      this.focusActor(); this.dropCaptive(on);
      const c = this.captive[on] = this.picked ?? this.make(mine ? letter : 'F', from[0], from[1], L.cardH, mine); this.picked = null;
      c.focus.set(1); c.order = ACTIVE; c.x.t = cx; c.y.t = cy; c.z.t = 230; c.size.t = 430 * fx; c.glow.t = GLOW.wake; play('whoosh', c.x.v, 0.7);
      await wait(mine ? 620 : 460);
      // за картой встаёт ледяной дракон, взмах крыльев бросает цепи
      const dragon = new Glow(this.stage.scene, 'dragon', cx, cy, 800, FX_UNDER, { solid: 0.9, dissolve: true }).play(300, 860, 560, (m, _k, ms, pose) => {
        const up = out(ms / 460), beat = ease((ms - 110) / 170); m.position.set(cx, cy + (310 * up - 240) * fx, 238); m.scale.setScalar((680 + 300 * up) * fx);
        pose.flap = -0.75 * (1 - beat) + 0.5 * beat * Math.exp(-Math.max(0, ms - 280) / 260) + 0.1 * Math.sin(ms / 130); pose.fold = 0.35 * (1 - out(ms / 300)); pose.power = 1 + 0.9 * Math.exp(-Math.abs(ms - 260) / 110);
      });
      const bound = this.freeze(c, cx, cy, [[-1700, cy + 1430], [1700, cy + 1430], [-1700, cy - 1250], [1700, cy - 1250]]);
      await wait(240); c.glow.t = 0.5; await Promise.all([dragon, bound]);
      this.restCaptive(on); play('whoosh', x, 0.5); await wait(430);
      p.show.t = 1; p.scale.v = 1.6; play('land', x, 0.6); this.shards.burst(x, y, ICE, 12, 260, 16, [90, 90]); this.sparks.burst(x, y, COLOR.F, 20, 280);
      if (by === 'me') { this.frosted = letter; this.frost.at(...nest('foe', letter), L.cardH * 1.04, 3); this.frost.power.t = 0.6; }
      await wait(320); this.releaseActor();
    },
    UNFORBID: async ({ side: on }) => {
      if (on === 'foe') this.frost.power.t = 0;
      const p = this.stage.props[`seal_${on}`], { x, y } = p.mesh.position;
      for (let i = 0; i < 3; i++) { p.turn.d += i % 2 ? -5 : 5; await wait(90); }
      p.show.t = 0; this.dropCaptive(on); play('icebreak', x); this.stage.flash(x, y, COLOR.F, 1800); this.sparks.burst(x, y, COLOR.F, 60, 560); this.sparks.burst(x, y, 0xffffff, 20, 380);
      this.shards.burst(x, y, ICE, 46, 620, 26, [110, 110]); void shock(this.stage.scene, x, y, COLOR.F, 620, FX_OVER);
      await wait(480); this.stage.power.t = 0;
    },
    /** Феникс поднимает карту из чаши. */
    RECOVER: async ({ side, letter }) => {
      const [bx, by] = L.bowl[side], x = 0, y = wy(L.show.recover[side]), fx = L.show.fx;
      this.focusActor(); this.stage.props[`bowl_${side}`].scale.v = 1.2; this.stage.flash(wx(bx), wy(by), COLOR.R, 2400); this.sparks.burst(wx(bx), wy(by), COLOR.R, 40, 460);
      play('phoenix', wx(bx) * 0.5); await wait(this.picked ? 120 : 220);
      const n = this.picked ?? this.make(letter, bx, by, 90, true); if (!this.picked) { n.roll.set(1.4); n.focus.set(1); }
      this.picked = null; n.order = ACTIVE; n.roll.t = 0; n.x.t = x; n.y.t = y; n.z.t = 240; n.size.t = 400 * fx; n.glow.t = GLOW.wake; n.focus.t = 1;
      const bird = new Glow(this.stage.scene, 'phoenix', x, y, 300, FX_UNDER, { heat: 0.006 }).play(300, 820, 520, (m, k) => {
        const r = Math.min(1, k * 2.6), e = 1 - (1 - r) ** 3; m.position.x = wx(bx) + (x - wx(bx)) * e; m.position.y = wy(by) + (y + 90 * fx - wy(by)) * e + k * 60 * fx;
        const s = (260 + 700 * e) * fx; m.scale.set(s * (1 + 0.07 * Math.sin(k * 26)), s, 1);
      });
      const embers = tween(1300, () => { if (Math.random() < 0.7) this.sparks.add({ x: n.x.v + (Math.random() - 0.5) * 420, y: n.y.v - 180 + Math.random() * 260, z: 250, vy: 90 + Math.random() * 160, life: 1, size: 8 + Math.random() * 12 }, COLOR.R); });
      await wait(200); this.stage.flash(x, y, COLOR.R, 3200);
      await Promise.all([bird, embers]); this.toHand(n, side); await wait(380);
    },
    /** Пантера выходит из дыма, замирает, чтобы её разглядели, и бросается сквозь карту: след когтей рассекает её, половины летят в сброс хозяина. */
    STEAL: async ({ side: victim, n }) => {
      const v = this.half[victim].space.splice(n, 1)[0], x = v.x.t * 0.7, y = wy(L.show.steal[victim]), fx = L.show.fx, scene = this.stage.scene, LEAP = 780, HIT = 1020;
      const sx = Math.min(x + 310 * fx, L.show.beastX), sy = y + 225 * fx; // место, где зверь виден целиком
      const path = (ms: number) => {
        const u = (ms - LEAP) / (HIT - LEAP), crouch = ease((ms - 480) / 260) * (u < 0 ? 1 : Math.max(0, 1 - u * 3));
        if (u >= 1) { const go = 1.15 * out((ms - HIT) / 520); return [x - go * 760, y - go * 640, 0]; }
        const k = Math.max(0, u) ** 1.7, slow = 26 * Math.min(1, ms / 480); return [sx + (x - sx) * k - slow * (1 - k) + 46 * crouch, sy + (y - sy) * k - slow * (1 - k) + 34 * crouch, crouch];
      };
      this.focusActor(); v.focus.t = 1; v.order = ACTIVE; v.x.t = x; v.y.t = y; v.z.t = 230; v.size.t = 430 * fx; v.glow.t = GLOW.wake; this.layout(); play('whoosh', x, 0.7); await wait(420);
      const leap = (late: number, power: number) => new Glow(scene, 'panther', sx, sy, 900, FX_OVER + (late ? 1 : 3), { solid: late ? 0 : 0.95, dissolve: true, heat: 0.004 }).play(320, HIT - 260 + late, 420, (m, _k, ms, pose) => {
        const [px, py, crouch] = path(Math.max(0, ms - late)), run = ease((ms - late - LEAP) / (HIT - LEAP)); m.position.set(px, py, 262); m.scale.setScalar((800 + 50 * out(ms / 700) - 40 * crouch + 160 * run) * fx); m.rotation.z = -0.06 * crouch + 0.14 * run;
        pose.power = late ? power * run : 1 + 0.35 * Math.exp(-(((ms - 560) / 120) ** 2)) + 0.35 * Math.exp(-Math.abs(ms - HIT) / 60); pose.flap = 0.03 * Math.sin(ms / 150) + 0.12 * run;
      });
      void leap(80, 0.22); const beast = leap(0, 1);
      const trail = tween(HIT + 260, (k) => { const ms = k * (HIT + 260), [px, py] = path(ms); if (ms > LEAP || Math.random() < 0.4) this.sparks.add({ x: px + (Math.random() - 0.3) * 420, y: py + (Math.random() - 0.3) * 320, z: 250, vx: 60 + Math.random() * 120, vy: 60 + Math.random() * 120, life: 0.9, size: 12 + Math.random() * 16 }, COLOR.S); });
      this.stage.flash(sx, sy, COLOR.S, 1600);
      await wait(LEAP); play('whoosh', sx); await wait(HIT - LEAP - 110); play('blade', x); await wait(70);
      void new Glow(scene, 'slash', x, y, 1080, FX_OVER + 2, { reveal: 'slash' }).play(110, 170, 460, (m, k, _ms, pose) => { pose.power = 0.75; m.rotation.z = Math.PI; m.scale.setScalar((1120 + 200 * k) * fx); });
      await wait(40); this.stage.flash(x, y, COLOR.S, 4200); this.stage.shake.d += 760; v.cut = 0.001;
      void shock(scene, x, y, COLOR.S, 1100, FX_UNDER); this.sparks.burst(x, y, COLOR.S, 70, 760, 18);
      for (let i = 0; i < 44; i++) { const k = Math.random() - 0.5, side = i % 2 ? 1 : -1, f = 260 + Math.random() * 620; this.shards.add(x + k * 290, y + k * 270, STONE[i % 3], -0.68 * side * f + 260 * Math.random(), 0.73 * side * f + 200, 12 + Math.random() * 24); }
      await tween(460, (k) => { v.cut = 0.8 * out(k); });
      await Promise.all([beast, trail]); v.focus.t = 0; await this.sink(v, victim); this.releaseActor(); this.layout();
    },
    /** Из ямы поднимается кобра, под ней захлопывается капкан и ложится на своё место. */
    TRAP: async ({ side: on }) => {
      const half = this.half[on], i = Math.min(3, half.traps++), x = wx(L.trapX + i * L.trapStep), y = wy(L.threat[on]), p = this.stage.props[`trap_${on}_${i}`], fx = L.show.fx, cx = L.trapX > L.w * 0.8 ? 0 : x * 0.45, cy = wy(L.show.trap[on]);
      this.focusActor(); await wait(TIME.dimIn); const snake = this.viper(cx, cy + 90 * fx, 860 * fx, 620); await wait(240); play('jaws', cx);
      const fly = (ms: number) => ease((ms - 640) / 260), jaws = this.bite(cx, cy, 620 * fx, 210 * fx, 640, 300, (ms) => [cx + (x - cx) * fly(ms), cy + (y - cy) * fly(ms), 1 - (1 - 0.26 / fx) * fly(ms)]);
      await wait(280); this.stage.flash(cx, cy, COLOR.T, 2600); this.stage.shake.d += 420; void shock(this.stage.scene, cx, cy, COLOR.T, 900, FX_UNDER); this.sparks.burst(cx, cy, COLOR.T, 44, 560); this.shards.burst(cx, cy, STEEL, 22, 520, 18, [380, 40]);
      await wait(600); p.show.t = 1; p.scale.v = 1.7; play('land', x, 0.5); this.sparks.burst(x, y, COLOR.T, 20, 280);
      await Promise.all([jaws, snake]); this.releaseActor();
    },
    /** Ловушка сработала: челюсти хватают карту из руки. */
    TRAPHIT: async ({ side, letter, n }) => {
      this.stage.dark(); this.springTrap(side);
      const c = this.take(side, n, letter), x = 0, y = wy(L.show.trapHit[side]), fx = L.show.fx; c.order = ACTIVE; c.focus.t = 1; c.flip.t = 1; c.roll.t = 0; c.x.t = x; c.y.t = y; c.z.t = 230; c.size.t = L.show.snake[0] * 0.33; c.glow.t = 0.9; play('whoosh');
      await wait(440); const snake = this.viper(x, y + L.show.snake[1], L.show.snake[0], 640); await wait(240); play('jaws', x);
      const jaws = this.bite(x, y, L.show.snake[0] * 0.644, 330 * fx, 760, 420);
      await wait(280); this.stage.flash(x, y, COLOR.T, 3000); this.stage.shake.d += 760; void shock(this.stage.scene, x, y, COLOR.T, 1200, FX_UNDER); this.sparks.burst(x, y, COLOR.T, 60, 620); this.shards.burst(x, y, [...STEEL, 0x7d7366], 40, 660, 24, [300, 60]); c.roll.d += 5; c.glow.t = 0;
      await Promise.all([jaws, snake]); c.focus.t = 0; await this.sink(c, side); this.stage.calm(); this.layout();
    },
    TRAPMISS: async ({ side }) => { this.springTrap(side); play('fizzle'); await wait(420); },
    SKIP: async () => { play('fizzle'); this.stage.props.sundial.turn.d += 7; await wait(420); },
    /** Брать нечего: свет в трещинах вздрагивает и гаснет. */
    FIZZLE: async () => { const c = this.actor; if (!c) return; play('fizzle', c.x.v); c.glow.v = 1.2; c.glow.t = 0; for (let i = 0; i < 3; i++) { c.roll.d += i % 2 ? -3 : 3; await wait(110); } await wait(160); },
    ENDTURN: async () => { this.byI = false; this.releaseActor(); this.actor = null; await wait(TIME.between); },
    END: async ({ side, letter: reason }) => this.finale(side, String(reason)),
  };

  // ---------------------------------------------------------- духи стихий

  /** Четыре цепи влетают и стягивают карту за 240 мс (под удар звука), от краёв нарастает лёд, потом цепи лопаются. */
  private async freeze(c: CardView, x: number, y: number, roots: [number, number][]) {
    const scene = this.stage.scene, HIT = 240, HOLD = 720, OUT = 380, h = c.size.t; play('ice', x);
    void new Glow(scene, 'frost', x, y, h, FX_CRUST, { reveal: 'inward', solid: 0.8, dissolve: true }).play(HIT + 300, HOLD + 60, 520, (m, _k, ms) => {
      const s = c.size.v * (1.2 - 0.06 * out(ms / 500)); m.position.set(c.x.v, c.y.v, c.z.v + 6); m.scale.set(s * 0.86, s, 1); m.rotation.z = c.roll.v;
    });
    const chains = roots.map(([fx, fy], i) => {
      const dx = x - fx, dy = y - fy, d = Math.hypot(dx, dy), far = h * 0.46, nudge = (i % 2 ? 1 : -1) * h * 0.09;
      return new Chain(scene, [fx, fy], [x + (dx / d) * far - (dy / d) * nudge, y + (dy / d) * far + (dx / d) * nudge], FX_OVER + i, h * 0.17);
    });
    const all = chains.map((k) => k.play(HIT, HOLD, OUT));
    await wait(HIT); this.stage.flash(x, y, COLOR.F, 4000); this.stage.shake.d += 560; void shock(scene, x, y, COLOR.F, 1150, FX_UNDER); this.sparks.burst(x, y, COLOR.F, 60, 620);
    this.shards.burst(x, y, ICE, 34, 640, 22, [h * 0.7, h]);
    await wait(HOLD); for (const k of chains) for (const [px, py] of k.points(22)) if (Math.abs(px) < L.w * 0.56) this.shards.add(px, py, ICE[(Math.random() * 3) | 0], (Math.random() - 0.5) * 380, 120 + Math.random() * 240, 14 + Math.random() * 18);
    await Promise.all(all);
  }

  /** Кобра вырастает снизу, раздувает капюшон и бросается вперёд ровно к щелчку капкана. */
  private viper(x: number, y: number, size: number, hold: number) {
    return new Glow(this.stage.scene, 'viper', x, y, size, FX_UNDER, { reveal: 'up', solid: 0.9, dissolve: true, heat: 0.003 }).play(340, hold, 520, (m, _k, ms, pose) => {
      const up = out(ms / 380), lunge = Math.exp(-(((ms - 530) / 90) ** 2)); m.position.set(x + Math.sin(ms / 210) * 14, y - 200 * (1 - up) - 50 * lunge, 238); m.scale.setScalar(size * (0.72 + 0.28 * up + 0.13 * lunge)); m.rotation.z = 0.05 * Math.sin(ms / 260);
      pose.fold = 0.7 * (1 - up); pose.power = 1 + 0.8 * lunge;
    });
  }

  /** Стальной капкан из двух половин: распахивается и захлопывается за 280 мс (под удар звука). `path` уводит его на место. */
  private bite(x: number, y: number, w: number, gap: number, hold: number, fade: number, path: (ms: number) => [number, number, number] = () => [x, y, 1]) {
    const SNAP = 280, img = tex('jaw').image as HTMLImageElement, r = img.height / img.width;
    return Promise.all([1, -1].map((dir) => new Glow(this.stage.scene, 'jaw', x, y, w, FX_OVER + (dir > 0 ? 1 : 0), { solid: 1, dissolve: true }).play(110, hold, fade, (m, _k, ms, pose) => {
      const u = ms / SNAP, open = u < 1 ? (u < 0.6 ? 0.8 + 0.3 * out(u / 0.6) : 1.1 * (1 - ((u - 0.6) / 0.4) ** 2.4)) : 0.13 * Math.exp(-(ms - SNAP) / 70) * Math.abs(Math.sin((ms - SNAP) / 34));
      const [px, py, s] = path(ms); m.position.set(px + (dir > 0 ? 0 : w * 0.03 * s), py + dir * (w * r * 0.25 + gap * open) * s, 256); m.scale.set(w * s, dir * w * r * s, 1); m.rotation.z = dir * 0.05 * open; pose.power = 1 + 0.6 * Math.exp(-Math.abs(ms - SNAP) / 60);
    })));
  }

  // -------------------------------------------------------- общие движения

  private take(side: Side, n: number, letter: Letter) {
    const c = this.half[side].hand.splice(n, 1)[0]; c.calm = false; if (c === this.held) this.held = null;
    if (side === 'me') return c;
    // рубашка соперника превращается в настоящую карту только в момент показа
    const real = new CardView(letter, c.x.v, c.y.v, c.size.v, false); real.roll.set(c.roll.v - Math.PI * 2); real.z.set(c.z.v); real.addTo(this.stage.scene); this.all.add(real); this.drop(c); return real;
  }
  private async raise(side: Side, letter: Letter, n: number) {
    const c = this.take(side, n, letter); this.layout(); play('pick', c.x.v);
    c.order = ACTIVE; c.x.t = 0; c.y.t = wy(L.show.raise[side]); c.z.t = 260; c.size.t = 500 * L.show.fx; c.roll.t = 0; c.glow.t = GLOW.wake; c.flip.t = 1;
    await wait(side === 'me' ? TIME.raise : TIME.raise + TIME.reveal); return c;
  }
  private restCaptive(on: Side) { const c = this.captive[on]!; c.focus.t = 0; c.x.t = wx(L.sealX); c.y.t = wy(L.threat[on]); c.z.t = 0; c.size.t = L.captiveH; c.roll.t = 0; c.order = 3; }
  private dropCaptive(on: Side) { const c = this.captive[on]; if (!c) return; this.captive[on] = null; c.fade.t = 0; void wait(500).then(() => this.drop(c)); }
  private focusActor() { this.stage.dark(); if (this.actor) { this.actor.focus.t = 1; this.actor.glow.t = GLOW.wake; } }
  private releaseActor() { if (this.actor) { this.actor.focus.t = 0; this.actor.glow.t = GLOW.rest; } this.stage.calm(); }
  private toHand(c: CardView, side: Side) { c.focus.t = 0; c.glow.t = GLOW.rest; if (side === 'foe') c.flip.t = -1; this.half[side].hand.push(c); this.releaseActor(); play('draw', c.x.v, 0.7); this.layout(); }
  private springTrap(side: Side) { const h = this.half[side]; h.traps--; if (h.traps < 4) this.stage.props[`trap_${side}_${h.traps}`].show.t = 0; }

  private async burst(side: Side, letter: Letter) {
    const [ax, ay] = L.altar[side], x = wx(ax), y = wy(ay), ty = wy(L.show.burst[side]), fx = L.show.fx, low = (side === 'me' ? 330 : 295) * fx;
    this.focusActor(); this.stage.props[`altar_${side}`].scale.v = 1.18; await wait(TIME.dimIn); play('gold', x);
    const n = this.fromDeck(side, letter); n.focus.set(1); n.order = ACTIVE;
    const at = (k: number) => [x - x * out(k), y + (ty - y) * out(k)];
    void new Glow(this.stage.scene, 'burst', x, y, 700, FX_UNDER - 1).play(240, 380, 480, (m, k) => { const [px, py] = at(k * 2.4); m.rotation.z = k * 0.5; m.position.set(px, py, 236); m.scale.setScalar((700 + 420 * k) * fx); });
    // олень выходит за картой и поднимает её между рогов; рога вырастают снизу вверх
    const stag = new Glow(this.stage.scene, 'stag', 0, ty - low, 960, FX_UNDER, { reveal: 'up', solid: 0.75, dissolve: true }).play(620, 640, 560, (m, _k, ms, pose) => {
      const up = out(ms / 560), toss = ease((ms - 380) / 200) * Math.exp(-Math.max(0, ms - 580) / 260); m.position.set(0, ty - low - 260 * (1 - up) + 46 * toss, 238); m.scale.setScalar((840 + 130 * up) * fx); m.rotation.z = 0.05 * Math.sin(ms / 330) - 0.05 * (1 - up);
      n.y.t = ty + 60 * toss; pose.flap = -0.16 * toss + 0.03 * Math.sin(ms / 200); pose.power = 1 + 0.7 * Math.exp(-Math.abs(ms - 500) / 130);
    });
    const leaves = tween(1500, () => { if (Math.random() < 0.55) this.shards.add((Math.random() - 0.5) * 900, ty + 200 + Math.random() * 380, LEAF[(Math.random() * 3) | 0], (Math.random() - 0.5) * 160, 40, 13 + Math.random() * 13, { g: -170, life: 1.5, long: 1.9 }); });
    n.x.t = 0; n.y.t = ty; n.z.t = 260; n.size.t = (side === 'me' ? 470 : 400) * fx; n.flip.t = side === 'me' ? 1 : -1; n.glow.t = GLOW.wake;
    this.stage.flash(x, y, COLOR.I, 2400); this.sparks.burst(x, y, COLOR.I, 50, 620); await wait(500);
    this.stage.flash(0, ty, COLOR.I, 3000); this.stage.shake.d += 200; void shock(this.stage.scene, 0, ty, COLOR.I, 1200, FX_UNDER - 1, 700); this.shards.burst(0, ty, LEAF, 34, 560, 17, [420, 420]);
    await Promise.all([stag, leaves]); this.toHand(n, side); await wait(380);
  }

  private async sink(c: CardView, side: Side, quiet = false) {
    const [bx, by] = L.bowl[side], x = wx(bx), y = wy(by), color = side === 'me' ? 0x4fe0d0 : COLOR.R;
    c.x.t = x; c.y.t = y; c.size.t = 70; c.z.t = 0; c.roll.t = 2.4; c.glow.t = 0.2; c.focus.t = 0; await wait(430);
    c.fade.t = 0;
    if (!quiet) { play(side === 'me' ? 'water' : 'embers', x); this.stage.props[`bowl_${side}`].scale.v = 1.22; this.stage.flash(x, y, color, 1600); this.sparks.burst(x, y, color, 40, 420); }
    await wait(300); this.drop(c);
  }

  /** Победа — солнце, поражение — те же пять карт, но в углях и под тёмным светом. */
  private async finale(winner: Side, reason: string) {
    const won = winner === 'me', { space } = this.half[winner], color = won ? GOLD : DANGER, y = wy(L.show.finale[winner]), step = L.show.finaleStep;
    this.calls.me.power.t = this.calls.foe.power.t = 0; this.stage.dark(); mood('silence'); await wait(300);
    const same = LETTERS.find((l) => space.filter((c) => c.letter === l).length >= 5);
    const five = reason === 'DECK_OUT' ? [] : reason === 'FIRST_SET' ? LETTERS.map((l) => space.filter((c) => c.letter === l).at(-1)!) : space.filter((c) => c.letter === same).slice(0, 5);
    if (reason === 'DECK_OUT') { const a = this.stage.props[`altar_${other(winner)}`]; for (let i = 0; i < 4; i++) { a.turn.d += i % 2 ? -4 : 4; await wait(120); } }
    for (const [i, c] of five.entries()) {
      const u = i - 2; c.focus.t = 1; c.glow.t = GLOW.wake; c.order = ACTIVE + (2 - Math.abs(u)); c.x.t = u * step; c.y.t = y + 20 - u * u * 24; c.z.t = 220; c.size.t = 340; c.roll.t = -u * 6 * DEG;
      this.stage.flash(c.x.t, c.y.t, COLOR[c.letter], 2200); this.sparks.burst(c.x.t, c.y.t, COLOR[c.letter], 26, 420); play('land', c.x.t, 0.5); play(`note_${LETTERS[i]}`, c.x.t); await wait(FINALE[i]);
    }
    play(won ? 'win' : 'lose'); mood('menu', 9); this.stage.shake.d += 420; this.stage.flash(0, y, color, won ? 4200 : 2600); this.sparks.burst(0, y, color, won ? 160 : 90, won ? 900 : 520, 20);
    if (won) await new Glow(this.stage.scene, 'sun', 0, y, 1300, FX_UNDER).play(420, 2300, 900, (m, k) => { m.rotation.z = k * 0.7; m.scale.setScalar(1180 + 160 * k); });
    else await tween(2600, () => { if (Math.random() < 0.8) this.sparks.add({ x: (Math.random() - 0.5) * L.w, y: y + 380 - Math.random() * 700, z: 250, vy: -60 - Math.random() * 120, life: 1.6, size: 8 + Math.random() * 12 }, COLOR.R); });
    // последняя сыгранная карта больше не действует: вся пятёрка ложится в свои гнёзда и светится там
    this.actor = null; this.stage.power.t = 600; this.layout();
  }

  /** Повернули экран: всё лежащее переезжает на новые места, начатый выбор остаётся. */
  relayout() {
    for (const s of SIDES) {
      const [x, y] = L.altar[s]; this.half[s].deck.forEach((c, i) => { c.x.set(wx(x - i * 2)); c.y.set(wy(y + 16 - i * 4)); c.size.set(L.deckH[s]); });
      this.stage.props[`seal_${s}`].move(L.sealX, L.threat[s] + L.sealH * 0.43, L.sealH); for (let i = 0; i < 4; i++) this.stage.props[`trap_${s}_${i}`].move(L.trapX + i * L.trapStep, L.threat[s], L.threatH);
      if (this.captive[s] && this.stage.props[`seal_${s}`].show.t) this.restCaptive(s);
    }
    this.frost.at(...nest('foe', this.frosted), L.cardH * 1.04, 3); this.layout(); this.targets = []; this.place?.();
  }
  private put(place: () => void) { this.place = place; place(); }

  step(dt: number, dim: number) { this.shards.step(dt); for (const c of this.all) c.step(dt, dim); }
  glowStep(dt: number, t: number) { for (const a of [...this.auras, this.frost, ...Object.values(this.calls)]) a.step(dt, t); }
}
