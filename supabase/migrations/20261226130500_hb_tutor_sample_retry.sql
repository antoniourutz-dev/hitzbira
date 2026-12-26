create or replace function public.hb_tutor_book(p_user uuid,p_phase text,p_max integer,p_demo boolean)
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
  -- Bounded retries after pre-generation rejection, e.g. after key rotation.
  if exists(select from public.hb_tutor_ledger where demo and phase=p_phase and opened>at_time-interval '24 hours'
            and (charged is distinct from 0 or opened>at_time-interval '1 minute'))
     or (select count(*) from public.hb_tutor_ledger where demo and phase=p_phase and opened>at_time-interval '24 hours')>=5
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
