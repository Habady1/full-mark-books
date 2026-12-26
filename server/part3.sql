-- Third part: groups. Paste all of it in a new query and press Run. Change nothing.
-- Safe to run again. It does not touch the people, the messages or the owner code.
begin;
create table if not exists public.groups (
  id uuid primary key default gen_random_uuid(),
  name text not null check (length(name) between 1 and 40),
  maker uuid references public.people on delete set null,
  created_at timestamptz not null default now()
);
create table if not exists public.members (
  grp uuid not null references public.groups on delete cascade,
  person uuid not null references public.people on delete cascade,
  added_at timestamptz not null default now(), primary key (grp, person)
);
create index if not exists members_person on public.members (person);
alter table public.groups enable row level security;             -- no rules: only the functions below can touch these tables
alter table public.members enable row level security;
revoke all on public.groups, public.members from anon, authenticated;

create or replace function public.in_group(p uuid) returns boolean language sql stable security definer set search_path = '' as
$$ select public.is_in() and exists (select 1 from public.members where grp = p and person = (select auth.uid())) $$;
create or replace function public.sees_group(p uuid) returns boolean language sql stable security definer set search_path = '' as      -- the members, and the owner of the site
$$ select public.in_group(p) or public.is_owner() $$;
create or replace function public.group_boss(p uuid) returns uuid language sql stable security definer set search_path = '' as     -- who made it. If they left, the one who is in it the longest
$$ select coalesce((select g.maker from public.groups g join public.members m on m.grp = g.id and m.person = g.maker where g.id = p), (select person from public.members where grp = p order by added_at, person limit 1)) $$;

-- a message is for everyone, for one person, or for one group. The members and the owner of the site can read a group. Only members can write in it
alter table public.messages add column if not exists group_id uuid references public.groups on delete cascade;
create index if not exists messages_group on public.messages (group_id, id desc) where group_id is not null;
alter table public.messages drop constraint if exists messages_one_place;
alter table public.messages add constraint messages_one_place check (group_id is null or to_id is null);
drop policy if exists "read messages" on public.messages; drop policy if exists "send messages" on public.messages; drop policy if exists "delete messages" on public.messages;
create policy "read messages" on public.messages for select to authenticated using (public.is_in() and case when group_id is null then to_id is null or to_id = (select auth.uid()) or sender = (select auth.uid()) else public.sees_group(group_id) end);
create policy "send messages" on public.messages for insert to authenticated with check (public.is_in() and sender = (select auth.uid()) and (to_id is null or public.is_open(to_id)) and (group_id is null or public.in_group(group_id)) and (image is null or image like (select auth.uid())::text || '/%') and (audio is null or audio like (select auth.uid())::text || '/%'));
create policy "delete messages" on public.messages for delete to authenticated using (public.is_in() and (sender = (select auth.uid()) or (to_id is null and public.is_owner())));
grant insert (group_id) on public.messages to authenticated;

create or replace function public.group_say(p_group uuid, p_text text) returns void language plpgsql security definer set search_path = '' as $$
begin insert into public.messages (sender, group_id, body) values (auth.uid(), p_group, left(p_text, 2000)); exception when others then null; end $$;
create or replace function public.my_groups() returns json language sql stable security definer set search_path = '' as
$$ select coalesce(json_agg(json_build_object('id', g.id, 'name', g.name, 'boss', public.group_boss(g.id), 'people', (select coalesce(json_agg(x.person order by x.added_at, x.person), '[]'::json) from public.members x join public.people p on p.id = x.person and p.allowed and not p.locked where x.grp = g.id)) order by g.created_at), '[]'::json)
   from public.groups g where public.sees_group(g.id) $$;
create or replace function public.group_add(p_group uuid, p_people uuid[]) returns int language plpgsql security definer set search_path = '' as $$   -- any member can add people. The owner of the site can too, also themselves
declare n text; k int;
begin
  if not public.sees_group(p_group) or not exists (select 1 from public.groups where id = p_group) then return 0; end if; perform pg_advisory_xact_lock(730132);
  with a as (insert into public.members (grp, person) select p_group, p.id from public.people p where p.id = any (p_people) and p.allowed and not p.locked and not exists (select 1 from public.members where grp = p_group and person = p.id)
    order by p.name limit greatest(0, 50 - (select count(*) from public.members where grp = p_group)) on conflict do nothing returning person)
  select count(*), string_agg(p.name, ', ' order by p.name) into k, n from a join public.people p on p.id = a.person;
  if k > 0 then perform public.group_say(p_group, 'Added ' || n); end if; return k;
end $$;
create or replace function public.group_make(p_name text, p_people uuid[]) returns uuid language plpgsql security definer set search_path = '' as $$
declare u uuid := auth.uid(); n text := trim(regexp_replace(coalesce(p_name, ''), '\s+', ' ', 'g')); g uuid;
begin
  if not public.is_in() then raise exception 'not in'; end if; if length(n) not between 1 and 40 then raise exception 'bad name'; end if;
  delete from public.groups x where not exists (select 1 from public.members where grp = x.id);
  if (select count(*) from public.groups where maker = u) >= 30 or (select count(*) from public.groups where maker = u and created_at > now() - interval '1 minute') >= 5 then raise exception 'slow down'; end if;
  insert into public.groups (name, maker) values (n, u) returning id into g; insert into public.members (grp, person, added_at) values (g, u, now() - interval '1 second');
  perform public.group_say(g, 'Made this group'); perform public.group_add(g, p_people); return g;
end $$;
create or replace function public.group_out(p_group uuid, p_person uuid) returns boolean language plpgsql security definer set search_path = '' as $$   -- leave, or the maker or the owner of the site takes someone out
declare u uuid := auth.uid();
begin
  if not public.sees_group(p_group) or (p_person <> u and public.group_boss(p_group) <> u and not public.is_owner()) or not exists (select 1 from public.members where grp = p_group and person = p_person) then return false; end if;
  perform public.group_say(p_group, case when p_person = u then 'Left the group' else 'Removed ' || (select name from public.people where id = p_person) end);
  delete from public.members where grp = p_group and person = p_person; delete from public.groups where id = p_group and not exists (select 1 from public.members where grp = p_group); return true;
end $$;
create or replace function public.group_end(p_group uuid) returns boolean language plpgsql security definer set search_path = '' as $$   -- the maker or the owner of the site deletes it, with its messages
begin if not public.sees_group(p_group) or (public.group_boss(p_group) <> auth.uid() and not public.is_owner()) then return false; end if; delete from public.groups where id = p_group; return found; end $$;

revoke execute on function public.in_group(uuid), public.sees_group(uuid), public.group_boss(uuid), public.group_say(uuid, text), public.my_groups(), public.group_add(uuid, uuid[]), public.group_make(text, uuid[]), public.group_out(uuid, uuid), public.group_end(uuid) from public, anon, authenticated;
grant execute on function public.in_group(uuid), public.sees_group(uuid), public.my_groups(), public.group_add(uuid, uuid[]), public.group_make(text, uuid[]), public.group_out(uuid, uuid), public.group_end(uuid) to authenticated;
notify pgrst, 'reload schema';
commit;

select 'Groups are ready. Refresh the site' as "Done";
