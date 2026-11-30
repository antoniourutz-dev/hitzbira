-- Run with the migration in a transaction and ROLLBACK. Fixtures never commit.

DO $test$
DECLARE u uuid:=gen_random_uuid(); v uuid:=gen_random_uuid(); e uuid:=gen_random_uuid(); e2 uuid:=gen_random_uuid(); n text:='qa'||substr(replace(gen_random_uuid()::text,'-',''),1,8); n2 text:='qa'||substr(replace(gen_random_uuid()::text,'-',''),1,8); a jsonb; p1 jsonb; p2 jsonb; got jsonb;
BEGIN
 INSERT INTO auth.users(id,email,aud,role) VALUES(u,n||'@hitzbira.app','authenticated','authenticated'),(v,n2||'@hitzbira.app','authenticated','authenticated');
 INSERT INTO public.hb_registered_accounts(user_id,username,email,enabled) VALUES(u,n,n||'@hitzbira.app',true),(v,n2,n2||'@hitzbira.app',true);
 p1:=jsonb_build_object('t','obj','v',jsonb_build_object('bideaPilotV1',jsonb_build_object('t','set','v','{"v":1,"state":{"marker":"device-a"}}')));
 p2:=jsonb_build_object('t','obj','v',jsonb_build_object('bideaPilotV1',jsonb_build_object('t','set','v','{"v":1,"state":{"marker":"device-b"}}')));
 a:=public.hb_apply_learning_event(u,e,'hitzbira-journey-v1',p1,'{"bidea_base_revision":0}',now());
 IF a->>'ok'<>'true' OR a->>'bidea_revision'<>'1' THEN RAISE EXCEPTION 'first device failed: %',a;END IF;
 a:=public.hb_apply_learning_event(u,e2,'hitzbira-journey-v1',p2,'{"bidea_base_revision":0}',now());
 IF a->>'error'<>'bidea_conflict' THEN RAISE EXCEPTION 'stale snapshot accepted';END IF;
 SELECT payload INTO got FROM public.hb_learning_state WHERE user_id=u AND stream='hitzbira-journey-v1';
 IF got->>'bideaPilotV1'<>'{"v":1,"state":{"marker":"device-a"}}' THEN RAISE EXCEPTION 'winner overwritten';END IF;
 IF EXISTS(SELECT 1 FROM public.hb_learning_events WHERE user_id=u AND event_id=e2) THEN RAISE EXCEPTION 'conflict recorded as success';END IF;
 a:=public.hb_apply_learning_event(u,gen_random_uuid(),'hitzbira-journey-v1',p2,'{}',now());
 IF a->>'error'<>'bidea_conflict' THEN RAISE EXCEPTION 'unguarded legacy snapshot accepted';END IF;
 a:=public.hb_apply_learning_event(u,e2,'hitzbira-journey-v1',p2,'{"bidea_base_revision":1}',now());
 IF a->>'bidea_revision'<>'2' THEN RAISE EXCEPTION 'explicit retry failed';END IF;
 a:=public.hb_apply_learning_event(u,e,'hitzbira-journey-v1',p1,'{"bidea_base_revision":0}',now());
 IF a->>'duplicate'<>'true' OR a->>'bidea_revision'<>'1' THEN RAISE EXCEPTION 'duplicate ACK changed lineage';END IF;
 a:=public.hb_apply_learning_event(v,gen_random_uuid(),'hitzbira-journey-v1',p1,'{"bidea_base_revision":0}',now());
 IF a->>'bidea_revision'<>'1' THEN RAISE EXCEPTION 'student isolation failed';END IF;
 a:=public.hb_apply_learning_event(u,gen_random_uuid(),'activity','{"t":"set","v":null}','{"kind":"answer","item":"qa"}',now());
 IF a->>'ok'<>'true' THEN RAISE EXCEPTION 'activity regressed';END IF;
 IF has_function_privilege('anon','public.hb_apply_learning_event(uuid,uuid,text,jsonb,jsonb,timestamptz)','EXECUTE') OR has_function_privilege('authenticated','public.hb_apply_learning_event(uuid,uuid,text,jsonb,jsonb,timestamptz)','EXECUTE') THEN RAISE EXCEPTION 'client permissions widened'; END IF;
END $test$;
