import {classroom} from './classroom.js';
import {schoolAPI} from './school.js';
/* HitzBira student account gateway. No privileged key is sent to the browser. */
const BASE=Deno.env.get("SUPABASE_URL"), SERVICE=Deno.env.get("SUPABASE_SERVICE_ROLE_KEY"), ANON=Deno.env.get("SUPABASE_ANON_KEY"), ROLE="hitzbira_isolated", RELEASE="hb-1.2-e461f43";
const allowedOrigin=o=>o==="https://hitzbira.vercel.app";
const adminHeaders={apikey:SERVICE,Authorization:"Bearer "+SERVICE,"Content-Type":"application/json"};
function response(status,data,origin){return new Response(JSON.stringify(data),{status,headers:{"Content-Type":"application/json","Cache-Control":"no-store","Vary":"Origin",...(origin&&allowedOrigin(origin)?{"Access-Control-Allow-Origin":origin,"Access-Control-Allow-Headers":"authorization,apikey,content-type,x-client-info","Access-Control-Allow-Methods":"POST,OPTIONS"}:{})}})}
function params(x){return new URLSearchParams(x).toString()}
async function admin(path,method="GET",body,prefer){const r=await fetch(BASE+path,{method,headers:{...adminHeaders,...(prefer?{Prefer:prefer}:{})},...(body!==undefined?{body:JSON.stringify(body)}:{})});if(!r.ok)throw Error("backend_failure");if(r.status===204)return null;const t=await r.text();return t?JSON.parse(t):null}
function jwtClaims(token){try{const part=token.split(".")[1].replace(/-/g,"+").replace(/_/g,"/");return JSON.parse(atob(part.padEnd(Math.ceil(part.length/4)*4,"=")))}catch{return {}}}
async function userFor(req){
 const token=req.headers.get("authorization")||"";
 if(!/^Bearer [A-Za-z0-9_.-]{20,4096}$/.test(token))return null;
 // The Auth server validates the token; decoded claims alone never authorize access.
 const r=await fetch(BASE+"/auth/v1/user",{headers:{apikey:ANON,Authorization:token}});
 if(!r.ok)return null;
 const verified=await r.json(),claims=jwtClaims(token.slice(7));
 if(!verified.id||claims.sub!==verified.id||claims.role!==ROLE)return null;
 // Check current administrative status too: a ban must apply to existing tokens.
 const u=await admin("/auth/v1/admin/users/"+encodeURIComponent(verified.id));
 if(u.id!==verified.id||u.email!==verified.email||u.role!==ROLE||u.app_metadata?.hitzbira_pilot!==true||u.is_anonymous||!u.email_confirmed_at||u.deleted_at||(u.banned_until&&(!Number.isFinite(Date.parse(u.banned_until))||Date.parse(u.banned_until)>Date.now()))||!/^[a-z0-9][a-z0-9._-]{2,23}@hitzbira[.]app$/.test(u.email||""))return null;
 const path="/rest/v1/hb_registered_accounts?"+params({select:"user_id,username,email,enabled",user_id:"eq."+u.id,limit:"1"});
 let rows=await admin(path);
 if(!rows?.length){
  // Idempotent first-login enrollment. Never re-enable an existing disabled account.
  await admin("/rest/v1/hb_registered_accounts?on_conflict=user_id","POST",{user_id:u.id,username:u.email.split("@")[0],email:u.email,enabled:true},"resolution=ignore-duplicates,return=minimal");
  rows=await admin(path);
 }
 const account=rows?.[0];
 return account?.enabled===true&&account.email===u.email&&account.username===u.email.split("@")[0]?account:null;
}

const school=schoolAPI({admin,params,BASE,SERVICE,ANON});

// Keep account provisioning under the existing HitzBira administrator.
async function provision(b,req,origin){
 const token=req.headers.get("authorization")||"";
 const headers={apikey:ANON,Authorization:token,"Content-Type":"application/json"};
 const verified=await fetch(BASE+"/auth/v1/user",{headers});
 if(!verified.ok)return response(403,{error:"denied"},origin);
 const check=await fetch(BASE+"/rest/v1/rpc/sr_is_admin",{headers,method:"POST",body:"{}"});
 if(!check.ok||await check.json()!==true)return response(403,{error:"denied"},origin);
 if(typeof b.username!=="string"||!/^[a-z0-9][a-z0-9._-]{2,23}$/.test(b.username)||
    typeof b.password!=="string"||b.password.length<8||new TextEncoder().encode(b.password).length>72)
   return response(400,{error:"invalid"},origin);
 const created=await fetch(BASE+"/auth/v1/admin/users",{method:"POST",headers:adminHeaders,
   body:JSON.stringify({email:b.username+"@hitzbira.app",password:b.password,email_confirm:true,
     user_metadata:{display_name:b.username,role:"student"}})});
 if(!created.ok)return response(422,{error:"unavailable"},origin);
 const account=await created.json();
 if(account.id)await admin("/rest/v1/hb_registered_accounts?on_conflict=user_id","POST",{user_id:account.id,email:b.username+"@hitzbira.app",username:b.username},"resolution=ignore-duplicates,return=minimal");
 return response(200,{ok:true},origin);
}
async function student(b,req,origin){
 const u=await userFor(req);
 const reply=data=>response(200,data,origin);
 const deny=()=>response(403,{error:"Kontua ez dago gaituta."},origin);
 if(!u)return deny();
 const id=u.user_id, owner={user_id:"eq."+id};
 const profiles="/rest/v1/sr_app_profiles?";
 if(b.action==="profile"){
  await admin(profiles+"on_conflict=user_id","POST",{user_id:id,display_name:u.username},"resolution=ignore-duplicates,return=minimal");
 }
 const [p]=await admin(profiles+params({...owner,select:"active,display_name"}));
 if(!p?.active)return deny();
 const assignment=await school.role(id);
 const manager=assignment.manager===true;
 if(assignment.reset_at&&jwtClaims((req.headers.get("authorization")||"").slice(7)).iat<Math.floor(Date.parse(assignment.reset_at)/1000))return deny();
 if(typeof b.action==="string"&&b.action.startsWith("school")){
  const result=b.action==='schoolClassroom'
   ?await classroom({admin,params},b,{id,manager,internal:true,teaching:assignment.teaching_cohort})
   :await school.run(b,u,manager);
  return result.error==="denied"?deny():reply(result);
 }
 const profile=()=>({id,name:p.display_name,email:u.email,active:true,admin:manager,school:manager,teacher:false,schoolTeacher:!!assignment.teaching_cohort,
   level:assignment.level,cohort:assignment.cohort,assignedAt:assignment.assigned_at});
 const state="/rest/v1/sr_app_state?", results="/rest/v1/sr_app_reading_results?";
 if(b.action==="profile")return reply(profile());
 if(b.action==="name"&&typeof b.name==="string"&&b.name.trim().length>=2&&b.name.length<=120){
  p.display_name=b.name.trim();
  await admin(profiles+params(owner),"PATCH",{display_name:p.display_name});
  return reply(profile());
 }
 if(b.action==="load")return reply(await admin(state+params({...owner,select:"storage_key,value_text,updated_at",order:"updated_at.desc",limit:"2000"})));
 if(b.action==="results")return reply(await admin(results+params({...owner,select:"id,client_attempt_key,score,max_score,correct,total,created_at,elapsed_seconds,response_summary,sr_exams(slug,title)",order:"created_at.desc",limit:"500"})));
 const key=k=>typeof k==="string"&&k.startsWith("sustrai-")&&k.length<=180;
 if(b.action==="save"&&Array.isArray(b.rows)&&b.rows.length&&b.rows.every(r=>key(r?.storage_key)&&typeof r.value_text==="string"&&r.value_text.length<=250000)){
  const rows=b.rows.map(({storage_key,value_text})=>({user_id:id,storage_key,value_text,updated_at:new Date().toISOString()}));
  await admin(state+"on_conflict=user_id,storage_key","POST",rows,"resolution=merge-duplicates,return=minimal");
 }else if(b.action==="remove"&&Array.isArray(b.keys)&&b.keys.length&&b.keys.every(key)){
  for(const k of b.keys)await admin(state+params({...owner,storage_key:"eq."+k}),"DELETE");
 }else if(b.action==="erase"){
  await admin(state+params(owner),"DELETE");
  await admin(results+params(owner),"DELETE");
 }else return response(400,{error:"Eskaera baliogabea."},origin);
 return reply({ok:true});
}
// The pre-existing email accounts retain their own sign-in and recovery flow.
// This path requires a separately enrolled, active student UUID.
async function legacySchool(b,req,origin){
 const deny=()=>response(403,{error:"denied"},origin);
 const token=req.headers.get('authorization')||'';
 const r=await fetch(BASE+'/auth/v1/user',{headers:{apikey:ANON,Authorization:token}});
 if(!r.ok)return deny();
 const user=await r.json();
 if(user.role!=='authenticated'||!user.id||!user.email_confirmed_at||user.is_anonymous)return deny();
 if(b.action==='schoolClassroom'){
  const [p]=await admin('/rest/v1/sr_app_profiles?'+params({select:'active',user_id:'eq.'+user.id}));
  if(!p?.active)return deny();
  const role=await fetch(BASE+'/rest/v1/rpc/sr_is_teacher',{method:'POST',headers:{apikey:ANON,Authorization:token,'Content-Type':'application/json'},body:'{}'});
  if(!role.ok)return deny();
  const enrolled=await school.role(user.id);
  const result=await classroom({admin,params},b,{id:user.id,teacher:(await role.json())===true,teaching:enrolled.legacy?enrolled.teaching_cohort:null});
  return result.error==='denied'?deny():response(200,result,origin);
 }
 const assignment=await school.role(user.id);
 if(!assignment.legacy)return b.action==='schoolPlacement'?response(200,{},origin):deny();
 const [profile]=await admin('/rest/v1/sr_app_profiles?'+params({select:'active',user_id:'eq.'+user.id}));
 if(!profile?.active)return deny();
 if(b.action==='schoolPlacement')return response(200,{schoolStudent:true,schoolTeacher:!!assignment.teaching_cohort,level:assignment.level,cohort:assignment.cohort,assignedAt:assignment.assigned_at},origin);
 if(!['schoolCatalog','schoolOpen','schoolGrade','schoolLive'].includes(b.action))return deny();
 return response(200,await school.run(b,{user_id:user.id},false),origin);
}
Deno.serve(async req=>{
 const origin=req.headers.get("origin")||"";
 if(origin&&!allowedOrigin(origin))return response(403,{error:"Jatorria ez dago baimenduta."},"");
 if(req.method==="OPTIONS")return new Response(null,{status:204,headers:{"Access-Control-Allow-Origin":origin,"Access-Control-Allow-Headers":"authorization,apikey,content-type,x-client-info","Access-Control-Allow-Methods":"POST,OPTIONS","Cache-Control":"no-store","Vary":"Origin"}});
 if(req.method!=="POST")return response(405,{error:"POST beharrezkoa da."},origin);
 if(!BASE||!SERVICE||!ANON)return response(503,{error:"Zerbitzua ez dago prest."},origin);
 try{
  if(Number(req.headers.get("content-length")||0)>4000000)return response(413,{error:"Eskaera handiegia."},origin);
  // Bounded stream: no unbounded body allocation, including chunked requests.
  const reader=req.body?.getReader();if(!reader)return response(400,{error:"Eskaera hutsa."},origin);
  let parts=[],size=0;for(;;){const r=await reader.read();if(r.done)break;size+=r.value.byteLength;if(size>4000000){await reader.cancel();return response(413,{error:"Eskaera handiegia."},origin)}parts.push(r.value)}
  const buf=new Uint8Array(size);let pos=0;for(const part of parts){buf.set(part,pos);pos+=part.byteLength}const b=JSON.parse(new TextDecoder().decode(buf));
  if(!b||typeof b!=="object")return response(400,{error:"Eskaera baliogabea."},origin);
  if(b.legacy===true)return await legacySchool(b,req,origin);
  if(b.action==="provision")return await provision(b,req,origin);
  return await student(b,req,origin);
 }catch{return response(503,{error:"Ezin izan da eskaera burutu."},origin)}
});
