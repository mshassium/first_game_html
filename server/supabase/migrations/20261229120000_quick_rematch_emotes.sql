-- Случайный соперник, реванш и эмоции для новой игры (reborn).
-- Всё только добавляется: прежний клиент (/v3) этих столбцов и функций не видит.

-- Партия «на поиске»: в общий список столов не попадает.
alter table public.rooms add column quick boolean not null default false;

-- Последние применения подряд: [{"v": версия, "e": события}] в системе места A.
-- По ним клиент доигрывает пропущенные ходы анимацией, а не рывком.
alter table public.matches
    add column recent     jsonb   not null default '[]',
    add column rematch_a  boolean not null default false,
    add column rematch_b  boolean not null default false,
    add column next_match uuid references public.matches (id) on delete set null;

-- recent — то же, но глазами игрока. note — знаки не про ход: эмоция соперника,
-- просьба о реванше, уход. Версия партии при этом не растёт.
alter table public.match_views
    add column recent jsonb not null default '[]',
    add column note   jsonb not null default '{}';

/**
 * Найти соперника: сесть к тому, кто уже ждёт, или встать в ожидание самому.
 *
 * Ждущий раз в пару секунд спрашивает свою комнату и этим подтверждает, что он
 * здесь (last_activity). Кто замолчал — к тому не сажаем.
 */
create or replace function public.quick_match(p_player uuid, p_name text, p_code text)
returns jsonb
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
    room public.rooms;
begin
    -- Двое, нажавшие одновременно, должны найти друг друга, а не разойтись по
    -- двум пустым комнатам: поиск идёт строго по одному.
    perform pg_advisory_xact_lock(hashtext('quick_match'));

    -- Второе нажатие того же игрока не должно посадить его в партию дважды.
    update public.rooms set status = 'closed'
     where host_id = p_player and status = 'lobby';

    select * into room
      from public.rooms
     where quick and status = 'lobby' and guest_id is null and host_id <> p_player
       and last_activity > now() - interval '12 seconds'
     order by created_at
     limit 1
       for update;

    if room.id is not null then
        update public.rooms set guest_id = p_player, last_activity = now()
         where id = room.id;
        return jsonb_build_object('joined', true, 'room_id', room.id);
    end if;

    update public.rooms set status = 'closed'
     where host_id = p_player and status <> 'closed';
    insert into public.rooms (code, name, host_id, quick)
    values (p_code, p_name, p_player, true)
    returning * into room;
    return jsonb_build_object('joined', false, 'room_id', room.id);
end;
$$;

/**
 * Просьба о реванше. Возвращает 'wait', пока согласен один, и 'start' ровно
 * одному из запросов, когда согласны оба: новую партию создаёт он.
 */
create or replace function public.ask_rematch(p_match uuid, p_seat char(1))
returns text
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
    m public.matches;
    already boolean;
begin
    select * into m from public.matches where id = p_match for update;
    if m.id is null or m.status <> 'finished' then return 'closed'; end if;

    already := m.rematch_a and m.rematch_b;
    if already then return 'wait'; end if;

    update public.matches
       set rematch_a = rematch_a or p_seat = 'A',
           rematch_b = rematch_b or p_seat = 'B'
     where id = p_match
    returning * into m;

    return case when m.rematch_a and m.rematch_b then 'start' else 'wait' end;
end;
$$;

/** Дописать знак в вид соперника, не трогая остальные. */
create or replace function public.leave_note(p_match uuid, p_player uuid, p_note jsonb)
returns void
language sql
security definer
set search_path = public, extensions
as $$
    update public.match_views set note = note || p_note
     where match_id = p_match and player_id = p_player;
$$;

revoke all on function public.quick_match(uuid, text, text) from public, anon, authenticated;
revoke all on function public.ask_rematch(uuid, char) from public, anon, authenticated;
revoke all on function public.leave_note(uuid, uuid, jsonb) from public, anon, authenticated;
grant execute on function public.quick_match(uuid, text, text) to service_role;
grant execute on function public.ask_rematch(uuid, char) to service_role;
grant execute on function public.leave_note(uuid, uuid, jsonb) to service_role;
