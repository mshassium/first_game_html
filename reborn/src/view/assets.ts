import * as THREE from 'three';
import { LETTERS } from '../data/tuning';

const COLOR_MAPS = ['board', 'board_wide', 'board_far', 'menu_wide', 'back', 'seal', 'trap', 'sundial', 'menu', 'altar_me', 'altar_foe', 'bowl_me', 'bowl_foe',
  'slash', 'ring', 'phoenix', 'burst', 'jaws', 'sun', 'dragon', 'frost', 'chain', 'stag', 'panther', 'viper', 'jaw', ...LETTERS.flatMap((l) => [`card_${l}`, `card_${l}_g`])];
const DATA_MAPS = ['board_n', 'board_wide_n', ...LETTERS.map((l) => `card_${l}_n`)];
const textures = new Map<string, THREE.Texture>();

export const tex = (name: string) => {
  const t = textures.get(name);
  if (!t) throw new Error(`нет картинки ${name}`);
  return t;
};

export async function loadArt(anisotropy: number, progress: (k: number) => void) {
  const loader = new THREE.TextureLoader(), all = [...COLOR_MAPS, ...DATA_MAPS]; let done = 0;
  await Promise.all(all.map(async (n) => {
    const t = await loader.loadAsync(`art/${n}.webp`);
    t.colorSpace = DATA_MAPS.includes(n) ? THREE.NoColorSpace : THREE.SRGBColorSpace;
    t.anisotropy = anisotropy;
    textures.set(n, t); progress(++done / all.length);
  }));
  textures.set('shadow', softShadow());
  textures.set('aura', glowTexture(192, 252, (x, y) => { const d = Math.hypot(Math.max(0, Math.abs(x - 96) - 56), Math.max(0, Math.abs(y - 126) - 86)); return d < 1 ? 0.16 : Math.max(0, 1 - d / 38) ** 2.2; }));
  textures.set('pool', glowTexture(128, 128, (x, y) => Math.max(0, 1 - Math.hypot(x - 64, y - 64) / 63) ** 2));
}

function glowTexture(w: number, h: number, f: (x: number, y: number) => number) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d')!, img = g.createImageData(w, h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = (y * w + x) * 4; img.data[i] = img.data[i + 1] = img.data[i + 2] = 255 * f(x + 0.5, y + 0.5); img.data[i + 3] = 255; }
  g.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

function softShadow() {
  const c = document.createElement('canvas'); c.width = 128; c.height = 176;
  const g = c.getContext('2d')!, img = g.createImageData(128, 176);
  for (let y = 0; y < 176; y++) for (let x = 0; x < 128; x++) {
    const dx = Math.max(0, Math.abs(x - 63.5) - 34), dy = Math.max(0, Math.abs(y - 87.5) - 58);
    const k = Math.max(0, 1 - Math.hypot(dx, dy) / 29);
    img.data[(y * 128 + x) * 4 + 3] = 255 * k * k * (3 - 2 * k);
  }
  g.putImageData(img, 0, 0);
  return new THREE.CanvasTexture(c);
}
