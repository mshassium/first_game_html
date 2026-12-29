import { call, listen, NetError } from './api';

/** Знаки не про ход: эмоция соперника, просьба о реванше, уход, новая партия. */
export interface Note { emote?: number; at?: number; rematch?: boolean; left?: boolean; next?: string }
export interface View { matchId: string; version: number; state: string; recent: { v: number; e: string }[]; note: Note; deadline: string; now?: string }
interface Current extends View { status: string; opponent: string | null }

export const TURN = 60;

/** Партия на сервере: всегда держит самый свежий вид и будит того, кто его ждёт. */
export class NetMatch {
  stopped = false; offline = false;
  private skew = 0; private live = false; private timer: number; private close: () => void; private polled = Date.now(); private claimed = 0; private busy = false; private seenEmote: number;
  private sleepers = new Set<() => void>();
  onEmote: (n: number) => void = () => {}; onNote: (n: Note) => void = () => {}; onOffline: (off: boolean) => void = () => {}; onNews: () => void = () => {};

  /** Партия, которая сейчас идёт; null — такой нет. */
  static async current(finished = false) { const { match } = await call<{ match: Current | null }>('matches/current'); return match && (finished || match.status === 'playing') ? new NetMatch(match) : null; }

  id: string; foe: string;
  private constructor(public view: Current) {
    this.id = view.matchId; this.foe = view.opponent ?? 'Соперник'; this.seenEmote = view.note?.at ?? 0; this.clock(view);
    this.close = listen((r) => { if (r.match_id === this.id) this.accept({ ...r, matchId: this.id } as unknown as View); }, (on) => { this.live = on; if (on) void this.refresh(); });
    this.timer = window.setInterval(() => this.tick(), 1000);
    document.addEventListener('visibilitychange', this.wake); addEventListener('offline', this.wake); addEventListener('online', this.wake);
  }
  private wake = () => { if (!document.hidden) void this.refresh(); };
  stop() { this.stopped = true; clearInterval(this.timer); this.close(); document.removeEventListener('visibilitychange', this.wake); removeEventListener('offline', this.wake); removeEventListener('online', this.wake); this.rouse(); }

  get over() { return this.view.state.split('\n')[7] !== ''; }
  /** Секунд до конца хода; часы игрока могут врать, поэтому сверяемся с сервером. */
  left() { return (Date.parse(this.view.deadline) - Date.now() - this.skew) / 1000; }
  private clock(v: View) { if (v.now) this.skew = Date.parse(v.now) - Date.now(); }

  private accept(v: View) {
    if (this.stopped) return;
    this.clock(v);
    const note = v.note ?? this.view.note, news = v.version > this.view.version;
    if (news) this.view = { ...this.view, ...v, note }; else Object.assign(this.view, { note, deadline: v.version === this.view.version && v.deadline ? v.deadline : this.view.deadline });
    if (note.at && note.at > this.seenEmote) { this.seenEmote = note.at; this.onEmote(note.emote!); }
    this.onNote(note);
    if (news) { this.onNews(); this.rouse(); }
  }
  private rouse() { const s = [...this.sleepers]; this.sleepers.clear(); for (const f of s) f(); }
  /** Дождаться вида новее показанного или конца связи с партией. */
  newer(shown: number) { return this.stopped || this.view.version > shown ? Promise.resolve() : new Promise<void>((r) => this.sleepers.add(r)); }

  private mark(off: boolean) { if (off !== this.offline && !this.stopped) { this.offline = off; this.onOffline(off); } }
  async refresh() {
    if (this.busy || this.stopped) return;
    this.busy = true; this.polled = Date.now();
    try { this.accept(await call<View>(`matches/${this.id}`)); this.mark(false); } catch (e) { if ((e as NetError).code === 'offline') this.mark(true); } finally { this.busy = false; }
  }
  private tick() {
    if (Date.now() - this.polled > (this.live && !this.offline ? 10_000 : 2_000)) void this.refresh();
    // время вышло: ждущий просит сервер засчитать, решает сервер по своим часам
    if (!this.over && this.left() < -1.5 && Date.now() - this.claimed > 3000) { this.claimed = Date.now(); this.post('claim-timeout').catch(() => 0); }
  }
  private async post(what: string, body: unknown = {}) { const v = await call<View>(`matches/${this.id}/${what}`, body); this.mark(false); if (v.version !== undefined) this.accept(v); return v; }

  /** Ход. Пропала связь — повторяем, пока ход не дойдёт или партия не уйдёт вперёд: дважды он не засчитается. */
  async command(kind: 'play' | 'choose', index: number, version: number) {
    while (!this.stopped && this.view.version === version) {
      try { await this.post('command', { version, kind, index }); return; } catch (e) {
        const { code } = e as NetError;
        if (code === 'offline' || code === 'server_error') { this.mark(code === 'offline'); await new Promise((r) => setTimeout(r, 1500)); await this.refresh(); } else { await this.refresh(); return; }
      }
    }
  }
  surrender() { return this.post('surrender'); }
  emote(n: number) { this.post('emote', { n }).catch(() => 0); }
  leave() { call(`matches/${this.id}/leave`, {}).catch(() => 0); }
  async rematch() { return (await call<{ matchId: string | null }>(`matches/${this.id}/rematch`, {})).matchId; }
}
