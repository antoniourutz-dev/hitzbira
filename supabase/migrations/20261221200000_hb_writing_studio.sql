-- Only a returned version carries the teacher's final rubric.
alter table public.sr_tailerra
  add column rubric smallint[],
  add constraint sr_tailerra_final_rubric check (
    rubric is null or (status='itzulita' and array_ndims(rubric)=1 and
      array_lower(rubric,1)=1 and cardinality(rubric)=5 and
      array_position(rubric,null) is null and 1 <= all(rubric) and 4 >= all(rubric))
  );
grant update(rubric), select(rubric) on public.sr_tailerra to authenticated;

-- Never save an unfinished review in a row the student can read.
create table public.sr_tailerra_drafts (
  submission_id uuid primary key references public.sr_tailerra(id) on delete cascade,
  feedback jsonb not null check (jsonb_typeof(feedback)='object' and octet_length(feedback::text)<=105000)
);
alter table public.sr_tailerra_drafts enable row level security;
revoke all on public.sr_tailerra_drafts from public,anon,authenticated;
grant select,insert,update(feedback,submission_id) on public.sr_tailerra_drafts to authenticated;
-- The nested SELECT also enforces active membership, an unarchived group and teacher role.
create policy teacher_workbench on public.sr_tailerra_drafts for all to authenticated
using (exists(select 1 from public.sr_tailerra s where s.id=submission_id
   and s.teacher_id=(select auth.uid()) and s.status<>'itzulita'))
with check (exists(select 1 from public.sr_tailerra s where s.id=submission_id
   and s.teacher_id=(select auth.uid()) and s.status<>'itzulita'));

create function sustrai_private.hb_finish_review() returns trigger
language plpgsql security definer set search_path='' as $$
begin
  delete from public.sr_tailerra_drafts where submission_id=new.id;
  return new;
end $$;
revoke all on function sustrai_private.hb_finish_review() from public,anon,authenticated;
create trigger hb_clear_returned after update on public.sr_tailerra
for each row when (new.status='itzulita') execute function sustrai_private.hb_finish_review();

-- One current writing brief per class. No student text or roster here.
create table public.sr_tailerra_briefs (
 group_id uuid primary key references public.sr_groups(id) on delete cascade,
 task text not null check(task ~ '^hb[0-9]{2}$'),
 focus text not null default '' check(char_length(focus)<=320),
 due date
);
alter table public.sr_tailerra_briefs enable row level security;
revoke all on public.sr_tailerra_briefs from public,anon,authenticated;
grant select,insert,update,delete on public.sr_tailerra_briefs to authenticated;
create policy manage_briefs on public.sr_tailerra_briefs for all to authenticated
using (public.sr_owns_group(group_id) and exists(select from public.sr_groups g where g.id=group_id and not g.archived))
with check (public.sr_owns_group(group_id) and exists(select from public.sr_groups g where g.id=group_id and not g.archived));
create policy read_my_briefs on public.sr_tailerra_briefs for select to authenticated
using ((select public.sr_app_active()) and exists(select from jsonb_array_elements((select public.sr_my_groups())) g where g->>'id'=group_id::text));
