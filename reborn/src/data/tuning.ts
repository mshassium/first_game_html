export type Letter = 'F' | 'I' | 'R' | 'S' | 'T';
export const LETTERS: Letter[] = ['F', 'I', 'R', 'S', 'T'];

export const COLOR: Record<Letter, number> = { F: 0x78c8ff, I: 0xffc846, R: 0xff6e1e, S: 0xaa50ff, T: 0x3ce66e };
export const GOLD = 0xffd070, DANGER = 0xff4a1a;

/** Раскладка в пикселях эталонных кадров 1080×1890 (art/court.py). */
export const LAYOUT = {
  w: 1080, h: 1890, boardH: 2360, slotX: (i: number) => 540 + (i - 2) * 204,
  midY: 752, cardH: 266, step: 46, handGap: 186,
  row: { me: 1005, foe: 505 }, bowl: { me: [128, 1325], foe: [128, 205] }, altar: { me: [950, 1312], foe: [945, 193] }, deckH: { me: 196, foe: 184 },
  /** Угрозы лежат под рядом того, кому они грозят. */
  threat: { me: 1372, foe: 752 }, sealX: 330, trapX: 750, trapStep: 38, threatH: 134, sealH: 92, captiveH: 178,
  hand: { me: { y: 1662 }, foe: { y: 78, h: 240 } },
};

export const SPRING = { k: 250, c: 22 };
export const GLOW = { rest: 0.35, wake: 1.35 };
export const DIM = 0.36;

/** Миллисекунды. */
export const TIME = { raise: 480, land: 230, settle: 260, dimIn: 160, draw: 420, between: 200, turn: 420, think: 330, reveal: 620 };
