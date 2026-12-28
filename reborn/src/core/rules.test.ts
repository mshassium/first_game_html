import { createRequire } from 'node:module';
import { expect, test } from 'vitest';

const { MatchFacade } = createRequire(import.meta.url)('../../vendor/rules/first-game-rules.js').com.first.game.domain.js;

test('правила из прежней игры доигрывают партию до победителя', () => {
  for (let g = 0; g < 20; g++) {
    let state = MatchFacade.newMatch(`m${g}`).state, n = 0;
    while (!MatchFacade.isOver(state) && n < 2000) {
      const seat = MatchFacade.actingSeat(state);
      const r = ['choose;0', `play;${n % 3}`, 'play;0'].map((c) => MatchFacade.apply(state, seat, c, `m${g}-${n}`)).find((x) => x.ok);
      expect(r, `ход ${n}`).toBeTruthy(); state = r.state; n++;
    }
    expect(MatchFacade.winnerSeat(state)).toMatch(/A|B/);
  }
});
