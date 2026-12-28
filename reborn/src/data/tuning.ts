export type Letter = 'F' | 'I' | 'R' | 'S' | 'T';
export const LETTERS: Letter[] = ['F', 'I', 'R', 'S', 'T'];

export const COLOR: Record<Letter, number> = { F: 0x78c8ff, I: 0xffc846, R: 0xff6e1e, S: 0xaa50ff, T: 0x3ce66e };

/** Раскладка в пикселях эталонных кадров 1080×1890 (art/court.py). */
export const LAYOUT = {
  w: 1080, h: 1890, boardH: 2360, slotX: (i: number) => 540 + (i - 2) * 204,
  foeY: 505, midY: 752, meY: 1005, cardH: 266, step: 46, handY: 1662, handH: 430, handGap: 186,
};

export const SPRING = { k: 250, c: 22 };
export const GLOW = { rest: 0.35, wake: 1.35 };
export const DIM = 0.36;

/** Миллисекунды. */
export const TIME = { raise: 480, land: 230, settle: 260, dimIn: 160, hold: 700, draw: 420, between: 200 };
