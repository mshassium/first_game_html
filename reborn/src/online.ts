import { decide } from './core/ai';
import { decode, parseEvents } from './core/match';
import type { NetMatch } from './net/match';
import { settings } from './settings';
import { wait } from './view/clock';
import type { Table } from './view/table';

/** Партия по сети до конца. Правила считает сервер, стол показывает те же события, что и с ИИ. true — победа, null — ушли раньше. */
export async function runOnline(table: Table, net: NetMatch, bot: boolean): Promise<boolean | null> {
  let shown = -1;
  const sync = async () => {
    const v = net.view, fresh = v.recent.filter((r) => r.v > shown), whole = fresh.length === v.version - shown;
    if (shown < 0 && v.version === 0 && whole) { const events = parseEvents(fresh[0].e); await table.deal(events); await table.show(events.filter((e) => e.kind !== 'DEAL' && e.kind !== 'START')); }
    else if (shown < 0 || !whole) await table.restore(decode(v.state));
    else for (const r of fresh) await table.show(parseEvents(r.e));
    shown = v.version; table.check(decode(v.state));
  };
  net.onNews = () => table.withdraw();
  while (!net.stopped) {
    if (net.view.version > shown) { await sync(); continue; }
    const s = decode(net.view.state);
    if (s.winner) return s.winner === 'me';
    if ((s.pending?.side ?? s.turn) === 'me') {
      const kind = s.pending ? 'choose' : 'play', now = shown;
      let i: number;
      if (bot) { const forbidden = s.forbidOnMe !== null; await wait(300); i = +decide(settings.level, { view: { ...s, forbidOnMe: null }, forbidden }).split(';')[1]; }
      else i = await (s.pending ? table.askChoice(s.pending) : table.askCard());
      if (i < 0 || net.stopped) continue;
      if (!bot && (kind === 'play' || s.pending!.kind === 'TRAP_DISCARD')) table.hold(i);
      await net.command(kind, i, now);
      if (net.view.version === now) table.release();
    } else {
      // соперник думает: рубашки изредка вздрагивают, о картах это ничего не говорит
      await Promise.race([net.newer(shown), wait(2600 + Math.random() * 2600)]);
      if (net.view.version === shown && !net.stopped && !s.pending) await table.think(-1);
    }
  }
  return null;
}
