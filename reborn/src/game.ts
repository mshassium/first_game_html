import { decide } from './core/ai';
import { Match } from './core/match';
import { savedGame, settings } from './settings';
import { wait } from './view/clock';
import type { Table } from './view/table';

/** Партия за партией; onOver ждёт, пока игрок захочет ещё одну. auto — вместо игрока ходит ИИ: для съёмки и проверок. */
export async function run(table: Table, resume: boolean, auto: boolean, onOver: (won: boolean) => Promise<void>) {
  for (let saved = resume ? Match.load(savedGame.get()) : null; ; saved = null) {
    const match = saved ?? new Match(crypto.randomUUID());
    if (saved) await table.restore(saved.state);
    else { await table.deal(match.events); await table.show(match.events.filter((e) => e.kind !== 'DEAL' && e.kind !== 'START')); }
    while (!match.state.winner) {
      const s = match.state, me = match.acting === 'me';
      table.check(s); if (!auto) savedGame.set(match.save());
      const planned = me && !auto ? null : decide(settings.level, match.viewOf(match.acting));
      if (!me && !s.pending) await table.think(Number(planned!.slice(5)));
      if (!me && s.pending) await wait(350);
      const command = planned ?? (s.pending ? (`choose;${await table.askChoice(s.pending)}` as const) : (`play;${await table.askCard()}` as const));
      const events = match.apply(command);
      // сохраняем до показа: уход в меню посреди анимации хода не отменяет его
      if (!auto) { if (match.state.winner) savedGame.clear(); else savedGame.set(match.save()); }
      await table.show(events);
    }
    await onOver(match.state.winner === 'me');
    if (auto) await wait(600);
  }
}
