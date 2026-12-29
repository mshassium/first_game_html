import { LAYOUT } from '../data/tuning';
import type { NetMatch } from '../net/match';
import { play } from '../view/sound';

const MASKS: [string, string][] = [['laugh', 'Смех'], ['sly', 'Насмешка'], ['wow', 'Удивление'], ['rage', 'Злость'], ['cry', 'Плач'], ['honor', 'Уважение']];
/** Пауза между своими эмоциями, мс: маска успевает показаться целиком. */
const REST = 3000, SHOW = 2300;
const mask = (n: number) => Object.assign(new Image(), { src: `art/mask_${MASKS[n][0]}.webp`, alt: MASKS[n][1] });

/** Поверх стола в игре по сети: имя соперника и маски-эмоции. */
export class Hud {
  private root = document.createElement('div'); private name = document.createElement('div'); private face = document.createElement('button'); private fan = document.createElement('div'); private net: NetMatch | null = null;
  constructor(private toScreen: (x: number, y: number) => [number, number, number]) {
    this.root.id = 'hud'; this.root.hidden = true; this.name.className = 'foe'; this.face.className = 'face'; this.face.ariaLabel = 'Показать эмоцию'; this.fan.className = 'fan'; this.fan.hidden = true; this.face.append(mask(0));
    this.fan.append(...MASKS.map(([, text], n) => { const b = document.createElement('button'); b.ariaLabel = text; b.append(mask(n)); b.onclick = () => { this.fan.hidden = true; this.send(n); }; return b; }));
    this.face.onclick = () => { play('choose'); this.fan.hidden = !this.fan.hidden; };
    addEventListener('pointerdown', (e) => { if (!this.root.contains(e.target as Node)) this.fan.hidden = true; });
    this.root.append(this.name, this.face, this.fan); document.body.append(this.root);
  }
  open(net: NetMatch) {
    this.net = net; this.root.hidden = false; this.fan.hidden = true; this.face.disabled = false; this.name.textContent = net.foe; this.name.classList.remove('off'); this.place();
    net.onEmote = (n) => this.pop('foe', n); net.onOffline = (off) => { this.name.classList.toggle('off', off); this.name.textContent = off ? 'Связь пропала, ищу…' : net.foe; };
  }
  close() { this.net = null; this.root.hidden = true; for (const p of this.root.querySelectorAll('.pop')) p.remove(); }
  place() {
    const at = (e: HTMLElement, [x, y]: [number, number], size?: number) => { const [px, py, k] = this.toScreen(x, y); Object.assign(e.style, { left: `${px}px`, top: `${py}px`, ...(size ? { width: `${size * k}px`, height: `${size * k}px` } : {}) }); return k; };
    const { name, face, maskSize } = LAYOUT.hud, k = at(this.name, name); this.name.style.fontSize = `${Math.max(13, 40 * k)}px`; at(this.face, face, Math.max(92, 44 / k));
    at(this.fan, face); this.fan.style.setProperty('--m', `${Math.max(140 * k, 52)}px`); this.fan.classList.toggle('left', face[0] > LAYOUT.w / 2);
    for (const p of this.root.querySelectorAll<HTMLElement>('.pop')) at(p, LAYOUT.hud.mask[p.dataset.side as 'me' | 'foe'], maskSize);
  }
  private send(n: number) { this.net?.emote(n); this.pop('me', n); this.face.disabled = true; setTimeout(() => { this.face.disabled = false; }, REST); }
  /** Маска вырастает над чашей того, кто её показал. */
  private pop(side: 'me' | 'foe', n: number) {
    this.root.querySelector(`.pop[data-side=${side}]`)?.remove();
    const p = document.createElement('div'); p.className = 'pop'; p.dataset.side = side; p.append(mask(n)); this.root.append(p); this.place(); play('land', -300, 0.55); setTimeout(() => p.remove(), SHOW);
  }
}
