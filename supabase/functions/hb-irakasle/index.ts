import {task,coach} from './tutor.mjs';
const origin='https://hitzbira.vercel.app';
const base=Deno.env.get('SUPABASE_URL')!;
const anon=Deno.env.get('SUPABASE_ANON_KEY')!;
const service=Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
const apiKey=Deno.env.get('HB_OPENAI_API_KEY')?.trim()||Deno.env.get('OPENAI_API_KEY')?.trim();
// Read-only configuration check. No school text, token generation or credential values in responses.
let nextCheck=0,available=false;
async function configured(){
 if(!apiKey)return false;
 if(Date.now()>nextCheck){
  const r=await fetch('https://api.openai.com/v1/models',{headers:{Authorization:'Bearer '+apiKey},redirect:'error',signal:AbortSignal.timeout(6000)});
  // Restricted keys can lack list permission but be allowed to create Responses.
  available=r.ok||r.status===403;
  await r.body?.cancel();
  nextCheck=Date.now()+60000;
 }
 return available;
}
const headers={'Content-Type':'application/json','Cache-Control':'private, no-store','Vary':'Origin',
 'Access-Control-Allow-Origin':origin,'Access-Control-Allow-Headers':'authorization, apikey, content-type, x-client-info','Access-Control-Allow-Methods':'POST, OPTIONS'};
const reply=(body:unknown,status=200)=>new Response(JSON.stringify(body),{headers,status});
async function rpc(name:string,args:unknown){
 const r=await fetch(base+'/rest/v1/rpc/'+name,{method:'POST',headers:{apikey:service,Authorization:'Bearer '+service,'Content-Type':'application/json'},
 body:JSON.stringify(args),signal:AbortSignal.timeout(6000)});
 if(!r.ok)throw Error('meter');
 return r.json();
}
async function account(req:Request){
 const token=req.headers.get('authorization')||'';
 if(!/^Bearer [\w.-]{25,4096}$/.test(token))return null;
 const h={Authorization:token,apikey:anon,'Content-Type':'application/json'};
 const user=await fetch(base+'/auth/v1/user',{headers:h,signal:AbortSignal.timeout(6000)});
 if(!user.ok)return null;
 const u=await user.json();
 if(!u?.id||!u.email_confirmed_at||u.is_anonymous||!['authenticated','hitzbira_isolated'].includes(u.role))return null;
 // Reuse admission, active profile, school enrolment and password reset rules without consuming a voice slot.
 const check=await fetch(base+'/functions/v1/hb-student-session',{method:'POST',headers:h,
  body:JSON.stringify({action:'schoolCatalog',legacy:u.role==='authenticated'}),signal:AbortSignal.timeout(8500)});
 if(!check.ok||!Array.isArray((await check.json())?.list))return null;
 return u.id;
}
async function read(req:Request){
 const reader=req.body?.getReader();
 if(!reader)return null;
 const decoder=new TextDecoder('utf-8',{fatal:true});
 let s='',n=0;
 for(;;){
  const part=await reader.read();
  if(part.done)break;
  n+=part.value.byteLength;
  if(n>26000){await reader.cancel();return null}
  s+=decoder.decode(part.value,{stream:true});
 }
 return JSON.parse(s+decoder.decode());
}
Deno.serve(async(req:Request)=>{
 if(req.headers.get('origin')!==origin)return reply({error:'origin'},403);
 if(req.method==='OPTIONS')return new Response(null,{status:204,headers});
 if(req.method!=='POST')return reply({error:'method'},405);
 if(!req.headers.get('content-type')?.toLowerCase().startsWith('application/json'))return reply({error:'input'},400);
 try{
  const raw=await read(req).catch(()=>null);
  if(raw?.action==='status')return reply({ready:await configured()});
  if(!apiKey)return reply({error:'off'});
  if(raw?.action==='usage'){
   const id=await account(req);
   return id?reply(await rpc('hb_tutor_usage',{p_user:id})):reply({error:'school'});
  }
  const t=task(raw);
  if(!t||t.error)return reply({error:t?.error||'input'});
  const user=t.sample?null:await account(req);
  if(!t.sample&&!user)return reply({error:'school'});
  if(!await configured())return reply({error:'off'});
  const generate=(body:unknown)=>fetch('https://api.openai.com/v1/responses',{method:'POST',redirect:'error',
   headers:{Authorization:'Bearer '+apiKey,'Content-Type':'application/json'},
   body:JSON.stringify(body),signal:AbortSignal.timeout(31000)});
  return reply(await coach(t,user,{rpc,generate}));
 }catch{return reply({error:'unavailable'})}
});
