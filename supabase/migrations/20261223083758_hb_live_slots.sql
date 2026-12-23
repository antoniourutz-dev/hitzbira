-- Single counter per verified pupil. Store no audio, text or session tokens.
create table public.hb_live_slots (
 user_id uuid primary key references auth.users on delete cascade,
 used_on date not null,
 starts smallint not null check (starts between 1 and 6),
 last_at timestamptz not null default now()
);
alter table public.hb_live_slots enable row level security;
revoke all on table public.hb_live_slots from public, anon, authenticated;
grant select,insert,update on table public.hb_live_slots to service_role;
create policy hb_live_slots_no_client on public.hb_live_slots as restrictive for all to anon, authenticated using (false) with check(false);
create function public.hb_take_live_slot(p_user uuid) returns boolean
language plpgsql security invoker set search_path=''
as $$
declare today date := (now() at time zone 'Europe/Madrid')::date;
begin
 insert into public.hb_live_slots as t(user_id,used_on,starts)
 values (p_user,today,1)
 on conflict (user_id) do update
 set used_on=today, starts=case when t.used_on=today then t.starts+1 else 1 end,last_at=now()
 where (t.used_on<>today or t.starts<6) and t.last_at<now()-interval '10 seconds';
 return found;
end $$;
revoke all on function public.hb_take_live_slot(uuid) from public, anon, authenticated;
grant execute on function public.hb_take_live_slot(uuid) to service_role;
notify pgrst,'reload schema';
