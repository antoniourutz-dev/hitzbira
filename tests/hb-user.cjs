const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const auth=fs.readFileSync('sustrai/auth.js','utf8');
const identity=vm.runInNewContext(auth.slice(auth.indexOf('const domain='),auth.indexOf('const internal='))+'identity');
for(const input of ['usuario',' Usuario ', 'USUARIO@HitzBira.App'])assert.equal(identity(input),'usuario@hitzbira.app');
assert.equal(identity('ANE-01._a'),'ane-01._a@hitzbira.app');
assert.equal(identity(' Ane@Example.org '),'ane@example.org');
for(const input of ['','ab','-ane','a b','a'.repeat(25),'a@@hitzbira.app','ana@','ana@hitzbira.app@hitzbira.app'])assert.equal(identity(input),null);
let handler,active=true,request;
const src=fs.readFileSync('supabase/functions/hb-student-session/index.ts','utf8');
vm.runInNewContext(src.slice(src.indexOf('async function student'),src.indexOf('Deno.serve'))+'set(student)',{
 school:{role:async()=>({})},set:fn=>handler=fn,response:(status,data)=>({status,data}),userFor:async()=>active?{user_id:'me',email:'ane@hitzbira.app',username:'ane'}:null,
 params:o=>new URLSearchParams(o).toString(),admin:async(...a)=>{request=a;return [{active:true,display_name:'Ane'}]}
});
(async()=>{
 const row={user_id:'other',storage_key:'sustrai-task',value_text:'saved'};
 assert.equal((await handler({action:'save',rows:[row]})).status,200);
 assert.equal(request[2][0].user_id,'me');
 await handler({action:'load',user_id:'other'});assert.match(request[0],/user_id=eq.me/);
 assert.equal((await handler({action:'save',rows:[{...row,storage_key:'wrong'}]})).status,400);
 active=false;assert.equal((await handler({action:'load'})).status,403);
 console.log('Username normalization, legacy email and scoped storage OK');
})().catch(e=>{console.error(e);process.exitCode=1});
let provision,allowed=false,created;
vm.runInNewContext(src.slice(src.indexOf('async function provision'),src.indexOf('async function student'))+'set(provision)',{
 set:f=>provision=f,ANON:'anon',BASE:'https://mock',adminHeaders:{},TextEncoder,response:status=>status,
 fetch:async(url,opts)=>{
  if(url.endsWith('/admin/users'))created=JSON.parse(opts.body);
  return {ok:true,json:async()=>allowed}
 }
});
(async()=>{
 const req={headers:{get:()=> 'session'}};
 const b={username:'ane',password:'Example Only',role:'admin',email:'other@example.org'};
 assert.equal(await provision(b,req),403);assert.equal(created,undefined);
 allowed=true;
 assert.equal(await provision({...b,username:'ane@example.com'},req),400);
 assert.equal(await provision({...b,password:'abc'},req),400);
 assert.equal(await provision(b,req),200);
 assert.equal(created.email,'ane@hitzbira.app');assert.equal(created.user_metadata.role,'student');
 console.log('Admin-only creation, domain and student role OK');
})().catch(e=>{console.error(e);process.exitCode=1});
