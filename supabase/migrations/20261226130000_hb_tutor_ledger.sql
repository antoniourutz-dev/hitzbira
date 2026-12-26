-- OpenAI only. One dollar = 1,000,000 microdollars. No learner prompts or feedback here.
create table public.hb_tutor_ledger (
 id uuid primary key default gen_random_uuid(),
 opened timestamptz not null default clock_timestamp(),
 actor uuid references auth.users on delete set null,
 phase text not null check(phase in ('plan','explain','review','retry')),
 demo boolean not null,
 reserved integer not null check(reserved between 1 and 50000),
 charged integer check(charged >= 0),
 sample jsonb check(sample is null or (demo and octet_length(sample::text)<=12000))
);
create index hb_tutor_by_actor on public.hb_tutor_ledger(actor,opened);
create index hb_tutor_by_month on public.hb_tutor_ledger(opened);
alter table public.hb_tutor_ledger enable row level security;
revoke all on table public.hb_tutor_ledger from public, anon, authenticated;
grant select,insert,update on table public.hb_tutor_ledger to service_role;

-- Serialize admission across all instances. A timeout keeps the full reservation.
create function public.hb_tutor_book(p_user uuid,p_phase text,p_max integer,p_demo boolean)
returns jsonb language plpgsql security invoker set search_path=''
as $$
declare at_time timestamptz; today timestamptz; month_start timestamptz; previous timestamptz;
 spent bigint; calls int; reviews int; cached jsonb; ticket uuid;
begin
 if p_max is null or p_max not between 1 and 50000 or p_phase is null
    or p_phase not in ('plan','explain','review','retry')
    or p_demo is null or p_demo<>(p_user is null) or (p_demo and p_phase not in ('review','explain'))
 then return '{"error":"input"}'; end if;
 perform pg_catalog.pg_advisory_xact_lock(128241,261226);
 at_time:=clock_timestamp();
 today:=date_trunc('day',at_time at time zone 'Europe/Madrid') at time zone 'Europe/Madrid';
 month_start:=date_trunc('month',at_time at time zone 'UTC') at time zone 'UTC';
 if p_demo then
  select sample into cached from public.hb_tutor_ledger
   where demo and phase=p_phase and sample is not null order by opened desc limit 1;
  if found then return jsonb_build_object('sample',cached); end if;
  if exists(select from public.hb_tutor_ledger where demo and phase=p_phase and opened>at_time-interval '24 hours')
   then return '{"error":"sample"}'; end if;
 else
  select count(*) filter(where opened>=today),count(*) filter(where opened>=today and phase='review'),max(opened)
    into calls,reviews,previous from public.hb_tutor_ledger where actor=p_user and opened>=today-interval '1 minute';
  if calls>=6 then return '{"error":"daily"}'; end if;
  if reviews>=2 and p_phase='review' then return '{"error":"reviews"}'; end if;
  if previous>at_time-interval '12 seconds' then return '{"error":"wait"}'; end if;
 end if;
 select coalesce(sum(coalesce(charged,reserved)),0) into spent from public.hb_tutor_ledger where opened>=month_start;
 -- Leave the final minute of the UTC month clear for in-flight requests.
 if spent+p_max>5000000 or at_time >= ((month_start at time zone 'UTC') + interval '1 month' - interval '1 minute') at time zone 'UTC'
    then return '{"error":"budget"}'; end if;
 insert into public.hb_tutor_ledger(opened,actor,phase,demo,reserved) values(at_time,p_user,p_phase,p_demo,p_max) returning id into ticket;
 return jsonb_build_object('id',ticket,'left',5-calls,'deep',2-reviews-(p_phase='review')::int);
end $$;

create function public.hb_tutor_settle(p_id uuid,p_charge integer,p_sample jsonb)
returns boolean language plpgsql security invoker set search_path=''
as $$
begin
 if p_charge is null or p_charge<0 then return false; end if;
 update public.hb_tutor_ledger set charged=p_charge,sample=case when demo then p_sample else null end
  where id=p_id and charged is null;
 return found;
end $$;
revoke all on function public.hb_tutor_book(uuid,text,integer,boolean),public.hb_tutor_settle(uuid,integer,jsonb) from public,anon,authenticated;
grant execute on function public.hb_tutor_book(uuid,text,integer,boolean),public.hb_tutor_settle(uuid,integer,jsonb) to service_role;

-- No text, names, per-student lists or externally supplied role claims.
create function public.hb_tutor_usage(p_user uuid)
returns jsonb language plpgsql stable security invoker set search_path=''
as $$
declare today timestamptz:=date_trunc('day',now() at time zone 'Europe/Madrid') at time zone 'Europe/Madrid';
 month_start timestamptz:=date_trunc('month',now() at time zone 'UTC') at time zone 'UTC'; stats jsonb;
begin
 select jsonb_build_object('left',6-count(*),'deep',2-count(*) filter(where phase='review'))
   into stats from public.hb_tutor_ledger where actor=p_user and opened>=today;
 if exists(select from public.hb_school_roster where user_id=p_user and manager) then
  select stats||jsonb_build_object('month',jsonb_build_object('charged',coalesce(sum(charged),0),
   'held',coalesce(sum(reserved) filter(where charged is null),0),'calls',count(*),'limit',5000000))
   into stats from public.hb_tutor_ledger where opened>=month_start;
 end if;
 return stats;
end $$;
revoke all on function public.hb_tutor_usage(uuid) from public,anon,authenticated;
grant execute on function public.hb_tutor_usage(uuid) to service_role;
notify pgrst,'reload schema';
