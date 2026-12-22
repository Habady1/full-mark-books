-- Second part: only one owner, remove people, share screens, voice messages, calls. Paste all of it in a new query and press Run. Change nothing.
-- Safe to run again. The result at the bottom is your NEW secret owner code. Save it, the old one stops working.
revoke select (owner) on public.people from authenticated;

create or replace function public.remove_person(p_id uuid) returns boolean language plpgsql security definer set search_path = '' as $$
begin
  if not public.is_owner() then return false; end if;
  delete from public.people where id = p_id and not owner; return found;       -- their messages go too
end $$;

-- who is sharing a screen. to_id empty = with everyone
create table if not exists public.screens (
  sender uuid primary key default auth.uid() references public.people on delete cascade,
  to_id uuid references public.people on delete cascade,
  seen_at timestamptz not null default now(), check (to_id is distinct from sender)
);
-- the short notes two browsers send each other to connect. The picture itself never passes here
create table if not exists public.signals (
  id bigint generated always as identity primary key,
  sender uuid not null default auth.uid() references public.people on delete cascade,
  to_id uuid not null references public.people on delete cascade,
  kind text not null,
  data text not null default '' check (length(data) <= 30000),
  created_at timestamptz not null default now()
);
alter table public.signals drop constraint if exists signals_kind_check;
alter table public.signals add constraint signals_kind_check check (kind in ('ask', 'no', 'want', 'offer', 'answer', 'end', 'bye', 'call', 'c-hi', 'c-offer', 'c-answer'));
create index if not exists signals_to on public.signals (to_id, id);
create index if not exists signals_sender on public.signals (sender, id);
alter table public.screens enable row level security;
alter table public.signals enable row level security;
revoke all on public.screens, public.signals from anon, authenticated;
grant select, delete on public.screens, public.signals to authenticated;
grant insert (to_id, seen_at), update (to_id, seen_at) on public.screens to authenticated;
grant insert (to_id, kind, data) on public.signals to authenticated;

drop policy if exists "see screens" on public.screens; drop policy if exists "start screen" on public.screens; drop policy if exists "keep screen" on public.screens; drop policy if exists "stop screen" on public.screens;
create policy "see screens" on public.screens for select to authenticated using (public.is_in() and (to_id is null or to_id = (select auth.uid()) or sender = (select auth.uid())));
create policy "start screen" on public.screens for insert to authenticated with check (public.is_in() and sender = (select auth.uid()) and (to_id is null or public.is_open(to_id)));
create policy "keep screen" on public.screens for update to authenticated using (public.is_in() and sender = (select auth.uid())) with check (public.is_in() and sender = (select auth.uid()) and (to_id is null or public.is_open(to_id)));
create policy "stop screen" on public.screens for delete to authenticated using (sender = (select auth.uid()));
drop policy if exists "read signals" on public.signals; drop policy if exists "send signals" on public.signals; drop policy if exists "delete signals" on public.signals;
create policy "read signals" on public.signals for select to authenticated using (public.is_in() and to_id = (select auth.uid()));
create policy "send signals" on public.signals for insert to authenticated with check (public.is_in() and sender = (select auth.uid()) and public.is_open(to_id) and kind <> 'call' and (kind <> 'ask' or public.is_owner()));
create policy "delete signals" on public.signals for delete to authenticated using (to_id = (select auth.uid()));

create or replace function public.slow_signals() returns trigger language plpgsql security definer set search_path = '' as $$
begin
  delete from public.signals where created_at < now() - interval '10 minutes';
  if (select count(*) from public.signals where sender = new.sender and created_at > now() - interval '1 minute') >= 150 then raise exception 'slow down'; end if; return new;
end $$;
drop trigger if exists slow_signals on public.signals;
create trigger slow_signals before insert on public.signals for each row execute function public.slow_signals();
revoke execute on function public.remove_person(uuid), public.slow_signals() from public, anon, authenticated;
grant execute on function public.remove_person(uuid) to authenticated;
do $$ begin alter publication supabase_realtime add table public.signals; exception when duplicate_object then null; end $$;
-- voice messages: the sound file sits next to the pictures, private, up to 2 MB
alter table public.messages add column if not exists audio text check (length(audio) <= 200);
alter table public.messages add column if not exists secs int check (secs between 1 and 600);
do $$ declare c text; begin                                                     -- a message may now be only a voice
  for c in select conname from pg_constraint where conrelid = 'public.messages'::regclass and contype = 'c' and pg_get_constraintdef(oid) like '%body <>%' loop execute format('alter table public.messages drop constraint %I', c); end loop;
end $$;
alter table public.messages add constraint messages_something check (body <> '' or image is not null or (audio is not null and secs is not null));
grant insert (audio, secs) on public.messages to authenticated;
drop policy if exists "send messages" on public.messages;
create policy "send messages" on public.messages for insert to authenticated with check (public.is_in() and sender = (select auth.uid()) and (to_id is null or public.is_open(to_id)) and (image is null or image like (select auth.uid())::text || '/%') and (audio is null or audio like (select auth.uid())::text || '/%'));
update storage.buckets set allowed_mime_types = array['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'audio/webm', 'audio/mp4', 'audio/ogg'] where id = 'chat';
do $$ begin create policy "open voices" on storage.objects for select to authenticated using (bucket_id = 'chat' and public.is_in() and exists (select 1 from public.messages m where m.audio = name)); exception when duplicate_object then null; end $$;

-- calls. Who is in which call. The sound goes straight between the browsers and never passes here. Only the functions below can touch these tables
create table if not exists public.calls (
  id uuid primary key default gen_random_uuid(),
  starter uuid not null references public.people on delete cascade,
  open boolean not null default false,                                          -- everyone may join
  used boolean not null default false,                                          -- somebody answered
  created_at timestamptz not null default now()
);
create table if not exists public.callers (
  call uuid not null references public.calls on delete cascade,
  person uuid not null references public.people on delete cascade,
  state text not null check (state in ('ring', 'in', 'out')),
  tab text not null default '' check (length(tab) <= 40),
  seen_at timestamptz not null default now(), primary key (call, person)
);
create index if not exists callers_person on public.callers (person);
alter table public.calls enable row level security;
alter table public.callers enable row level security;
revoke all on public.calls, public.callers from anon, authenticated;

create or replace function public.call_live(p_call uuid, p_not uuid) returns int language sql stable security definer set search_path = '' as     -- how many are in it now
$$ select count(*)::int from public.callers c join public.people p on p.id = c.person where c.call = p_call and c.person is distinct from p_not and c.state = 'in' and c.seen_at > now() - interval '40 seconds' and p.allowed and not p.locked $$;
create or replace function public.call_tell(p_call uuid) returns void language plpgsql security definer set search_path = '' as $$             -- a short note so the others look right away
begin
  insert into public.signals (sender, to_id, kind, data) select auth.uid(), person, 'call', p_call::text from public.callers where call = p_call and person <> auth.uid() and state <> 'out';
exception when others then null; end $$;

create or replace function public.call_leave(p_call uuid) returns void language plpgsql security definer set search_path = '' as $$
declare u uuid := auth.uid(); c public.calls;
begin
  update public.callers set state = 'out', seen_at = now() where call = p_call and person = u and state <> 'out'; if not found then return; end if;
  select * into c from public.calls where id = p_call; perform public.call_tell(p_call);
  if c.starter = u and not c.used and not c.open then
    update public.calls set used = true where id = p_call;
    begin insert into public.messages (sender, to_id, body) select u, person, 'Missed call' from public.callers where call = p_call and state = 'ring'; exception when others then null; end;
  end if;
  if public.call_live(p_call, null) = 0 then update public.callers set state = 'out' where call = p_call and state = 'ring'; end if;
end $$;
create or replace function public.call_join(p_call uuid, p_tab text) returns text language plpgsql security definer set search_path = '' as $$
declare u uuid := auth.uid(); c public.calls; mine text; o uuid;
begin
  perform pg_advisory_xact_lock(730131); if not public.is_in() then return 'gone'; end if;
  select * into c from public.calls where id = p_call; if not found then return 'gone'; end if;
  select state into mine from public.callers where call = p_call and person = u;
  if mine is null and not c.open then return 'gone'; end if;
  if public.call_live(p_call, u) = 0 and mine is distinct from 'in' then return 'gone'; end if;
  if public.call_live(p_call, u) >= 7 then return 'full'; end if;
  for o in select call from public.callers where person = u and call <> p_call and state = 'in' loop perform public.call_leave(o); end loop;   -- one call at a time
  insert into public.callers (call, person, state, tab) values (p_call, u, 'in', left(coalesce(p_tab, ''), 40)) on conflict (call, person) do update set state = 'in', tab = excluded.tab, seen_at = now();
  if public.call_live(p_call, u) > 0 then update public.calls set used = true where id = p_call; end if;
  perform public.call_tell(p_call); return 'ok';
end $$;
create or replace function public.call_start(p_to uuid, p_tab text) returns uuid language plpgsql security definer set search_path = '' as $$   -- p_to empty = a call for everyone
declare u uuid := auth.uid(); c uuid; o uuid;
begin
  perform pg_advisory_xact_lock(730131); if not public.is_in() then raise exception 'not in'; end if;
  if p_to is not null and (p_to = u or not public.is_open(p_to)) then raise exception 'nobody'; end if;
  delete from public.calls x where x.created_at < now() - interval '2 minutes' and not exists (select 1 from public.callers r where r.call = x.id and r.state = 'in' and r.seen_at > now() - interval '2 minutes');
  if p_to is null then select x.id into c from public.calls x where x.open and public.call_live(x.id, null) > 0 order by x.created_at limit 1;          -- it is already on: join it
  else select x.id into c from public.calls x join public.callers r on r.call = x.id and r.person = u and r.state = 'ring' where x.starter = p_to and not x.open and public.call_live(x.id, u) > 0 order by x.created_at desc limit 1; end if;   -- both called at the same moment
  if c is not null then if public.call_join(c, p_tab) = 'ok' then return c; end if; raise exception 'full'; end if;
  if (select count(*) from public.calls where starter = u and created_at > now() - interval '1 minute') >= 6 then raise exception 'slow down'; end if;
  for o in select call from public.callers where person = u and state = 'in' loop perform public.call_leave(o); end loop;
  insert into public.calls (starter, open) values (u, p_to is null) returning id into c;
  insert into public.callers (call, person, state, tab) values (c, u, 'in', left(coalesce(p_tab, ''), 40));
  if p_to is not null then insert into public.callers (call, person, state) values (c, p_to, 'ring'); perform public.call_tell(c);
  else begin insert into public.signals (sender, to_id, kind, data) select u, id, 'call', c::text from public.people where id <> u and allowed and not locked and seen_at > now() - interval '3 minutes' order by seen_at desc limit 40; exception when others then null; end; end if;
  return c;
end $$;
create or replace function public.call_add(p_call uuid, p_person uuid) returns boolean language plpgsql security definer set search_path = '' as $$
begin
  if not public.is_in() or not public.is_open(p_person) or not exists (select 1 from public.callers where call = p_call and person = auth.uid() and state = 'in') then return false; end if;
  insert into public.callers (call, person, state) values (p_call, p_person, 'ring') on conflict (call, person) do update set state = 'ring', seen_at = now() where callers.seen_at < now() - interval '10 seconds';
  if not found then return false; end if; perform public.call_tell(p_call); return true;
end $$;
create or replace function public.calls_now(p_call uuid, p_tab text) returns json language plpgsql security definer set search_path = '' as $$   -- the calls I can see, and "I am still here" for the one I am in
declare u uuid := auth.uid();
begin
  if not public.is_in() then return '[]'::json; end if;
  if p_call is not null then update public.callers set seen_at = now() where call = p_call and person = u and state = 'in' and tab = p_tab; end if;
  return coalesce((select json_agg(json_build_object('id', c.id, 'open', c.open, 'starter', c.starter, 'age', extract(epoch from now() - c.created_at)::int, 'mine', m.state, 'tab', m.tab, 'rings', coalesce(m.state = 'ring' and m.seen_at > now() - interval '45 seconds', false),
    'people', (select coalesce(json_agg(json_build_object('id', r.person, 'state', r.state) order by r.person), '[]'::json) from public.callers r join public.people p on p.id = r.person and p.allowed and not p.locked where r.call = c.id and ((r.state = 'in' and r.seen_at > now() - interval '40 seconds') or (r.state = 'ring' and r.seen_at > now() - interval '45 seconds')))) order by c.created_at)
    from public.calls c left join public.callers m on m.call = c.id and m.person = u where (c.open or m.person is not null) and public.call_live(c.id, null) > 0), '[]'::json);
end $$;
revoke execute on function public.call_live(uuid, uuid), public.call_tell(uuid), public.call_leave(uuid), public.call_join(uuid, text), public.call_start(uuid, text), public.call_add(uuid, uuid), public.calls_now(uuid, text) from public, anon, authenticated;
grant execute on function public.call_leave(uuid), public.call_join(uuid, text), public.call_start(uuid, text), public.call_add(uuid, uuid), public.calls_now(uuid, text) to authenticated;

-- only one owner. This clears every owner, then the account that enters the new code becomes the owner
update public.people set owner = false where owner;
create unique index if not exists one_owner on public.people (owner) where owner;
create or replace function public.claim_owner(p_code text) returns boolean language plpgsql security definer set search_path = '' as $$
begin
  if (select count(*) from public.tries where at > now() - interval '1 hour') >= 15 then return false; end if;
  if not exists (select 1 from public.site where id = 1 and code = sha256(convert_to(coalesce(p_code, ''), 'utf8'))) then insert into public.tries default values; return false; end if;
  if not exists (select 1 from public.people where id = auth.uid()) then return false; end if;
  update public.people set owner = false where owner and id <> auth.uid();       -- entering the code moves the owner here
  update public.people set owner = true, locked = false, allowed = true where id = auth.uid(); return true;
end $$;

create or replace function public.new_owner_code() returns text language plpgsql security definer set search_path = '' as $$
declare c text := left(replace(gen_random_uuid()::text, '-', ''), 12);
begin update public.site set code = sha256(convert_to(c, 'utf8')) where id = 1; return c; end $$;
revoke execute on function public.new_owner_code() from public, anon, authenticated;
notify pgrst, 'reload schema';

select public.new_owner_code() as "Everything is installed. Your NEW owner code, save it";
