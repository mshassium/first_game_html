export type Letter = 'F' | 'I' | 'R' | 'S' | 'T';
export const LETTERS: Letter[] = ['F', 'I', 'R', 'S', 'T'];

export const COLOR: Record<Letter, number> = { F: 0x78c8ff, I: 0xffc846, R: 0xff6e1e, S: 0xaa50ff, T: 0x3ce66e };
export const GOLD = 0xffd070, DANGER = 0xff4a1a;

type Pair<T> = { me: T; foe: T };
/** Стол: x вправо, y вниз, начало в левом верхнем углу видимого поля w×h. Стороны me/foe — чья карта или чей ход. */
interface Layout {
  w: number; h: number; board: { art: string; w: number; h: number };
  slotGap: number; slot: [number, number]; cardH: number; /** сдвиг каждой следующей одинаковой карты: число карт видно по краям */ step: [number, number];
  row: Pair<number>; bowl: Pair<[number, number]>; altar: Pair<[number, number]>; deckH: Pair<number>; dial: [number, number]; gear: [number, number];
  /** свет хода: центр, сдвиг к чьей стороне, размер */ turnGlow: { y: number; shift: number; w: number; h: number; power: number };
  props: [string, number, number, number][];
  /** Угрозы лежат рядом с рядом того, кому они грозят. */
  threat: Pair<number>; sealX: number; trapX: number; trapStep: number; threatH: number; sealH: number; captiveH: number;
  /** Игра по сети: имя соперника, кнопка эмоций, места масок. */ hud: { name: [number, number]; face: [number, number]; mask: Pair<[number, number]>; maskSize: number };
  hand: { me: { y: number; sizes: number[]; gap: number; max: number; reach: number; /** прогиб веера, наклон карты в градусах, насколько рука опускается в чужой ход */ arc: number; tilt: number; rest: number }; foe: { y: number; h: number; gap: number; max: number } };
  /** Крупный показ. fx — размер карт и духов, числа — высота, на которой идёт событие. */
  show: { fx: number; raise: Pair<number>; overflow: Pair<number>; forbid: Pair<number>; recover: Pair<number>; steal: Pair<number>; beastX: number; trap: Pair<number>; trapHit: Pair<number>; /** кобра над картой: рост и подъём */ snake: [number, number]; burst: Pair<number>;
    ban: number; revive: number; fanStep: number; finale: Pair<number>; finaleStep: number };
}
/** Телефон вертикально: пиксели эталонных кадров 1080×1890 (art/court.py). */
const TALL: Layout = {
  w: 1080, h: 1890, board: { art: 'board', w: 1080, h: 2360 },
  slotGap: 204, slot: [204, 300], cardH: 266, step: [0, 46],
  row: { me: 1005, foe: 505 }, bowl: { me: [128, 1325], foe: [128, 205] }, altar: { me: [950, 1312], foe: [945, 193] }, deckH: { me: 196, foe: 184 }, dial: [540, 752], gear: [1010, 752],
  turnGlow: { y: 752, shift: 62, w: 760, h: 420, power: 1 },
  props: [['bowl_foe', 128, 205, 215], ['altar_foe', 945, 205, 226], ['bowl_me', 128, 1325, 225], ['altar_me', 950, 1325, 240], ['sundial', 540, 752, 200]],
  threat: { me: 1372, foe: 752 }, sealX: 330, trapX: 750, trapStep: 38, threatH: 134, sealH: 92, captiveH: 178,
  hud: { name: [540, 300], face: [70, 752], mask: { me: [190, 1290], foe: [190, 250] }, maskSize: 270 },
  hand: { me: { y: 1634, sizes: [414, 370, 335, 310], gap: 186, max: 1056, reach: 300, arc: 9, tilt: 4.5, rest: 12 }, foe: { y: 78, h: 240, gap: 96, max: 470 } },
  show: { fx: 1, raise: { me: 1130, foe: 600 }, overflow: { me: 1180, foe: 420 }, forbid: { me: 720, foe: 900 }, recover: { me: 1000, foe: 600 }, steal: { me: 940, foe: 640 }, beastX: 130, trap: { me: 1252, foe: 692 }, trapHit: { me: 1150, foe: 470 }, snake: [1180, 130],
    burst: { me: 950, foe: 500 }, ban: 1015, revive: 1080, fanStep: 200, finale: { me: 880, foe: 640 }, finaleStep: 172 },
};
/** Телефон горизонтально и компьютер (art/export_wide.py). Ряды друг над другом, всё остальное — по бокам от них. */
const WIDE: Layout = {
  w: 1780, h: 1000, board: { art: 'board_wide', w: 2640, h: 1474 },
  slotGap: 240, slot: [180, 264], cardH: 238, step: [24, 10],
  row: { me: 490, foe: 205 }, bowl: { me: [96, 660], foe: [96, 112] }, altar: { me: [1690, 658], foe: [1690, 80] }, deckH: { me: 180, foe: 140 }, dial: [100, 348], gear: [1692, 348],
  turnGlow: { y: 348, shift: 142, w: 2000, h: 560, power: 0.5 },
  props: [['bowl_foe', 96, 112, 190], ['altar_foe', 1690, 89, 170], ['bowl_me', 96, 660, 200], ['altar_me', 1690, 670, 220], ['sundial', 100, 348, 176]],
  threat: { me: 490, foe: 240 }, sealX: 252, trapX: 1592, trapStep: 30, threatH: 124, sealH: 84, captiveH: 164,
  hud: { name: [96, 230], face: [1692, 472], mask: { me: [150, 640], foe: [150, 140] }, maskSize: 210 },
  hand: { me: { y: 818, sizes: [284, 274, 264, 254], gap: 196, max: 1240, reach: 150, arc: 5, tilt: 3, rest: 10 }, foe: { y: -22, h: 196, gap: 88, max: 470 } },
  show: { fx: 0.8, raise: { me: 540, foe: 440 }, overflow: { me: 540, foe: 440 }, forbid: { me: 500, foe: 500 }, recover: { me: 540, foe: 480 }, steal: { me: 540, foe: 480 }, beastX: 420, trap: { me: 520, foe: 470 }, trapHit: { me: 560, foe: 560 }, snake: [800, 72],
    burst: { me: 312, foe: 300 }, ban: 510, revive: 510, fanStep: 226, finale: { me: 470, foe: 470 }, finaleStep: 230 },
};
/** Действующая раскладка. Объект один и тот же, при повороте экрана меняется содержимое. */
export const LAYOUT: Layout = { ...TALL };
export const isWide = (aspect: number) => aspect > 1.1;
export const setLayout = (wide: boolean) => Object.assign(LAYOUT, wide ? WIDE : TALL);
/** Место n-й одинаковой карты в гнезде i. */
export const spot = (s: 'me' | 'foe', i: number, n = 0): [number, number] => [LAYOUT.w / 2 + (i - 2) * LAYOUT.slotGap + n * LAYOUT.step[0], LAYOUT.row[s] + n * LAYOUT.step[1] * (s === 'me' ? 1 : -1)];

export const SPRING = { k: 250, c: 22 };
export const GLOW = { rest: 0.35, wake: 1.35 };
export const DIM = 0.36;

/** Миллисекунды. */
export const TIME = { raise: 480, land: 230, settle: 260, dimIn: 160, draw: 420, between: 200, turn: 420, think: 330, reveal: 620 };
