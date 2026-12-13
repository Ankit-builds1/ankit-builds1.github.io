-- Apply to the dedicated portfolio project. Public clients have no table or RPC access.
begin;
create schema if not exists portfolio_private;
revoke all on schema portfolio_private from public, anon, authenticated;

create table portfolio_private.limits (
  bucket text primary key, deadline timestamptz not null, hits int not null
);
create table portfolio_private.incident (
  id int primary key check (id=1),
  changed_at timestamptz not null default now(),
  started_at timestamptz not null default now(),
  active text not null, revision bigint not null default 0
);
insert into portfolio_private.incident(id,active) values(1,'NVIDIA');
create table portfolio_private.visits (
  session_id uuid primary key,
  started_at timestamptz not null default now(),
  city text check (length(city)<=60),
  projects text[] not null default '{}',
  actions text[] not null default '{}'
);
alter table portfolio_private.limits enable row level security;
alter table portfolio_private.incident enable row level security;
alter table portfolio_private.visits enable row level security;

-- Global limits bound spend even if the forwarded address changes.
create function public.portfolio_allow(scope text, fingerprint text) returns boolean
language plpgsql security definer set search_path='' as $$
declare cap int; local_cap int; n int; k text;
begin
  if scope not in ('chat','visit','contact') or fingerprint !~ '^[0-9a-f]{64}$' then return false; end if;
  cap := case scope when 'chat' then 100 when 'contact' then 10 else 60 end;
  local_cap := case scope when 'chat' then 6 when 'contact' then 2 else 20 end;
  delete from portfolio_private.limits where deadline < now();
  foreach k in array array[scope||':'||fingerprint,scope] loop
    insert into portfolio_private.limits as l(bucket,deadline,hits)
      values(k, now()+case when k=scope then interval '24 hours' else interval '1 minute' end,1)
      on conflict (bucket) do update set hits=l.hits+1 returning hits into n;
    if n>(case when k=scope then cap else local_cap end) then return false; end if;
  end loop;
  return true;
end $$;

-- Serialize changes across cold starts and concurrent requests. Ignore stale results.
create function public.portfolio_transition(provider text, observed timestamptz) returns bigint
language plpgsql security definer set search_path='' as $$
declare old_state portfolio_private.incident%rowtype;
begin
  if provider not in ('NVIDIA','Groq','Gemini','local') then raise exception 'unknown provider'; end if;
  select * into old_state from portfolio_private.incident where id=1 for update;
  if observed<=old_state.started_at then return 0; end if;
  if old_state.active=provider then
    update portfolio_private.incident set started_at=observed where id=1;
    return 0;
  end if;
  update portfolio_private.incident set active=provider,changed_at=now(),started_at=observed,
    revision=revision+1 where id=1;
  return old_state.revision+1;
end $$;

create function public.portfolio_visit(session_key uuid, shared_city text, viewed text[], events text[])
returns boolean language plpgsql security definer set search_path='' as $$
declare added int;
begin
  insert into portfolio_private.visits(session_id,city,projects,actions)
    values(session_key,shared_city,viewed,events) on conflict do nothing;
  get diagnostics added = row_count;
  return added=1;
end $$;

revoke execute on function public.portfolio_allow(text,text),public.portfolio_transition(text,timestamptz),public.portfolio_visit(uuid,text,text[],text[]) from public,anon,authenticated;
grant execute on function public.portfolio_allow(text,text),public.portfolio_transition(text,timestamptz),public.portfolio_visit(uuid,text,text[],text[]) to service_role;
create extension if not exists pg_cron;
select cron.schedule('portfolio-cleanup','15 0 * * *',$job$
  delete from portfolio_private.visits where started_at < now()-interval '7 days';
  delete from portfolio_private.limits where deadline < now();
$job$);
commit;
