-- Second part: remove people, share screens, hide who the owner is. Paste all of it in a new query and press Run. Change nothing.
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
  kind text not null check (kind in ('ask', 'no', 'want', 'offer', 'answer', 'end', 'bye')),
  data text not null default '' check (length(data) <= 30000),
  created_at timestamptz not null default now()
);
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
create policy "send signals" on public.signals for insert to authenticated with check (public.is_in() and sender = (select auth.uid()) and public.is_open(to_id) and (kind <> 'ask' or public.is_owner()));
create policy "delete signals" on public.signals for delete to authenticated using (to_id = (select auth.uid()));

create or replace function public.slow_signals() returns trigger language plpgsql security definer set search_path = '' as $$
begin
  delete from public.signals where created_at < now() - interval '10 minutes';
  if (select count(*) from public.signals where sender = new.sender and created_at > now() - interval '1 minute') >= 60 then raise exception 'slow down'; end if; return new;
end $$;
drop trigger if exists slow_signals on public.signals;
create trigger slow_signals before insert on public.signals for each row execute function public.slow_signals();
revoke execute on function public.remove_person(uuid), public.slow_signals() from public, anon, authenticated;
grant execute on function public.remove_person(uuid) to authenticated;
do $$ begin alter publication supabase_realtime add table public.signals; exception when duplicate_object then null; end $$;
notify pgrst, 'reload schema';

with n as (select replace(gen_random_uuid()::text, '-', '') as x), u as (update public.site set code = sha256(convert_to(left(n.x, 12), 'utf8')) from n where id = 1)
select left(x, 12) as "Your NEW owner code. Save it" from n;
