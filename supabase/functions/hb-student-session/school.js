// Service-side operations only. Never take the actor, role or owner from the request body.
const levels=['A1','A2','B1','B2','C1','C2'];
const uuid=s=>typeof s==='string'&&/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i.test(s);
const line=(s,max=240)=>typeof s==='string'?s.trim().slice(0,max):'';
const valid=(s,max)=>typeof s==='string'&&s.trim()&&s.length<=max;
const number=n=>Number.isSafeInteger(n)&&n>=0?n:0;
const file=s=>typeof s==='string'&&uuid(s.slice(0,-4))&&s.endsWith('.mp3');
const bucket='hb-school-tracks';
function assignment(b){
 if(!levels.includes(b.level)||typeof b.cohort!=='string'||b.cohort.length>64)return null;
 return {level:b.level,cohort:b.cohort.trim(),assigned_at:new Date().toISOString()};
}
export function normalizeTest(b){
 if(!['audio','reading'].includes(b.kind)||!levels.includes(b.level)||!valid(b.title,120)||b.title.trim().length<2||!valid(b.source,20000))return null;
 const source=b.source.trim();
 if(b.kind==='audio'&&!file(source)){
  try{const u=new URL(source);if(u.protocol!=='https:'||u.username||u.password||source.length>2048)return null}catch{return null}
 }
 if(!Array.isArray(b.questions)||b.questions.length<2||b.questions.length>20)return null;
 const questions=[];
 for(const q of b.questions){
  if(!valid(q?.prompt,500)||!valid(q.why,900)||!Number.isInteger(q.answer)||q.answer<0||q.answer>2||
     !Array.isArray(q.options)||q.options.length!==3||!q.options.every(t=>valid(t,400))||
     new Set(q.options.map(t=>t.trim().toLowerCase())).size!==3)return null;
  questions.push({prompt:q.prompt.trim(),options:q.options.map(t=>t.trim()),answer:q.answer,why:q.why.trim()});
 }
 return {kind:b.kind,level:b.level,title:b.title.trim(),source,questions,published:b.published===true};
}
export function report(rows){
 // Student text drafts and private notebook entries never leave this boundary.
 const data={},repairs=[];
 for(const row of rows){
  let x;try{x=JSON.parse(row.value_text)}catch{continue}
  if(!x||typeof x!=='object')continue;
  if(row.storage_key==='sustrai-batu-v1'){
   data.updated=row.updated_at;
   data.stats=Object.entries(x.stats||{}).slice(0,40).map(([skill,v])=>({skill:line(skill,40),right:number(v?.right),total:number(v?.total)}));
   data.history=(Array.isArray(x.history)?x.history:[]).slice(-30).reverse().map(v=>({title:line(v?.title,120),day:number(v?.d),right:number(v?.score?.correct),total:number(v?.score?.total)}));
   data.errors=Object.values(x.reviews||{}).filter(v=>v?.errors>0).sort((a,b)=>b.last-a.last).slice(0,60).map(v=>({
    prompt:line(v.card?.prompt||v.card?.name||v.card?.remote),answer:line(v.card?.answer),why:line(v.card?.why,450),errors:number(v.errors),stage:number(v.stage),day:number(v.last)
   }));
  }
  if(row.storage_key==='sustrai-ibilbidea-v1'){
   const skills=Object.entries(x.skills||{}).filter(([,v])=>v?.tries);
   data.units={started:skills.length,done:skills.filter(([,v])=>v.complete).length,
    weak:skills.filter(([,v])=>v.miss&&!v.stage).sort((a,b)=>b[1].miss-a[1].miss).slice(0,8).map(([id,v])=>({id:line(id,60),miss:number(v.miss),tries:number(v.tries)}))};
  }
  if(row.storage_key==='sustrai-probak-v1'&&Array.isArray(x))data.tests=x.slice(0,12).map(v=>({
   title:line(v?.title,120),day:number(v?.day),right:number(v?.right),total:number(v?.total),
   mistakes:(Array.isArray(v?.mistakes)?v.mistakes:[]).slice(0,20).map(m=>({prompt:line(m?.prompt),picked:line(m?.picked),answer:line(m?.answer),why:line(m?.why,450)}))
  }));
  if(row.storage_key.startsWith('sustrai-sendotu-v1-'))for(const [id,v] of Object.entries(x)){
   if(!v?.errors&&!v?.support)continue;
   repairs.push({id:line(id,120),errors:number(v.errors),support:number(v.support),completed:!!v.steps?.check,
    steps:Object.values(v.steps||{}).filter(Boolean).length,reason:line(v.cause||v.signal?.kind,50),day:number(v.day)});
  }
 }
 return {...data,repairs:repairs.sort((a,b)=>b.day-a.day).slice(0,50)};
}
export function schoolAPI({admin,params,BASE,SERVICE,ANON}){
 const roster='/rest/v1/hb_school_roster?',accounts='/rest/v1/hb_registered_accounts?',tests='/rest/v1/hb_school_tests?',profiles='/rest/v1/sr_app_profiles?';
 const get=(path,filters)=>admin(path+params(filters));
 const upsert=(path,body)=>admin(path+'on_conflict=user_id','POST',body,'resolution=merge-duplicates,return=minimal');
 const one=async(path,id)=>(await get(path,{user_id:'eq.'+id,limit:1}))[0];
 const role=async id=>await one(roster,id)||{};
 const storage=async(path,body)=>{
  const r=await fetch(BASE+'/storage/v1/'+path,{method:'POST',headers:{apikey:SERVICE,Authorization:'Bearer '+SERVICE,'Content-Type':'application/json'},body:JSON.stringify(body)});
  if(!r.ok)throw Error('storage');return await r.json();
 };
 async function track(name){
  if(!file(name))return name;
  const {signedURL}=await storage('object/sign/'+bucket+'/'+name,{expiresIn:7200});
  if(!signedURL)throw Error('storage');
  return BASE+'/storage/v1'+signedURL;
 }
 async function all(path,select){
  const out=[];
  for(let offset=0;;offset+=500){
   const rows=await get(path,{select,order:'user_id',limit:500,offset});
   out.push(...rows);if(rows.length<500)return out;
  }
 }
 async function enrolled(id){
  if(!uuid(id))return null;
  const account=await one(accounts,id);
  if(!account?.enabled||(await role(id)).manager)return null;
  const auth=await admin('/auth/v1/admin/users/'+id);
  if(auth.id!==id||auth.role!=='hitzbira_isolated'||auth.email!==account.email||!auth.email_confirmed_at||auth.deleted_at||auth.app_metadata?.hitzbira_pilot!==true)return null;
  return account;
 }
 async function run(b,u,manager){
  const ok={ok:true},bad={error:'invalid'},deny={error:'denied'};
  const a=b.action;
  if(a==='schoolLive'){
   const allowed=await admin('/rest/v1/rpc/hb_take_live_slot','POST',{p_user:u.user_id});
   return allowed===true?{allowed:true}:{limited:true};
  }
  if(a==='schoolCatalog'||(manager&&a==='schoolBank')){
   const list=await get(tests,{select:'id,title,level,kind,published,updated_at,revision',order:'updated_at.desc',...(a==='schoolCatalog'?{published:'eq.true'}:{})});
   return {list};
  }
  if(['schoolOpen','schoolGrade','schoolEdit'].includes(a)){
   const edit=a==='schoolEdit';
   if(!uuid(b.id)||edit&&!manager)return deny;
   const [t]=await get(tests,{id:'eq.'+b.id,...(edit?{}:{published:'eq.true'})});
   if(!t)return {error:'missing'};
   if(a==='schoolGrade'){
    if(t.revision!==b.revision)return {error:'changed'};
    if(!Array.isArray(b.answers)||b.answers.length!==t.questions.length||!b.answers.every(n=>[0,1,2].includes(n)))return bad;
    return {key:t.questions.map(({answer,why})=>({answer,why}))};
   }
   const url=t.kind==='audio'?await track(t.source):'';
   if(edit)return {...t,url};
   return {id:t.id,title:t.title,revision:t.revision,kind:t.kind,level:t.level,source:url||t.source,questions:t.questions.map(({prompt,options})=>({prompt,options}))};
  }
  if(!manager)return deny;
  if(a==='schoolList'){
   const [users,people,names]=await Promise.all([all(accounts,'user_id,username,enabled'),all(roster,'user_id,cohort,manager,level,assigned_at,reset_at,legacy,teaching_cohort'),all(profiles,'user_id,display_name,active')]);
   const byId=new Map(people.map(v=>[v.user_id,v])),nameMap=new Map(names.map(v=>[v.user_id,v]));
   for(const v of people)if(v.legacy&&nameMap.has(v.user_id))users.push({user_id:v.user_id,username:'posta-'+v.user_id.slice(0,6),enabled:true});
   return {list:users.filter(v=>!byId.get(v.user_id)?.manager).map(v=>({
    id:v.user_id,username:v.username,name:nameMap.get(v.user_id)?.display_name||v.username,
    active:v.enabled&&nameMap.get(v.user_id)?.active!==false,...byId.get(v.user_id)
   }))};
  }
  if(a==='schoolUpload'){
   const path=crypto.randomUUID()+'.mp3';
   const {url}=await storage('object/upload/sign/'+bucket+'/'+path,{});
   const token=new URL(url,BASE).searchParams.get('token');
   if(!token)throw Error('upload');
   return {path,token};
  }
  if(a==='schoolPublish'){
   if(!uuid(b.id)||!uuid(b.revision)||typeof b.published!=='boolean')return bad;
   const rows=await admin(tests+params({id:'eq.'+b.id,revision:'eq.'+b.revision}),'PATCH',{published:b.published,revision:crypto.randomUUID(),updated_at:new Date().toISOString()},'return=representation');
   return rows.length?ok:{error:'changed'};
  }
  if(a==='schoolSave'){
   const t=normalizeTest(b);
   if(!t)return bad;
   if(t.kind==='audio'&&file(t.source))await track(t.source);
   if(b.id&&(!uuid(b.id)||!uuid(b.revision)))return bad;
   const rows=await admin(tests+(b.id?params({id:'eq.'+b.id,revision:'eq.'+b.revision}):''),b.id?'PATCH':'POST',
     {...t,author:u.user_id,updated_at:new Date().toISOString(),revision:crypto.randomUUID()},'return=representation');
   return rows?.[0]?{id:rows[0].id}:{error:'changed'};
  }
  if(a==='schoolCreate'){
   const assigned=assignment(b);
   if(!assigned||(b.teacher===true&&!assigned.cohort)||typeof b.username!=='string'||!/^[a-z0-9][a-z0-9._-]{2,23}$/.test(b.username)||!passwordOK(b.password))return bad;
   const email=b.username+'@hitzbira.app';
   const created=await fetch(BASE+'/auth/v1/admin/users',{method:'POST',headers:{apikey:SERVICE,Authorization:'Bearer '+SERVICE,'Content-Type':'application/json'},
    body:JSON.stringify({email,password:b.password,email_confirm:true,user_metadata:{display_name:b.username,role:'student'}})});
   if(!created.ok)return {error:created.status===422?'unavailable':'create'};
   const {id}=await created.json();
   if(!uuid(id))return {error:'create'};
   try{
    await admin(accounts+'on_conflict=user_id','POST',{user_id:id,email,username:b.username},'resolution=ignore-duplicates,return=minimal');
    await upsert(roster,{user_id:id,...assigned,...(b.teacher===true?{teaching_cohort:assigned.cohort,cohort:''}:{})});
   }catch{return {error:'partial'}}
   return {id};
  }
  if(!uuid(b.id))return deny;
  const target=await role(b.id);
  if(target.manager||b.id===u.user_id)return deny;
  if(target.legacy){
   if(!(await one(profiles,b.id))?.active||!['schoolAssign','schoolRecovery','schoolReport','schoolTeacher'].includes(a))return deny;
   if(a==='schoolRecovery'){
    const auth=await admin('/auth/v1/admin/users/'+b.id);
    if(auth.id!==b.id||auth.role!=='authenticated'||!auth.email_confirmed_at||auth.deleted_at||!auth.email||auth.email.endsWith('@hitzbira.app'))return deny;
    const r=await fetch(BASE+'/auth/v1/recover?redirect_to='+encodeURIComponent('https://hitzbira.vercel.app/'),{
     method:'POST',headers:{apikey:ANON,'Content-Type':'application/json'},body:JSON.stringify({email:auth.email})});
    return r.ok?ok:{error:'recovery'};
   }
  }else if(!await enrolled(b.id))return deny;
  if(a==='schoolTeacher'){
   const group=b.teaching;
   if(group!==null&&(!valid(group,64)||group!==group.trim()))return bad;
   if((target.teaching_cohort??null)!==b.previous)return {error:'changed'};
   if(group!==null&&(await one(profiles,b.id))?.active===false)return deny;
   // Create a missing roster entry without overwriting existing roles.
   if(!target.user_id)await admin(roster+'on_conflict=user_id','POST',{user_id:b.id},'resolution=ignore-duplicates,return=minimal');
   const filters={user_id:'eq.'+b.id,manager:'eq.false',teaching_cohort:b.previous===null?'is.null':'eq.'+b.previous};
   const rows=await admin(roster+params(filters),'PATCH',{teaching_cohort:group},'return=representation');
   return rows?.[0]?ok:{error:'changed'};
  }
  if(a==='schoolAssign'){
   const fields=assignment(b);if(!fields)return bad;
   await upsert(roster,{user_id:b.id,...fields});return ok;
  }
  if(a==='schoolReset'){
   if(!passwordOK(b.password))return bad;
   const owner=await one(accounts,b.id);
   if(owner.username!==b.username||owner.user_id===u.user_id)return deny;
   await admin('/auth/v1/admin/users/'+b.id,'PUT',{password:b.password});
   await upsert(roster,{user_id:b.id,reset_at:new Date().toISOString()});
   return ok;
  }
  if(a==='schoolReport'){
   const rows=await get('/rest/v1/sr_app_state?',{user_id:'eq.'+b.id,select:'storage_key,value_text,updated_at',storage_key:'in.(sustrai-batu-v1,sustrai-ibilbidea-v1,sustrai-probak-v1,sustrai-sendotu-v1-A1,sustrai-sendotu-v1-A2,sustrai-sendotu-v1-B1,sustrai-sendotu-v1-B2,sustrai-sendotu-v1-C1,sustrai-sendotu-v1-C2)'});
   const readings=await get('/rest/v1/sr_app_reading_results?',{user_id:'eq.'+b.id,select:'correct,total,created_at',order:'created_at.desc',limit:12});
   return {...report(rows),readings};
  }
  return bad;
 }
 return {role,run};
}
function passwordOK(p){return typeof p==='string'&&p.trim().length>=8&&new TextEncoder().encode(p).length<=72}
