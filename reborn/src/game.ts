import { decide, Level } from './core/ai';
import { Match } from './core/match';
import { wait } from './view/clock';
import type { Table } from './view/table';

/** Партия за партией. auto — вместо игрока ходит ИИ: для съёмки и проверок. */
export async function run(table: Table, level: Level, auto: boolean, onOver: (won: boolean) => void) {
  for (;;) {
    const match = new Match(crypto.randomUUID());
    await table.deal(match.events);
    await table.show(match.events.filter((e) => e.kind !== 'DEAL' && e.kind !== 'START'));
    while (!match.state.winner) {
      const s = match.state, me = match.acting === 'me';
      table.check(s);
      const planned = me && !auto ? null : decide(level, match.viewOf(match.acting));
      if (!me && !s.pending) await table.think(Number(planned!.slice(5)));
      if (!me && s.pending) await wait(350);
      const command = planned ?? (s.pending ? (`choose;${await table.askChoice(s.pending)}` as const) : (`play;${await table.askCard()}` as const));
      await table.show(match.apply(command));
    }
    onOver(match.state.winner === 'me');
    if (auto) await wait(600); else await table.askTap();
  }
}
