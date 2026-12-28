interface MatchResult { ok: boolean; error: string | null; state: string; events: string }
interface Facade {
  newMatch(seed: string): MatchResult;
  apply(state: string, seat: 'A' | 'B', command: string, seed: string): MatchResult;
  viewFor(state: string, seat: 'A' | 'B'): string | null;
}
declare const lib: { com: { first: { game: { domain: { js: { MatchFacade: Facade } } } } } };
export default lib;
