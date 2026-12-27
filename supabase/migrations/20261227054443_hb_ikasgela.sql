-- Only the student gateway may read these rows. Drafts remain in private account storage.
create table public.hb_classwork(
 id uuid primary key default gen_random_uuid(),
 teacher_id uuid not null references auth.users on delete cascade,
 student_id uuid not null references auth.users on delete cascade,
 group_id uuid references public.sr_groups on delete cascade,
 batch uuid not null,
 step smallint not null check(step between 1 and 12),
 plan text not null check(char_length(plan) between 2 and 120),
 level text not null check(level in ('A1','A2','B1','B2','C1','C2')),
 kind text not null check(kind in ('exercise','read','write','custom')),
 title text not null check(char_length(title) between 2 and 140),
 brief text not null check(char_length(brief) between 4 and 6000),
 goal text not null check(char_length(goal) between 2 and 600),
 lesson text not null default '' check(char_length(lesson)<=100),
 items jsonb not null default '[]' check(jsonb_array_length(items) between 0 and 5),
 due date not null,
 state text not null default 'open' check(state in ('open','sent','revise','done')),
 attempts jsonb not null default '[]' check(jsonb_array_length(attempts) between 0 and 30),
 version integer not null default 1,
 submitted_at timestamptz,
 created_at timestamptz not null default now(),
 check(teacher_id<>student_id),
 check((state='open')=(submitted_at is null)),
 check((state='open')=(jsonb_array_length(attempts)=0)),
 unique(teacher_id,batch,student_id,step)
);
create index hb_class_student on public.hb_classwork(student_id,due,id);
create index hb_class_teacher on public.hb_classwork(teacher_id,due,id);
create index hb_class_group on public.hb_classwork(group_id);
alter table public.hb_classwork enable row level security;
revoke all on public.hb_classwork from public,anon,authenticated;
grant select,insert,update on public.hb_classwork to service_role;
create policy hb_classwork_no_clients on public.hb_classwork as restrictive for all to anon,authenticated using(false) with check(false);
notify pgrst,'reload schema';
