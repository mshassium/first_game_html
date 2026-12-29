import { call, myName, NetError, rename } from '../net/api';
import { NetMatch } from '../net/match';
import type { Menu } from './menu';

interface Room { id: string; name: string; host: string | null; hasPassword: boolean }
const WORDS: Record<string, string> = {
  offline: 'Нет связи с сервером. Проверь интернет.', server_error: 'Сервер сейчас не отвечает. Попробуй чуть позже.', room_not_found: 'Этот стол уже занят или закрыт.', room_full: 'За этим столом уже играют.',
  wrong_password: 'Пароль не подошёл.', too_many_tries: 'Слишком много попыток. Подожди десять минут.', own_room: 'Это твой собственный стол.',
};
export const words = (e: unknown) => WORDS[(e as NetError).code] ?? WORDS.server_error;
const el = <K extends keyof HTMLElementTagNameMap>(tag: K, className = '', text = '') => { const e = document.createElement(tag); e.className = className; e.textContent = text; return e; };

/** Экраны перед партией по сети: имя, столы, ожидание соперника. */
export class Lobby {
  private timer = 0; private turn = 0; private room: string | null = null;
  constructor(private menu: Menu, private play: (net: NetMatch) => void) {}

  /** Новый экран: всё, что ещё грузилось для прежнего, больше не важно. */
  private page(title: string, ...body: HTMLElement[]) { clearInterval(this.timer); const box = el('section', 'tablet'), foot = el('footer'); box.append(el('h1', '', title), ...body, foot); this.menu.custom(box); return { foot, turn: ++this.turn }; }
  private every(ms: number, run: () => void) { run(); this.timer = window.setInterval(run, ms); }
  /** Уйти с экранов сети совсем. */
  close() { clearInterval(this.timer); this.turn++; if (this.room) call(`rooms/${this.room}/leave`, {}).catch(() => 0); this.room = null; }
  private exit() { this.close(); this.menu.show('menu'); }

  async open() {
    if (!myName()) return this.name(() => void this.open());
    const { foot, turn } = this.page('Игра по сети', el('p', 'say', 'Соединяемся…')); foot.append(this.menu.button('Назад', () => this.exit()));
    try {
      await rename(myName());
      const net = await NetMatch.current();
      if (turn !== this.turn) return net?.stop();
      if (net) this.play(net); else this.tables();
    } catch (e) { if (turn === this.turn) this.trouble(words(e), () => void this.open()); }
  }

  private trouble(text: string, again: () => void) { this.page('Игра по сети', el('p', 'say', text)).foot.append(this.menu.button('Ещё раз', again, true), this.menu.button('В меню', () => this.exit())); }

  private field(label: string, value: string, max: number) {
    const l = el('label', 'row'), i = el('input', 'text'); i.type = 'text'; i.maxLength = max; i.value = value; i.autocomplete = 'off'; i.spellcheck = false; i.enterKeyHint = 'done'; l.append(el('span', '', label), i); return { l, i };
  }
  private name(done: () => void) {
    const { l, i } = this.field('Как тебя зовут? Имя увидит соперник', myName(), 16), hint = el('p', 'say small'), { foot } = this.page('Твоё имя', l, hint);
    const save = async () => { const name = i.value.trim(); if (name.length < 2) { hint.textContent = 'Нужно хотя бы две буквы.'; return; } i.blur(); hint.textContent = 'Запоминаю…'; try { await rename(name); done(); } catch (e) { hint.textContent = words(e); } };
    i.onkeydown = (e) => { if (e.key === 'Enter') void save(); };
    foot.append(this.menu.button('Готово', () => void save(), true), this.menu.button('Назад', () => (myName() ? done() : this.exit())));
  }

  private tables(notice = '') {
    const who = el('button', 'who', `${myName()} · изменить имя`), list = el('ul', 'tables'), say = el('p', 'say small', notice); who.onclick = () => this.name(() => this.tables());
    const { foot, turn } = this.page('Столы', who, list, say); let drawn = '';
    const draw = (rooms: Room[]) => {
      const key = JSON.stringify(rooms); if (key === drawn) return; drawn = key;
      list.replaceChildren(...rooms.map((r) => { const li = el('li'), b = el('button'); b.append(el('b', '', r.name), el('span', '', `${r.host ?? 'Игрок'}${r.hasPassword ? ' · нужен пароль' : ''}`)); b.onclick = () => (r.hasPassword ? this.locked(r) : void this.join(r)); li.append(b); return li; }));
      if (!rooms.length) list.append(el('li', 'none', 'Свободных столов пока нет. Открой свой или ищи случайного соперника.'));
    };
    this.every(3000, () => void call<{ rooms: Room[] }>('rooms').then(({ rooms }) => { if (turn === this.turn) { draw(rooms); if (say.dataset.off) { say.textContent = ''; delete say.dataset.off; } } }, (e) => { if (turn === this.turn) { say.textContent = words(e); say.dataset.off = '1'; } }));
    foot.append(this.menu.button('Случайный соперник', () => void this.quick(), true), this.menu.button('Открыть стол', () => this.create()), this.menu.button('В меню', () => this.exit()));
  }

  private async join(room: Room, password?: string) {
    const { turn } = this.page(room.name, el('p', 'say', 'Садимся за стол…'));
    try { await call('rooms/join', { roomId: room.id, password }); await this.begin(turn); } catch (e) { if (turn !== this.turn) return; if ((e as NetError).code === 'wrong_password') this.locked(room, words(e)); else this.tables(words(e)); }
  }
  private locked(room: Room, notice = '') {
    const { l, i } = this.field('Пароль стола', '', 32), { foot } = this.page(room.name, l, el('p', 'say small', notice)), go = () => { if (i.value) { i.blur(); void this.join(room, i.value); } };
    i.onkeydown = (e) => { if (e.key === 'Enter') go(); }; foot.append(this.menu.button('Сесть', go, true), this.menu.button('Назад', () => this.tables()));
  }
  private create() {
    const a = this.field('Название стола', `Стол: ${myName()}`, 24), b = this.field('Пароль, если нужен', '', 32), hint = el('p', 'say small'), { foot, turn } = this.page('Свой стол', a.l, b.l, hint);
    const go = async () => { try { const r = await call<{ id: string }>('rooms', { name: a.i.value.trim() || `Стол: ${myName()}`, password: b.i.value || null }); if (turn === this.turn) this.await(r.id, a.i.value.trim(), 'Стол открыт. Ждём, кто сядет напротив…'); else call(`rooms/${r.id}/leave`, {}).catch(() => 0); } catch (e) { hint.textContent = words(e); } };
    foot.append(this.menu.button('Открыть', () => void go(), true), this.menu.button('Назад', () => this.tables()));
  }
  private async quick() {
    const { turn } = this.page('Случайный соперник', el('p', 'say', 'Ищем соперника…'));
    try {
      const r = await call<{ roomId: string; matchId: string | null }>('rooms/quick', {});
      if (r.matchId) await this.begin(turn); else if (turn === this.turn) this.await(r.roomId, 'Случайный соперник', 'Ищем соперника. Экран не закрывай…');
    } catch (e) { if (turn === this.turn) this.tables(words(e)); }
  }
  /** Ждём гостя: каждый вопрос заодно говорит серверу, что мы ещё здесь. */
  private await(room: string, title: string, text: string) {
    this.room = room; const { foot, turn } = this.page(title, el('div', 'sun'), el('p', 'say', text));
    this.every(2000, () => void call<{ matchId: string | null; status: string }>(`rooms/${room}`).then((r) => { if (turn !== this.turn) return; if (r.matchId) { this.room = null; void this.begin(turn).catch(() => 0); } else if (r.status === 'closed') { this.room = null; this.tables('Стол закрылся. Попробуй ещё раз.'); } }, () => 0));
    foot.append(this.menu.button('Отмена', () => { call(`rooms/${room}/leave`, {}).catch(() => 0); this.room = null; this.tables(); }));
  }
  private async begin(turn: number) {
    const net = await NetMatch.current();
    if (turn !== this.turn) return net?.stop();
    if (!net) throw new NetError('server_error');
    this.close(); this.play(net);
  }
}
