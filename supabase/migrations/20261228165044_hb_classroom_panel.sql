-- Shared teaching defaults only. No account data or student work lives here.
create table public.hb_classroom_panel (
 id smallint primary key check (id=1),
 landing text not null check (landing in ('todo','all')),
 steps text[] not null check (
   cardinality(steps) between 1 and 4 and
   steps <@ array['exercise','read','write','listen']::text[]
 ),
 expanded boolean not null,
 version integer not null check (version>0)
);
alter table public.hb_classroom_panel enable row level security;
revoke all on public.hb_classroom_panel from public, anon, authenticated, service_role;
grant select,update on public.hb_classroom_panel to service_role;
create policy hb_classroom_panel_no_clients on public.hb_classroom_panel
 as restrictive for all to anon,authenticated using(false) with check(false);
insert into public.hb_classroom_panel values (1,'todo',array['exercise','read','write'],false,1);
notify pgrst,'reload schema';
