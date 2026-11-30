CREATE OR REPLACE FUNCTION public.hb_apply_learning_event(p_user uuid, p_event uuid, p_stream text, p_patch jsonb, p_details jsonb, p_client_at timestamp with time zone)
 RETURNS jsonb
 LANGUAGE plpgsql
 SET search_path TO ''
AS $function$
declare prior jsonb; result jsonb; r bigint; day date; inserted integer; today date:=(now() at time zone 'Europe/Madrid')::date;
begin
 if not exists(select 1 from public.hb_registered_accounts where user_id=p_user and enabled) then raise exception 'Account disabled'; end if;
 if p_stream not in ('hitzbira-unified-09','hitzbira-goal-v1','hitzbira-assessment-v1','hitzbira-journey-v1','sustrai-aditzak-v1','hitzbira-path-v1','activity') or p_event is null or p_patch is null or octet_length(p_patch::text)>350000 or octet_length(coalesce(p_details::text,''))>16000 then raise exception 'Invalid event'; end if;
 perform pg_advisory_xact_lock(hashtextextended(p_user::text,0));
 -- Idempotent per student and event ID, retained permanently until account deletion.
 if exists(select 1 from public.hb_learning_events where user_id=p_user and event_id=p_event) then return jsonb_build_object('ok',true,'duplicate',true); end if;
 -- The server receipt date is authoritative; only answered tasks count, not navigation, seed, or settings.
 if p_details->>'kind' in ('answer','verb_answer','assessment_answer','lab_answer') and length(coalesce(p_details->>'item','')) between 1 and 200 and p_patch->>'t'<>'seed' then day:=today; end if;
 if p_stream<>'activity' then
  select payload into prior from public.hb_learning_state where user_id=p_user and stream=p_stream;
  result:=sustrai_private.hb_merge_patch(prior,p_patch,0);
  if octet_length(result::text)>2000000 then raise exception 'State limit exceeded'; end if;
  insert into public.hb_learning_state(user_id,stream,payload,revision) values(p_user,p_stream,result,1)
   on conflict(user_id,stream) do update set payload=excluded.payload,revision=hb_learning_state.revision+1,updated_at=now() returning revision into r;
 end if;
 insert into public.hb_learning_events(user_id,event_id,stream,patch,details,client_at,active_day) values(p_user,p_event,p_stream,p_patch,p_details,p_client_at,day);
 return jsonb_build_object('ok',true,'revision',r);
end $function$;
-- Keep the additive column for forward compatibility. Do not drop student data.
