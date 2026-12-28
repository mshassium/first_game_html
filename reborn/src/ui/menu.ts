import '@fontsource/forum/cyrillic-400.css';
import '@fontsource/forum/latin-400.css';
import './menu.css';
import type { Level } from '../core/ai';
import { Match } from '../core/match';
import { savedGame, saveSettings, settings } from '../settings';
import { applyVolume, play } from '../view/sound';

export interface Actions { start(resume: boolean): void; leave(): void; pause(on: boolean): void }
type Screen = 'menu' | 'settings' | 'pause' | 'game';
const LEVELS: [Level, string][] = [['easy', 'Лёгкий'], ['normal', 'Обычный'], ['hard', 'Сложный']];

/** Главное меню, настройки и пауза. Слова живут только здесь, на столе их нет. */
export class Menu {
  private root = document.createElement('div'); private gear = document.createElement('button'); private screen: Screen = 'menu';
  constructor(private act: Actions) {
    this.root.id = 'ui'; this.gear.id = 'gear'; this.gear.ariaLabel = 'Пауза и настройки'; this.gear.onclick = () => { play('choose'); this.act.pause(true); this.show('pause'); };
    document.body.append(this.root, this.gear);
    addEventListener('keydown', (e) => { if (e.code !== 'Escape') return; if (this.screen === 'game') this.gear.click(); else if (this.screen === 'pause') this.resume(); else if (this.screen === 'settings') this.show('menu'); });
  }
  /** Кнопка паузы стоит на столе: справа от солнечных часов. */
  place(x: number, y: number, size: number) { Object.assign(this.gear.style, { left: `${x}px`, top: `${y}px`, width: `${size}px`, height: `${size}px` }); }
  private resume() { this.show('game'); this.act.pause(false); }

  show(screen: Screen) {
    this.screen = screen; this.root.className = screen; this.root.replaceChildren(); this.gear.hidden = screen !== 'game';
    if (screen === 'menu') this.main(); else if (screen !== 'game') this.panel(screen);
  }
  private button(text: string, run: () => void, main = false) { const b = document.createElement('button'); b.className = main ? 'slab main' : 'slab'; b.textContent = text; b.onclick = () => { play('choose'); run(); }; return b; }

  private main() {
    const logo = Object.assign(new Image(), { src: 'art/logo.webp', alt: 'F!RST', className: 'logo' }), list = document.createElement('nav'), saved = !!Match.load(savedGame.get());
    if (saved) list.append(this.button('Продолжить', () => this.begin(true), true));
    list.append(this.button(saved ? 'Новая партия' : 'Играть', () => this.begin(false), !saved), this.button('Настройки', () => this.show('settings')));
    this.root.append(logo, list);
  }
  private begin(resume: boolean) { this.show('game'); this.act.start(resume); }

  private panel(screen: 'settings' | 'pause') {
    const box = document.createElement('section'), h = document.createElement('h1'); box.className = 'tablet'; h.textContent = screen === 'pause' ? 'Пауза' : 'Настройки';
    const level = document.createElement('div'); level.className = 'levels'; level.setAttribute('role', 'radiogroup'); level.ariaLabel = 'Соперник';
    for (const [id, name] of LEVELS) {
      const b = document.createElement('button'); b.textContent = name; b.setAttribute('role', 'radio'); b.ariaChecked = String(settings.level === id);
      b.onclick = () => { settings.level = id; saveSettings(); play('choose'); for (const o of level.children) o.ariaChecked = String(o === b); }; level.append(b);
    }
    box.append(h, this.row('Соперник', level), this.row('Звук', this.slider('sound')), this.row('Музыка', this.slider('music')));
    const foot = document.createElement('footer');
    if (screen === 'pause') foot.append(this.button('Вернуться', () => this.resume(), true), this.button('В меню', () => { this.act.leave(); this.show('menu'); }));
    else foot.append(this.button('Готово', () => this.show('menu'), true));
    box.append(foot); this.root.append(box);
  }
  private row(name: string, control: HTMLElement) { const d = document.createElement('div'), l = document.createElement('span'); d.className = 'row'; l.textContent = name; d.append(l, control); return d; }
  private slider(key: 'sound' | 'music') {
    const i = document.createElement('input'); i.type = 'range'; i.min = '0'; i.max = '1'; i.step = '0.05'; i.value = String(settings[key]); i.ariaLabel = key === 'sound' ? 'Громкость звука' : 'Громкость музыки';
    const paint = () => i.style.setProperty('--v', `${+i.value * 100}%`); paint();
    i.oninput = () => { settings[key] = +i.value; paint(); applyVolume(); saveSettings(); }; i.onchange = () => { if (key === 'sound') play('land', 0, 0.7); }; return i;
  }
}
