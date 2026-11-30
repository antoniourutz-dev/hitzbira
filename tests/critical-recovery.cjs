const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const read=p=>fs.readFileSync(path.join(__dirname,'..',p),'utf8'),data=read('data.js');
let count=0;const check=(name,test)=>{test();count++;console.log('PASS '+name)};
const section=(source,a,b)=>source.slice(source.indexOf(a),source.indexOf(b,source.indexOf(a)));

const sessionSource=section(data,'function saveSession(','function clearSession(');
const sessionStore=new Map();let blocked=true;
const auth={session:null,ROLE:'hitzbira_isolated',SUFFIX:'@hitzbira.app',STORE:'session',Date,claims:()=>({role:'hitzbira_isolated',sub:'student-a',email:'student-a@hitzbira.app'}),sessionStorage:{setItem(k,v){if(blocked)throw Error('blocked');sessionStore.set(k,v)}}};
vm.runInNewContext(sessionSource+';this.save=saveSession',auth);
check('blocked session storage refuses a successful login without retaining a volatile session',()=>{assert.throws(()=>auth.save({access_token:'fixture',refresh_token:'fixture-r',expires_in:3600}),/biltegiratzea/);assert.equal(auth.session,null);assert.equal(sessionStore.size,0)});
blocked=false;
check('retry after enabling storage persists the session before exposing it',()=>{auth.save({access_token:'fixture',refresh_token:'fixture-r',expires_in:3600});assert.equal(JSON.parse(sessionStore.get('session')).uid,'student-a');assert.equal(auth.session.uid,'student-a')});
blocked=true;
check('failed refresh preserves the last durable session',()=>{const old=auth.session;assert.throws(()=>auth.save({access_token:'new-fixture',expires_in:3600}));assert.equal(auth.session,old);assert.equal(JSON.parse(sessionStore.get('session')).access_token,'fixture')});

const nodes=new Map(),storage=new Map();let rejectWrites=false;
function element(id){return {id,hidden:false,innerHTML:'',dataset:{},scrollTop:0,textContent:'',children:[],setAttribute(k,v){this[k]=v},focus(){},querySelector(selector){if(selector==='.hb-storage-notice')return this.children.find(x=>x.className==='hb-storage-notice')||null;if(selector==='.bd-ptop')return this.header||null;return null},appendChild(el){this.children.push(el)},contains(){return false}}}
const globalNotice=element('hb-storage-warning');globalNotice.hidden=true;nodes.set(globalNotice.id,globalNotice);
const doc={readyState:'complete',activeElement:null,body:{dataset:{},appendChild(el){nodes.set(el.id,el)}},getElementById:id=>nodes.get(id)||null,createElement:()=>element(''),addEventListener(){},querySelector:()=>null,querySelectorAll:()=>[],documentElement:{classList:{add(){},remove(){}}}};
const warnings={document:doc,syncConflict:null,conflictButtons(){}};vm.runInNewContext(section(data,'const storageIssues=','function paint(){')+';this.api={storageIssue,syncStorageWarning}',warnings);
const ls={getItem:k=>storage.get(k)??null,setItem(k,v){if(rejectWrites)throw Error('quota');storage.set(k,String(v))},removeItem:k=>storage.delete(k)};
const w={HBData:{keyFor:k=>k,isRemote:()=>false,...warnings.api,activity(){}},draw(){},addEventListener(){}};
const ctx={window:w,globalThis:w,document:doc,localStorage:ls,location:{search:''},URLSearchParams,console};
vm.runInNewContext(read('bidea/data.js'),ctx);vm.runInNewContext(read('bidea/bidea.js'),ctx);
rejectWrites=true;
check('guest write failure is visible and never creates a fictitious saved record',()=>{w.HBBidea.setLevel('a1a2',false);assert.equal(globalNotice.hidden,false);assert.match(globalNotice.textContent,/Ez itxi orria/);assert.equal(storage.has('hitzbira-bidea-v1'),false);assert.equal(w.HBBidea._state().level,'a1a2')});
check('storage warning moves into the active lesson header',()=>{const player=element('bd-player');player.header=element('header');nodes.set(player.id,player);warnings.api.syncStorageWarning();assert.equal(globalNotice.hidden,true);assert.match(player.header.children[0].textContent,/Ezin izan dugu/);assert.equal(player.header.children[0].role,'status')});
check('dismissing the player keeps the unsaved warning visible in the shell',()=>{nodes.get('bd-player').hidden=true;warnings.api.syncStorageWarning();assert.equal(globalNotice.hidden,false)});
check('a successful retry writes the retained full state and clears its warning',()=>{rejectWrites=false;w.HBBidea.toggleHelp();const saved=JSON.parse(storage.get('hitzbira-bidea-v1'));assert.equal(saved.level,'a1a2');assert.equal(globalNotice.hidden,true)});
check('recovering one storage key cannot clear an unrelated failure',()=>{warnings.api.storageIssue('draft-a');warnings.api.storageIssue('draft-b');warnings.api.storageIssue('draft-a',false);assert.equal(globalNotice.hidden,false);warnings.api.storageIssue('draft-b',false);assert.equal(globalNotice.hidden,true)});

let reloads=0,ready=0;const app=element('app'),retry=element('hb-startup-retry');
const startup={document:{body:{dataset:{}},getElementById:id=>id==='app'?app:id==='hb-startup-retry'?retry:null,createElement:()=>({}),head:{appendChild(script){script.onerror()}}},starting:false,authorized:false,paintAccount(){},paint(){},uiReady(){ready++},location:{reload(){reloads++}}};
vm.runInNewContext(section(data,'function loadScript(','let loginReturn=')+section(data,'function startupRecovery(){','function busy(')+';this.begin=start',startup);

(async()=>{
 await startup.begin();
 check('script load failure offers a reload action without clearing stored progress',()=>{assert.match(app.innerHTML,/hb-startup-retry/);assert.match(app.innerHTML,/Gordetako aurrerapena/);assert.equal(startup.starting,false);assert.equal(ready,1);assert.equal(reloads,0);retry.onclick();assert.equal(reloads,1);assert.equal(retry.disabled,true);assert.equal(JSON.parse(storage.get('hitzbira-bidea-v1')).level,'a1a2')});
 const gatewaySource=require('./helpers/gateway.cjs')('production');
 async function gateway(uid,body,expected){
  let handler;const user={id:uid,email:(uid.endsWith('1')?'student-a':'student-b')+'@hitzbira.app',role:'hitzbira_isolated',email_confirmed_at:'2026-01-01',app_metadata:{hitzbira_pilot:true}};
  const token='header.'+Buffer.from(JSON.stringify({sub:uid,role:user.role})).toString('base64url')+'.signature';let reads=0,pushes=0;
  const response=data=>new Response(JSON.stringify(data),{headers:{'Content-Type':'application/json'}});
  const mockFetch=async(url,opt={})=>{const u=new URL(url);
   if(u.pathname==='/auth/v1/user'||u.pathname==='/auth/v1/admin/users/'+uid)return response(user);
   if(u.pathname==='/rest/v1/hb_registered_accounts')return response([{user_id:uid,username:user.email.split('@')[0],email:user.email,enabled:true}]);
   if(u.pathname==='/rest/v1/hb_learning_state'){reads++;assert.equal(u.searchParams.get('user_id'),'eq.'+uid);return response([{stream:'hitzbira-journey-v1',payload:{owner:uid},revision:1}])}
   if(u.pathname==='/rest/v1/rpc/hb_learning_overview'){assert.equal(JSON.parse(opt.body).p_user,uid);return response({total:0})}
   if(u.pathname==='/rest/v1/rpc/hb_apply_learning_event'){pushes++;assert.equal(JSON.parse(opt.body).p_user,uid);return response({ok:true})}
   throw Error('Unexpected backend access');
  };
  vm.runInNewContext(gatewaySource,{Deno:{env:{get:k=>({SUPABASE_URL:'https://example.test',SUPABASE_SERVICE_ROLE_KEY:'fixture-secret',SUPABASE_ANON_KEY:'fixture-public'})[k]},serve:f=>handler=f},fetch:mockFetch,Response,URLSearchParams,TextDecoder,Uint8Array,atob,Date});
  const r=await handler(new Request('https://example.test',{method:'POST',headers:{Origin:'https://hitzbira.vercel.app',Authorization:'Bearer '+token},body:JSON.stringify(body)}));assert.equal(r.status,200);assert.equal(body.action==='learning_load'?reads:pushes,1);return r.json();
 }
 const a='11111111-1111-4111-8111-111111111111',b='22222222-2222-4222-8222-222222222222';
 for(const [own,other] of [[a,b],[b,a]]){
  const result=await gateway(own,{action:'learning_load',user_id:other,p_user:other});
  check('gateway load ignores caller-supplied owner for '+(own===a?'A':'B'),()=>assert.equal(result.state[0].payload.owner,own));
  await gateway(own,{action:'learning_push',user_id:other,p_user:other,event:{id:'33333333-3333-4333-8333-333333333333',user_id:other,stream:'hitzbira-journey-v1',patch:{t:'obj',v:{}},details:{}}});
  check('gateway write remains scoped to verified '+(own===a?'A':'B'),()=>assert.ok(true));
 }
 console.log(count+' critical recovery and isolation checks passed');
})().catch(e=>{console.error(e);process.exitCode=1});
