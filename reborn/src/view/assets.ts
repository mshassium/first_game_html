import * as THREE from 'three';
import { LETTERS } from '../data/tuning';

const COLOR_MAPS = ['board', 'board_far', 'back', 'seal', 'trap', 'sundial', 'altar_me', 'altar_foe', 'bowl_me', 'bowl_foe',
  'slash', 'ring', 'phoenix', 'burst', 'jaws', 'sun', ...LETTERS.flatMap((l) => [`card_${l}`, `card_${l}_g`])];
const DATA_MAPS = ['board_n', ...LETTERS.map((l) => `card_${l}_n`)];
const textures = new Map<string, THREE.Texture>();

export const tex = (name: string) => {
  const t = textures.get(name);
  if (!t) throw new Error(`нет картинки ${name}`);
  return t;
};

export async function loadArt(anisotropy: number) {
  const loader = new THREE.TextureLoader();
  await Promise.all([...COLOR_MAPS, ...DATA_MAPS].map(async (n) => {
    const t = await loader.loadAsync(`art/${n}.webp`);
    t.colorSpace = DATA_MAPS.includes(n) ? THREE.NoColorSpace : THREE.SRGBColorSpace;
    t.anisotropy = anisotropy;
    textures.set(n, t);
  }));
  textures.set('shadow', softShadow());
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
