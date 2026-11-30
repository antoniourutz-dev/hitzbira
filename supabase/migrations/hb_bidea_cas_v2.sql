-- Atomic version guard; no new client permissions.
ALTER TABLE public.hb_learning_state ADD COLUMN IF NOT EXISTS bidea_revision bigint NOT NULL DEFAULT 0 CHECK (bidea_revision>=0);
CREATE OR REPLACE FUNCTION public.hb_apply_learning_event(p_user uuid, p_event uuid, p_stream text, p_patch jsonb, p_details jsonb, p_client_at timestamp with time zone)
 RETURNS jsonb
 LANGUAGE plpgsql
 SET search_path TO ''
AS $function$
declare bver bigint:=0; expected bigint; changed boolean:=false; duplicate_revision bigint; prior jsonb; result jsonb; r bigint; day date; inserted integer; today date:=(now() at time zone 'Europe/Madrid')::date;
begin
 if not exists(select 1 from public.hb_registered_accounts where user_id=p_user and enabled) then raise exception 'Account disabled'; end if;
 if p_stream not in ('hitzbira-unified-09','hitzbira-goal-v1','hitzbira-assessment-v1','hitzbira-journey-v1','sustrai-aditzak-v1','hitzbira-path-v1','activity') or p_event is null or p_patch is null or octet_length(p_patch::text)>350000 or octet_length(coalesce(p_details::text,''))>16000 then raise exception 'Invalid event'; end if;
 perform pg_advisory_xact_lock(hashtextextended(p_user::text,0));
 -- Idempotent per student and event ID, retained permanently until account deletion.
 if exists(select 1 from public.hb_learning_events where user_id=p_user and event_id=p_event) then
  select nullif(details->>'_hb_bidea_revision','')::bigint into duplicate_revision from public.hb_learning_events where user_id=p_user and event_id=p_event;
  return jsonb_build_object('ok',true,'duplicate',true,'bidea_revision',duplicate_revision,'bidea_changed',(select coalesce((details->>'_hb_bidea_changed')::boolean,false) from public.hb_learning_events where user_id=p_user and event_id=p_event));
 end if;
 -- The server receipt date is authoritative; only answered tasks count, not navigation, seed, or settings.
 if p_details->>'kind' in ('answer','verb_answer','assessment_answer','lab_answer') and length(coalesce(p_details->>'item','')) between 1 and 200 and p_patch->>'t'<>'seed' then day:=today; end if;
 if p_stream<>'activity' then
  select payload,bidea_revision into prior,bver from public.hb_learning_state where user_id=p_user and stream=p_stream;
  bver:=coalesce(bver,0);
  result:=sustrai_private.hb_merge_patch(prior,p_patch,0);
  changed:=p_stream='hitzbira-journey-v1' and (result->'bideaPilotV1') is distinct from (prior->'bideaPilotV1');
  if changed then
   if coalesce(p_details->>'bidea_base_revision','') !~ '^[0-9]{1,15}$' then return jsonb_build_object('ok',false,'error','bidea_conflict','bidea_revision',bver); end if;
   expected:=(p_details->>'bidea_base_revision')::bigint;
   if expected<>bver then return jsonb_build_object('ok',false,'error','bidea_conflict','bidea_revision',bver); end if;
   bver:=bver+1;
  end if;
  if octet_length(result::text)>2000000 then raise exception 'State limit exceeded'; end if;
  insert into public.hb_learning_state(user_id,stream,payload,revision,bidea_revision) values(p_user,p_stream,result,1,bver)
   on conflict(user_id,stream) do update set payload=excluded.payload,revision=hb_learning_state.revision+1,bidea_revision=excluded.bidea_revision,updated_at=now() returning revision into r;
 end if;
 insert into public.hb_learning_events(user_id,event_id,stream,patch,details,client_at,active_day) values(p_user,p_event,p_stream,p_patch,coalesce(p_details,'{}'::jsonb)||jsonb_build_object('_hb_bidea_revision',case when p_stream='hitzbira-journey-v1' then bver else null end,'_hb_bidea_changed',changed),p_client_at,day);
 return jsonb_build_object('ok',true,'revision',r,'bidea_revision',case when p_stream='hitzbira-journey-v1' then bver else null end,'bidea_changed',changed);
end $function$;
