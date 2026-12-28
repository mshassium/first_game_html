import { COLOR, GLOW, LAYOUT as L, Letter, LETTERS, TIME } from '../data/tuning';
import { CardView } from './card';
import { tween, wait } from './clock';
import { Glow, Sparks } from './fx';
import { Stage, wx, wy } from './stage';

type Row = Record<Letter, CardView[]>;
const emptyRow = (): Row => ({ F: [], I: [], R: [], S: [], T: [] });
const BOWL = { me: [128, 1325], foe: [128, 205] } as const;
const ACTIVE = 300;

/** Живой образец стола: движение, свет и пять эффектов. Правила и соперник подключаются в фазе 6. */
export class Table {
  hand: CardView[] = []; foeHand: CardView[] = []; me = emptyRow(); foe = emptyRow(); deck: CardView[] = []; busy = true;
  private all = new Set<CardView>(); private hover: CardView | null = null; private bag: Letter[] = []; private played = 0;
  constructor(private stage: Stage, private sparks: Sparks) {}

  private make(l: Letter, x: number, y: number, h: number, up = true) {
    const c = new CardView(l, wx(x), wy(y), h, up); this.all.add(c); c.addTo(this.stage.scene); return c;
  }
  private drop(c: CardView) { c.remove(); this.all.delete(c); }

  async deal(hand: string, me: string, foe: string) {
    this.busy = true;
    for (const c of [...this.all]) this.drop(c);
    this.hand = []; this.foeHand = []; this.deck = []; this.me = emptyRow(); this.foe = emptyRow();
    this.stage.calm(); this.stage.props.seal.show.set(0); this.stage.props.trap.show.set(0);
    for (const [x, y, h] of [[945, 205, 158], [950, 1325, 165]]) for (let i = 0; i < 4; i++) { const c = this.make('I', x - i * 2, y + 3 - i * 4, h, false); c.order = 3 + i; c.castsShadow = false; this.deck.push(c); }
    for (const l of me) this.seat(this.make(l as Letter, 950, 1325, 165, false), this.me);
    for (const l of foe) this.seat(this.make(l as Letter, 945, 205, 158, false), this.foe);
    for (let i = 0; i < 5; i++) { const c = this.make('I', 945, 205, 158, false); this.foeHand.push(c); }
    await wait(250);
    this.layout();
    for (const row of [this.foe, this.me]) for (const l of LETTERS) for (const c of row[l]) { c.flip.t = 1; await wait(60); }
    for (const l of hand) { this.draw(l as Letter); await wait(130); }
    await wait(500);
    this.busy = false;
  }

  private seat(c: CardView, row: Row) { row[c.letter].push(c); }
  private draw(l: Letter) { const c = this.make(l, 950, 1312, 165, false); this.hand.push(c); c.flip.t = 1; this.layout(); return c; }
  private nextLetter(): Letter {
    if (!this.bag.length) this.bag = [...LETTERS].sort(() => Math.random() - 0.5);
    return this.bag.pop()!;
  }

  layout() {
    for (const [row, y, dir] of [[this.foe, L.foeY, -1], [this.me, L.meY, 1]] as const)
      LETTERS.forEach((l, i) => row[l].forEach((c, n) => {
        c.x.t = wx(L.slotX(i)); c.y.t = wy(y + n * L.step * dir); c.size.t = L.cardH; c.roll.t = 0; c.z.t = 0; c.order = 20 + n;
      }));
    const n = this.hand.length, gap = Math.min(L.handGap, 760 / Math.max(1, n - 1));
    this.hand.forEach((c, i) => {
      const u = i - (n - 1) / 2, up = c === this.hover && !this.busy;
      c.x.t = wx(L.w / 2 + u * gap); c.y.t = wy(L.handY + u * u * 15 * (gap / L.handGap) - (up ? 90 : 0)); c.size.t = L.handH * (up ? 1.08 : 1);
      c.roll.t = up ? 0 : (-u * 5.5 * Math.PI) / 180; c.z.t = up ? 90 : 12; c.order = up ? 90 : 60 + i; c.glow.t = up ? 1.1 : GLOW.rest;
      if (!up) { c.tiltX.t = 0; c.tiltY.t = 0; }
    });
    this.foeHand.forEach((c, i) => { const u = i - 2; c.x.t = wx(540 + u * 96); c.y.t = wy(78 - u * u * 6); c.size.t = 240; c.roll.t = Math.PI - (u * 5 * Math.PI) / 180; c.z.t = 12; c.order = 40 + i; });
  }

  /** Карта под пальцем приподнимается и клонится к нему. */
  point(x: number, y: number) {
    if (this.busy) return;
    const hit = this.pick(x, y);
    if (hit !== this.hover) { this.hover = hit; this.layout(); }
    if (hit) { hit.tiltY.t = Math.max(-1, Math.min(1, (x - hit.x.v) / 150)) * 0.3; hit.tiltX.t = -Math.max(-1, Math.min(1, (y - hit.y.v) / 215)) * 0.24; }
  }
  pick(x: number, y: number) {
    if (y < wy(L.handY - 330)) for (let i = this.hand.length - 1; i >= 0; i--) { const c = this.hand[i]; if (Math.abs(x - c.x.t) < 150 && y < c.y.t + 235) return c; }
    return null;
  }

  async play(c: CardView | null | undefined) {
    if (this.busy || !c || !this.hand.includes(c)) return;
    this.busy = true; this.hover = null; this.played++;
    this.hand.splice(this.hand.indexOf(c), 1); this.layout();
    // показать карту, потом поставить в гнездо
    c.order = ACTIVE; c.x.t = 0; c.y.t = wy(1130); c.z.t = 260; c.size.t = 500; c.roll.t = 0; c.tiltX.t = c.tiltY.t = 0; c.glow.t = GLOW.wake;
    await wait(TIME.raise);
    const pile = this.me[c.letter]; this.seat(c, this.me); this.layout(); c.order = ACTIVE; c.z.t = 60; c.z.k = 420;
    await wait(TIME.land);
    c.z.t = 0; c.z.d = -900; this.stage.shake.d += 260; this.sparks.burst(c.x.t, c.y.t - 100, COLOR[c.letter], 26, 420);
    this.stage.flash(c.x.t, c.y.t, COLOR[c.letter], 900); this.stage.power.t = 0;
    for (const o of pile) if (o !== c) { o.y.d -= 260; o.glow.v = 1.4; }
    await wait(TIME.settle);
    c.order = 20 + pile.length - 1; c.z.k = 200;
    await this.effect[c.letter](c);
    c.glow.t = GLOW.rest; this.stage.calm();
    await wait(TIME.between);
    if (LETTERS.every((l) => this.me[l].length)) return this.win();
    while (this.hand.length < 5) { this.draw(this.nextLetter()); await wait(TIME.draw); }
    this.busy = false; this.layout();
  }

  private async spotlight(c: CardView, x: number, y: number, h: number) {
    this.stage.dark(); c.focus.t = 1; c.order = ACTIVE; c.x.t = x; c.y.t = y; c.z.t = 230; c.size.t = h; c.glow.t = GLOW.wake;
    await wait(420);
  }
  private release(c: CardView) { c.focus.t = 0; c.glow.t = GLOW.rest; }
  private async punch(name: string, x: number, y: number) {
    const p = this.stage.props[name]; p.show.t = 1; p.scale.v = 1.7; await wait(150);
    this.stage.shake.d += 200; this.sparks.burst(x, y, name === 'seal' ? COLOR.F : COLOR.T, 24, 330); await wait(350);
  }

  private effect: Record<Letter, (c: CardView) => Promise<void>> = {
    /** Лёд сковывает: печать падает на стол. */
    F: async (c) => {
      const x = wx(250), y = wy(L.midY);
      this.stage.dark(); c.focus.t = 1; await wait(TIME.dimIn);
      this.stage.flash(x, y, COLOR.F, 2600);
      const ring = new Glow(this.stage.scene, 'ring', x, y, 560, 1600).play(260, 420, 420, (m, k) => { m.rotation.z = -k * 1.5; m.scale.setScalar(620 - 240 * Math.min(1, k * 1.8)); });
      await wait(330); await this.punch('seal', x, y); await ring; this.release(c);
    },
    /** Новая карта вырывается из алтаря с лучами. */
    I: async (c) => {
      const x = wx(950), y = wy(1325);
      this.stage.dark(); c.focus.t = 1; this.stage.props.altar_me.scale.v = 1.18; await wait(TIME.dimIn);
      const n = this.make(this.nextLetter(), 950, 1312, 165, false); n.focus.set(1); n.order = ACTIVE;
      const sun = new Glow(this.stage.scene, 'burst', x - 60, y + 60, 900, ACTIVE * 4 - 4).play(240, 620, 480, (m, k) => { m.rotation.z = k * 0.5; m.position.x = x - 60 - 260 * Math.min(1, k * 2); m.position.y = y + 60 + 200 * Math.min(1, k * 2); });
      n.x.t = 90; n.y.t = wy(1080); n.z.t = 260; n.size.t = 470; n.flip.t = 1; n.glow.t = GLOW.wake;
      this.stage.flash(120, wy(1080), COLOR.I, 3000); this.sparks.burst(x, y, COLOR.I, 50, 620);
      await sun; this.release(n); this.release(c); this.hand.push(n); this.stage.calm(); this.layout(); await wait(380);
    },
    /** Феникс поднимает карту из чаши и отдаёт в руку. */
    R: async (c) => {
      const [bx, by] = BOWL.me, x = wx(430), y = wy(1000);
      this.stage.dark(); c.focus.t = 1; this.stage.props.bowl_me.scale.v = 1.2; this.stage.flash(wx(bx), wy(by), COLOR.R, 2400); this.sparks.burst(wx(bx), wy(by), COLOR.R, 40, 460);
      await wait(220);
      const n = this.make(this.nextLetter(), bx, by, 90, true); n.focus.set(1); n.order = ACTIVE; n.roll.set(1.4); n.roll.t = 0;
      n.x.t = x; n.y.t = y; n.z.t = 240; n.size.t = 400; n.glow.t = GLOW.wake;
      const bird = new Glow(this.stage.scene, 'phoenix', x, y, 300, ACTIVE * 4 - 4, false, 0.006).play(300, 820, 520, (m, k) => {
        const r = Math.min(1, k * 2.6), e = 1 - (1 - r) ** 3; m.position.x = wx(bx) + (x - wx(bx)) * e; m.position.y = wy(by) + (y + 90 - wy(by)) * e + k * 60;
        const s = 260 + 820 * e; m.scale.set(s * (1 + 0.07 * Math.sin(k * 26)), s, 1);
      });
      const embers = tween(1300, () => { if (Math.random() < 0.7) this.sparks.add({ x: n.x.v + (Math.random() - 0.5) * 420, y: n.y.v - 180 + Math.random() * 260, z: 250, vy: 90 + Math.random() * 160, life: 1, size: 8 + Math.random() * 12 }, COLOR.R); });
      await wait(200); this.stage.flash(x, y, COLOR.R, 3200);
      await Promise.all([bird, embers]); this.release(n); this.release(c); this.hand.push(n); this.stage.calm(); this.layout(); await wait(380);
    },
    /** Клинок рассекает карту соперника, половины летят в угли. */
    S: async (c) => {
      const pile = LETTERS.map((l) => this.foe[l]).reduce((a, b) => (b.length > a.length ? b : a)), v = pile.pop();
      if (!v) { c.roll.d += 6; await wait(400); return; }
      const x = v.x.t * 0.7, y = wy(560);
      c.focus.t = 1; await this.spotlight(v, x, y, 430);
      this.stage.flash(x, y, COLOR.S, 3600);
      const blade = new Glow(this.stage.scene, 'slash', x, y, 1080, 1600, true).play(130, 260, 420, (m, k) => m.scale.setScalar(1080 + 160 * k));
      await wait(110); this.stage.shake.d += 620; this.sparks.burst(x, y, COLOR.S, 70, 760, 18); v.cut = 0.001;
      await tween(420, (k) => { v.cut = 0.75 * (1 - (1 - k) ** 3); });
      await wait(120); this.release(v);
      const [bx, by] = BOWL.foe; v.x.t = wx(bx); v.y.t = wy(by); v.size.t = 70; v.z.t = 0; v.roll.t = 2.4;
      await Promise.all([blade, wait(430)]);
      v.fade.t = 0; this.stage.props.bowl_foe.scale.v = 1.22; this.stage.flash(wx(bx), wy(by), COLOR.R, 1800); this.sparks.burst(wx(bx), wy(by), COLOR.R, 46, 420);
      await wait(420); this.drop(v); this.release(c); this.layout();
    },
    /** Челюсти смыкаются над столом и остаются ждать соперника. */
    T: async (c) => {
      const x = wx(830), y = wy(L.midY);
      this.stage.dark(); c.focus.t = 1; await wait(TIME.dimIn);
      const jaws = new Glow(this.stage.scene, 'jaws', x, y, 700, 1600).play(200, 520, 400, (m, k) => { const open = k < 0.24 ? 1 : Math.max(0, 1 - (k - 0.24) * 14); m.scale.setScalar(330 + 330 * open); m.rotation.z = open * 0.25; });
      await wait(270); this.stage.flash(x, y, COLOR.T, 3000); await this.punch('trap', x, y); await jaws; this.release(c);
    },
  };

  /** Пять разных: буквы поднимаются по очереди, над ними встаёт солнце. */
  private async win() {
    this.stage.dark(); await wait(250);
    const five = LETTERS.map((l) => this.me[l][this.me[l].length - 1]);
    for (const [i, c] of five.entries()) {
      const u = i - 2; c.focus.t = 1; c.glow.t = GLOW.wake; c.order = ACTIVE + (2 - Math.abs(u)); c.x.t = u * 188; c.y.t = wy(860 + u * u * 26); c.z.t = 220; c.size.t = 370; c.roll.t = (-u * 6 * Math.PI) / 180;
      this.stage.flash(c.x.t, c.y.t, COLOR[c.letter], 2200); this.sparks.burst(c.x.t, c.y.t, COLOR[c.letter], 26, 420); await wait(210);
    }
    this.stage.shake.d += 420; this.stage.flash(0, wy(880), 0xffd070, 4200); this.sparks.burst(0, wy(880), 0xffd070, 160, 900, 20);
    await new Glow(this.stage.scene, 'sun', 0, wy(880), 1300, ACTIVE * 4 - 4).play(420, 2300, 700, (m, k) => { m.rotation.z = k * 0.7; m.scale.setScalar(1180 + 160 * k); });
    await this.deal('SIRFT', 'FSS', 'FIIRRS');
  }

  step(dt: number, dim: number) { for (const c of this.all) c.step(dt, dim); }
}
