import '@fontsource/forum/cyrillic-400.css';
import '@fontsource/forum/latin-400.css';
import './menu.css';
import type { Level } from '../core/ai';
import { Match } from '../core/match';
import { savedGame, saveSettings, settings } from '../settings';
import { applyVolume, play } from '../view/sound';

export interface Actions { start(resume: boolean): void; leave(): void; pause(on: boolean): void; online(): void; surrender(): void }
type Screen = 'menu' | 'settings' | 'pause' | 'rules' | 'over' | 'game' | 'net';
const LEVELS: [Level, string][] = [['easy', 'Лёгкий'], ['normal', 'Обычный'], ['hard', 'Сложный']];

/** Правила одной страницей: буква, её дух и что он делает. */
const RULES: [string, string, string][] = [['F', 'Дракон', 'Запрети сопернику букву. Сыграет её — карта пропадёт.'], ['I', 'Олень', 'Возьми ещё одну карту из колоды.'], ['R', 'Феникс', 'Верни в руку карту из своего сброса.'],
  ['S', 'Пантера', 'Уничтожь карту на столе соперника.'], ['T', 'Кобра', 'В свой ход соперник сбросит карту из руки.']];

/** Главное меню, правила, настройки и пауза. Слова живут только здесь, на столе их нет. */
export class Menu {
  private root = document.createElement('div'); private gear = document.createElement('button'); private screen: Screen = 'menu'; private back: Screen = 'menu'; private again = () => {}; private status = document.createElement('p');
  /** Идёт партия по сети: пауза время не останавливает, а выйти значит сдаться. */
  online = false;
  constructor(private act: Actions) {
    this.root.id = 'ui'; this.gear.id = 'gear'; this.gear.ariaLabel = 'Пауза и настройки'; this.gear.onclick = () => { play('choose'); this.act.pause(true); this.show('pause'); };
    document.body.append(this.root, this.gear);
    for (const n of ['panel', 'panel_wide', 'medal', 'slab']) new Image().src = `art/${n}.webp`; // рамка не должна догонять текст
    addEventListener('keydown', (e) => { if (e.code !== 'Escape' || e.target instanceof HTMLInputElement) return; if (this.screen === 'game') this.gear.click(); else if (this.screen === 'pause') this.resume(); else if (this.screen === 'settings') this.show('menu'); else if (this.screen === 'rules') this.show(this.back); });
  }
  /** Кнопка паузы стоит на столе: справа от солнечных часов. */
  place(x: number, y: number, size: number) { Object.assign(this.gear.style, { left: `${x}px`, top: `${y}px`, width: `${size}px`, height: `${size}px` }); }
  private resume() { this.show('game'); this.act.pause(false); }

  show(screen: Screen) {
    this.screen = screen; this.root.className = screen; this.root.replaceChildren(); this.gear.hidden = screen !== 'game';
    if (screen === 'menu') this.main(); else if (screen === 'rules') this.rules(); else if (screen === 'over') this.finish(); else if (screen === 'settings' || screen === 'pause') this.panel(screen);
  }
  /** Свой экран сетевой части. */
  custom(box: HTMLElement) { this.show('net'); this.root.append(box); }
  button(text: string, run: () => void, main = false) { const b = document.createElement('button'); b.className = main ? 'slab main' : 'slab'; b.textContent = text; b.onclick = () => { play('choose'); run(); }; return b; }

  private main() {
    const logo = Object.assign(new Image(), { src: 'art/logo.webp', alt: 'F!RST', className: 'logo' }), list = document.createElement('nav'), saved = !!Match.load(savedGame.get());
    if (saved) list.append(this.button('Продолжить', () => this.begin(true), true));
    list.append(this.button(saved ? 'Новая партия' : 'Играть', () => this.begin(false), !saved), this.button('Играть по сети', () => this.act.online()), this.button('Как играть', () => this.learn('menu')), this.button('Настройки', () => this.show('settings')));
    this.root.append(logo, list);
  }
  private learn(back: Screen) { this.back = back; this.show('rules'); }
  private rules() {
    const box = document.createElement('section'), h = document.createElement('h1'), goal = document.createElement('p'), turn = document.createElement('p'), list = document.createElement('ul'), end = document.createElement('p'), foot = document.createElement('footer');
    box.className = 'tablet'; h.textContent = 'Как играть'; goal.className = 'goal'; goal.textContent = 'Первым собери на столе F,\u00a0I,\u00a0R,\u00a0S,\u00a0T в любом порядке или пять одинаковых букв.';
    turn.textContent = 'Каждый ход клади одну карту. Она остаётся на столе и сразу действует:';
    for (const [l, name, text] of RULES) { const li = document.createElement('li'), b = document.createElement('b'), d = document.createElement('span'); b.textContent = name; d.append(b, text); li.append(Object.assign(new Image(), { src: `art/card_${l}.webp`, alt: l }), d); list.append(li); }
    end.textContent = 'В руке не больше семи карт. Кончилась колода — проигрыш.'; foot.append(this.button('Понятно', () => this.show(this.back), true)); box.append(h, goal, turn, list, end, foot); this.root.append(box);
  }
  /** Партия окончена: ещё одну или в меню. Стол с победным рядом остаётся виден. */
  over(again: () => void) { this.again = again; this.status.textContent = ''; this.show('over'); }
  /** Строка над кнопками после партии по сети. */
  say(text: string, wait = false) { this.status.textContent = text; const b = this.root.querySelector<HTMLButtonElement>('.main'); if (this.screen === 'over' && b) b.disabled = wait; }
  private finish() {
    const list = document.createElement('nav'); list.append(this.button('Ещё раз', () => { if (!this.online) this.show('game'); this.again(); }, true), this.button('В меню', () => { this.act.leave(); this.show('menu'); })); this.status.className = 'status'; this.root.append(this.status, list);
  }
  private begin(resume: boolean) { this.show('game'); this.act.start(resume); }

  private panel(screen: 'settings' | 'pause') {
    const box = document.createElement('section'), h = document.createElement('h1'); box.className = 'tablet'; h.textContent = screen === 'pause' ? 'Пауза' : 'Настройки';
    const level = document.createElement('div'); level.className = 'levels'; level.setAttribute('role', 'radiogroup'); level.ariaLabel = 'Соперник';
    for (const [id, name] of LEVELS) {
      const b = document.createElement('button'); b.textContent = name; b.setAttribute('role', 'radio'); b.ariaChecked = String(settings.level === id);
      b.onclick = () => { settings.level = id; saveSettings(); play('choose'); for (const o of level.children) o.ariaChecked = String(o === b); }; level.append(b);
    }
    box.append(h); if (!this.online) box.append(this.row('Соперник', level)); else box.append(this.surrender());
    box.append(this.row('Звук', this.slider('sound')), this.row('Музыка', this.slider('music')));
    const foot = document.createElement('footer');
    if (screen === 'pause') foot.append(this.button('Вернуться', () => this.resume(), true), this.button('Как играть', () => this.learn('pause')), ...(this.online ? [] : [this.button('В меню', () => { this.act.leave(); this.show('menu'); })]));
    else foot.append(this.button('Готово', () => this.show('menu'), true));
    box.append(foot); this.root.append(box);
  }
  /** Сдача — в два касания: случайно партию не отдать. */
  private surrender() {
    const b = document.createElement('button'), d = this.row('Партия идёт, время не стоит', b); let sure = false; b.className = 'plain'; b.textContent = 'Сдаться';
    b.onclick = () => { play('choose'); if (!sure) { sure = true; b.textContent = 'Точно сдаться?'; return; } this.resume(); this.act.surrender(); }; return d;
  }
  private row(name: string, control: HTMLElement) { const d = document.createElement('div'), l = document.createElement('span'); d.className = 'row'; l.textContent = name; d.append(l, control); return d; }
  private slider(key: 'sound' | 'music') {
    const i = document.createElement('input'); i.type = 'range'; i.min = '0'; i.max = '1'; i.step = '0.05'; i.value = String(settings[key]); i.ariaLabel = key === 'sound' ? 'Громкость звука' : 'Громкость музыки';
    const paint = () => i.style.setProperty('--v', `${+i.value * 100}%`); paint();
    i.oninput = () => { settings[key] = +i.value; paint(); applyVolume(); saveSettings(); }; i.onchange = () => { if (key === 'sound') play('land', 0, 0.7); }; return i;
  }
}
