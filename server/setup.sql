-- Chat, who is online, and the owner page for Full mark books.
-- Paste all of it in a new query in the Supabase SQL Editor and press Run. Change nothing.
-- The result at the bottom is your secret owner code. Save it, it is shown only once.
drop table if exists my_code;
create temp table my_code as select substr(x, 1, 4) || '-' || substr(x, 5, 4) || '-' || substr(x, 9, 4) as code from (select replace(gen_random_uuid()::text, '-', '') as x) r;

create table public.people (
  id uuid primary key references auth.users on delete cascade,
  name text not null check (length(name) between 1 and 24),
  device text not null default '' check (length(device) <= 30),
  owner boolean not null default false,
  locked boolean not null default false,
  allowed boolean not null default true,
  created_at timestamptz not null default now(),
  seen_at timestamptz not null default now()
);
create unique index people_name on public.people (lower(name));

create table public.messages (
  id bigint generated always as identity primary key,
  sender uuid not null default auth.uid() references public.people on delete cascade,
  to_id uuid references public.people on delete cascade,        -- empty = the room for everyone
  body text not null default '' check (length(body) <= 2000),
  image text check (length(image) <= 200),
  created_at timestamptz not null default now(),
  check (body <> '' or image is not null), check (to_id is distinct from sender)
);
create index messages_room on public.messages (to_id, id desc);
create index messages_sender on public.messages (sender, id desc);

create table public.site (id int primary key check (id = 1), code bytea not null, approve boolean not null default false);
insert into public.site select 1, sha256(convert_to(code, 'utf8')) from my_code;
create table public.tries (at timestamptz not null default now());

alter table public.people enable row level security;
alter table public.messages enable row level security;
alter table public.site enable row level security;               -- no rules: nobody can read it from the site
alter table public.tries enable row level security;
revoke all on public.people, public.messages, public.site, public.tries from anon, authenticated;
grant select (id, name, device, seen_at) on public.people to authenticated;      -- who the owner is stays secret
grant select, delete on public.messages to authenticated;
grant insert (to_id, body, image) on public.messages to authenticated;

create function public.is_in() returns boolean language sql stable security definer set search_path = '' as
$$ select exists (select 1 from public.people where id = (select auth.uid()) and allowed and not locked) $$;
create function public.is_owner() returns boolean language sql stable security definer set search_path = '' as
$$ select exists (select 1 from public.people where id = (select auth.uid()) and owner) $$;
create function public.is_open(p uuid) returns boolean language sql stable security definer set search_path = '' as
$$ select exists (select 1 from public.people where id = p and allowed and not locked) $$;

create policy "see people" on public.people for select to authenticated using (id = (select auth.uid()) or (public.is_in() and allowed and not locked));
create policy "read messages" on public.messages for select to authenticated using (public.is_in() and (to_id is null or to_id = (select auth.uid()) or sender = (select auth.uid())));
create policy "send messages" on public.messages for insert to authenticated with check (public.is_in() and sender = (select auth.uid()) and (to_id is null or public.is_open(to_id)) and (image is null or image like (select auth.uid())::text || '/%'));
create policy "delete messages" on public.messages for delete to authenticated using (public.is_in() and (sender = (select auth.uid()) or (to_id is null and public.is_owner())));

-- come in with a name, and stay online
create function public.enter(p_name text, p_device text) returns json language plpgsql security definer set search_path = '' as $$
declare u uuid := auth.uid(); n text := trim(regexp_replace(coalesce(p_name, ''), '\s+', ' ', 'g')); r public.people;
begin
  if u is null then raise exception 'no visitor'; end if;
  if length(n) not between 1 and 24 then raise exception 'bad name'; end if;
  if exists (select 1 from public.people where id = u and locked) then return json_build_object('locked', true); end if;
  begin
    insert into public.people (id, name, device, allowed) values (u, n, left(coalesce(p_device, ''), 30), not (select approve from public.site where id = 1))
    on conflict (id) do update set name = excluded.name, device = excluded.device, seen_at = now() returning * into r;
  exception when unique_violation then return json_build_object('taken', true); end;
  return json_build_object('id', r.id, 'name', r.name, 'owner', r.owner, 'locked', r.locked, 'allowed', r.allowed);
end $$;
create function public.beat() returns json language sql security definer set search_path = '' as
$$ update public.people set seen_at = now() where id = (select auth.uid()) returning json_build_object('id', id, 'name', name, 'owner', owner, 'locked', locked, 'allowed', allowed) $$;

-- owner only
create function public.claim_owner(p_code text) returns boolean language plpgsql security definer set search_path = '' as $$
begin
  if (select count(*) from public.tries where at > now() - interval '1 hour') >= 15 then return false; end if;
  if not exists (select 1 from public.site where id = 1 and code = sha256(convert_to(coalesce(p_code, ''), 'utf8'))) then insert into public.tries default values; return false; end if;
  update public.people set owner = true, locked = false, allowed = true where id = auth.uid(); return found;
end $$;
create function public.everyone() returns table (id uuid, name text, device text, owner boolean, locked boolean, allowed boolean, created_at timestamptz, seen_at timestamptz) language sql stable security definer set search_path = '' as
$$ select p.id, p.name, p.device, p.owner, p.locked, p.allowed, p.created_at, p.seen_at from public.people p where public.is_owner() order by p.seen_at desc $$;
create function public.set_person(p_id uuid, p_locked boolean, p_allowed boolean) returns boolean language plpgsql security definer set search_path = '' as $$
begin
  if not public.is_owner() then return false; end if;
  update public.people set locked = p_locked, allowed = p_allowed where id = p_id and not owner; return found;
end $$;
create function public.approve_new(p_on boolean) returns boolean language plpgsql security definer set search_path = '' as $$
begin
  if not public.is_owner() then return null; end if;
  if p_on is not null then update public.site set approve = p_on where id = 1; end if; return (select approve from public.site where id = 1);
end $$;

-- nobody can flood the chat
create function public.slow_down() returns trigger language plpgsql security definer set search_path = '' as $$
begin
  if (select count(*) from public.messages where sender = new.sender and created_at > now() - interval '30 seconds') >= 20 then raise exception 'slow down'; end if; return new;
end $$;
create trigger slow_down before insert on public.messages for each row execute function public.slow_down();

revoke execute on all functions in schema public from public, anon;
grant execute on function public.is_in(), public.is_owner(), public.is_open(uuid), public.enter(text, text), public.beat(), public.claim_owner(text), public.everyone(), public.set_person(uuid, boolean, boolean), public.approve_new(boolean) to authenticated;

-- pictures in the chat: private, up to 2 MB, only the people of that chat can open them
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types) values ('chat', 'chat', false, 2097152, array['image/jpeg', 'image/png', 'image/webp', 'image/gif']);
create policy "send pictures" on storage.objects for insert to authenticated with check (bucket_id = 'chat' and public.is_in() and (storage.foldername(name))[1] = (select auth.uid())::text);
create policy "open pictures" on storage.objects for select to authenticated using (bucket_id = 'chat' and public.is_in() and ((storage.foldername(name))[1] = (select auth.uid())::text or exists (select 1 from public.messages m where m.image = name)));

alter publication supabase_realtime add table public.messages;

select code as "Your owner code. Save it" from my_code;
