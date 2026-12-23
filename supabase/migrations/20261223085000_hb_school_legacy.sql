-- Include existing verified student profiles, never administrators, in classroom reports.
alter table public.hb_school_roster add column legacy boolean not null default false;
alter table public.hb_school_roster add constraint hb_school_single_role check(not (manager and legacy));
insert into public.hb_school_roster(user_id,legacy)
select u.id,true from public.sr_app_profiles p join auth.users u on u.id=p.user_id
where p.active and u.role='authenticated' and u.deleted_at is null and u.email_confirmed_at is not null
and u.email not like '%@hitzbira.app' and not exists
(select 1 from sustrai_private.sr_app_admins a where a.user_id=u.id)
on conflict (user_id) do nothing;
-- Explicitly restrict direct app clients even if a future grant changes.
create policy hb_school_roster_no_client on public.hb_school_roster as restrictive for all to anon,authenticated using(false) with check(false);
create policy hb_school_tests_no_client on public.hb_school_tests as restrictive for all to anon,authenticated using(false) with check(false);
notify pgrst,'reload schema';
