-- HitzBira's isolated students never need direct PostgREST table access.
create table public.hb_school_roster(
 user_id uuid primary key references auth.users on delete cascade,
 manager boolean not null default false,
 level text check (level in ('A1','A2','B1','B2','C1','C2')),
 cohort text not null default '' check (length(cohort)<=64),
 assigned_at timestamptz not null default now(),
 reset_at timestamptz
);
create table public.hb_school_tests(
 id uuid primary key default gen_random_uuid(),
 author uuid references auth.users on delete set null,
 kind text not null check (kind in ('audio','reading')),
 level text not null check (level in ('A1','A2','B1','B2','C1','C2')),
 title text not null check (length(title) between 2 and 120),
 source text not null check (length(source) between 1 and 20000),
 questions jsonb not null check (jsonb_array_length(questions) between 2 and 20),
 published boolean not null default false,
 revision uuid not null default gen_random_uuid(),
 updated_at timestamptz not null default now()
);
create index hb_school_tests_by_date on public.hb_school_tests(updated_at desc);
create index hb_school_tests_author on public.hb_school_tests(author);
alter table public.hb_school_roster enable row level security;
alter table public.hb_school_tests enable row level security;
revoke all on public.hb_school_roster,public.hb_school_tests from public,anon,authenticated;
grant select,insert,update on public.hb_school_roster,public.hb_school_tests to service_role;
-- Bind the school administrator once, to a confirmed Auth UUID. A recycled address cannot inherit privileges.
do $$
declare chosen uuid;
begin
 select id into strict chosen from auth.users where email='ardura@hitzbira.app'
  and role='hitzbira_isolated' and deleted_at is null and email_confirmed_at is not null
  and (banned_until is null or banned_until<now()) and raw_app_meta_data->>'hitzbira_pilot'='true';
 insert into public.hb_school_roster(user_id,manager) values(chosen,true);
end $$;
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
values ('hb-school-tracks','hb-school-tracks',false,26214400,array['audio/mpeg']);
notify pgrst,'reload schema';
