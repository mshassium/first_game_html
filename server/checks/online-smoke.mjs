/**
 * Случайный соперник, реванш и эмоции. Запуск — как у api-smoke.mjs, нужен
 * API_BASE: временный сервер (checks/local.mjs) или настоящий.
 */
import { api, reporter, signInAnonymously } from './lib.mjs';

const { check, finish } = reporter(), base = process.env.API_BASE;
const call = async (path, token, body) => (await fetch(`${base}/api${path}`, { method: body ? 'POST' : 'GET', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` }, body: body && JSON.stringify(body) })).json();
const people = await Promise.all(['Альфа', 'Бета', 'Гамма'].map(async (nickname) => { const p = await signInAnonymously(); await call('/profile', p.token, { nickname }); return p; }));
const [a, b, c] = people;

try {
  console.log('1. Случайный соперник');
  const both = await Promise.all([call('/rooms/quick', a.token, {}), call('/rooms/quick', b.token, {})]);
  const started = both.filter((r) => r.matchId);
  check(started.length === 1 && both[0].roomId === both[1].roomId, 'двое нажали разом и встретились');
  const id = started[0].matchId, waiting = both[0].matchId ? b : a, host = waiting, guest = waiting === a ? b : a;
  check((await call(`/rooms/${both[0].roomId}`, waiting.token)).matchId === id, 'ждавший узнаёт о партии');

  const alone = await call('/rooms/quick', c.token, {});
  check(!alone.matchId, 'третий ждёт');
  check(!(await call('/rooms', a.token)).rooms.some((r) => r.id === alone.roomId), 'поиск не виден в списке столов');
  const again = await call('/rooms/quick', c.token, {});
  check(!again.matchId, 'сам с собой игрок не встретится');
  await api(`/rest/v1/rooms?id=eq.${again.roomId}`, { method: 'PATCH', body: { last_activity: new Date(Date.now() - 60_000).toISOString() } });

  console.log('2. Пропущенные ходы');
  for (let i = 0; i < 3; i++) for (const p of [host, guest]) {
    const v = await call(`/matches/${id}`, p.token), l = v.state.split('\n'), who = l[6].split(';')[0] || l[3].split(';')[0];
    if (who === 'YOU') await call(`/matches/${id}/command`, p.token, { version: v.version, kind: l[6] ? 'choose' : 'play', index: 0 });
  }
  const view = await call(`/matches/${id}`, guest.token);
  check(view.recent.length > 2 && view.recent.every((r, i) => !i || r.v === view.recent[i - 1].v + 1) && view.recent.at(-1).v === view.version, `последние ходы идут подряд (${view.recent.map((r) => r.v)})`);
  check(view.recent.at(-1).e === view.events, 'последний совпадает с событиями вида');
  const foreign = view.recent.flatMap((r) => r.e.split('\n')).filter((e) => /^(DEAL|DRAW);AI/.test(e));
  check(foreign.length > 0 && foreign.every((e) => e.split(';')[2] === 'F'), 'чужие взятые карты скрыты');

  console.log('3. Эмоции');
  await call(`/matches/${id}/emote`, host.token, { n: 3 });
  const seen = await call(`/matches/${id}`, guest.token);
  check(seen.note.emote === 3 && seen.version === view.version, 'эмоция дошла, партию не сдвинула');
  check((await call(`/matches/${id}/emote`, host.token, { n: 77 })).error === 'bad_request', 'неизвестная эмоция отбита');
  check((await call(`/matches/${id}/emote`, c.token, { n: 1 })).error === 'not_your_match', 'посторонний не вмешается');

  console.log('4. Реванш');
  check((await call(`/matches/${id}/rematch`, host.token, {})).error === 'bad_request', 'посреди партии реванша нет');
  await call(`/matches/${id}/surrender`, host.token, {});
  const asks = await Promise.all([host, guest].map((p) => call(`/matches/${id}/rematch`, p.token, {})));
  const next = asks.filter((r) => r.matchId);
  check(next.length === 1, 'оба согласились разом — партия одна');
  const notes = await Promise.all([host, guest].map((p) => call(`/matches/${id}`, p.token)));
  check(notes.every((n) => n.note.next === next[0].matchId), 'оба знают, куда идти');
  const now = await Promise.all([host, guest].map((p) => call('/matches/current', p.token)));
  check(now.every((n) => n.match.matchId === next[0].matchId && n.match.version === 0), 'новая партия с начала');
  await call(`/matches/${next[0].matchId}/surrender`, guest.token, {});
  await call(`/matches/${next[0].matchId}/leave`, guest.token, {});
  check((await call(`/matches/${next[0].matchId}`, host.token)).note.left === true, 'уход соперника виден');

  console.log('5. Пустые столы');
  const room = await call('/rooms', c.token, { name: 'забытый стол' }), listed = async () => (await call('/rooms', a.token)).rooms.some((r) => r.id === room.id);
  check(await listed(), 'открытый стол виден');
  await api(`/rest/v1/rooms?id=eq.${room.id}`, { method: 'PATCH', body: { last_activity: new Date(Date.now() - 120_000).toISOString() } });
  check(!(await listed()), 'брошенный стол из списка пропал');
  await call(`/rooms/${room.id}`, c.token);
  check(await listed(), 'хозяин вернулся — стол снова виден');
} finally {
  const ids = people.map((p) => p.id).join(',');
  await api(`/rest/v1/rooms?host_id=in.(${ids})`, { method: 'DELETE' }); await api(`/rest/v1/profiles?id=in.(${ids})`, { method: 'DELETE' });
}
finish('проверка сетевых возможностей');
