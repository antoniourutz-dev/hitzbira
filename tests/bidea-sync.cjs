const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const src=fs.readFileSync(path.join(__dirname,'../data.js'),'utf8');
const part=(a,b)=>src.slice(src.indexOf(a),src.indexOf(b,src.indexOf(a)));
const snap=marker=>({t:'obj',v:{bideaPilotV1:{t:'set',v:JSON.stringify({v:1,state:{marker}})}}});
let checks=0;function check(name,fn){fn();checks++;console.log('PASS '+name)}
function server(){return {revision:0,state:null,events:new Map(),dropAck:false,async call(body){if(body.action==='learning_load')return {state:this.state?[{stream:'hitzbira-journey-v1',payload:{bideaPilotV1:JSON.stringify({v:1,state:this.state})},bidea_revision:this.revision}]:[],streak:{total:0}};const e=body.event;if(this.events.has(e.id))return {...this.events.get(e.id),ok:true,duplicate:true};if(e.patch.v?.bideaPilotV1){if(e.details.bidea_base_revision!==this.revision){const error=Error('conflict');error.status=409;error.code='bidea_conflict';throw error}this.state=JSON.parse(e.patch.v.bideaPilotV1.v).state;this.revision++;const ack={ok:true,bidea_revision:this.revision,bidea_changed:true};this.events.set(e.id,ack);if(this.dropAck){this.dropAck=false;throw Error('lost ACK')}return ack}const ack={ok:true,bidea_revision:this.revision,bidea_changed:false};this.events.set(e.id,ack);return ack}}}
function device(name,backend){let seq=0;const values=new Map(),nodes=new Map();let backupBlocked=false;const ctx={console,window:{},authorized:true,session:{uid:'student'},localStorage:{getItem:k=>values.get(k)??null,setItem(k,v){if(backupBlocked&&k.startsWith('hb-bidea-recovery::'))throw Error('quota');values.set(k,String(v))},removeItem:k=>values.delete(k),get length(){return values.size},key:i=>[...values.keys()][i]},Date,crypto:{randomUUID:()=>name+'-'+(++seq)},sequence:0,storageError:'',syncError:'',retryAt:0,flushing:null,streak:null,paint(){},syncStorageWarning(){},currentToken:async()=>'',gateway:(body)=>backend.call(body),obj:v=>v&&typeof v==='object'&&!Array.isArray(v),readLocal:k=>{try{return JSON.parse(values.get(k))}catch{return undefined}},keyFor:k=>k+'::hb::student',loadBidea:()=>null,location:{reload(){ctx.reloaded=true}},document:{getElementById:()=>null,createElement:()=>({setAttribute(){}})},copy:v=>JSON.parse(JSON.stringify(v))};
 const code=part('let bideaBaseRevision=','const storageIssues=')+part('function outPrefix(){','const LOCAL_STREAK_KEY=')+part('function persistEvent(','function save(k,')+part('async function pull(){','async function hydrate(){')+';this.api={pull,flush,persistEvent,pending,resolveBideaConflict,recoverySnapshot};this.conflict=()=>syncConflict;this.revision=()=>bideaBaseRevision;';
 vm.runInNewContext(code,ctx);return {ctx,values,api:ctx.api,enqueue(marker){ctx.api.persistEvent('hitzbira-journey-v1',snap(marker))},setBackupBlocked(x){backupBlocked=x}}}
(async()=>{
 const backend=server(),a=device('a',backend),b=device('b',backend);await a.api.pull();await b.api.pull();
 a.enqueue('a1');await a.api.flush();
 check('first device commits and removes its acknowledged outbox row',()=>{assert.equal(backend.revision,1);assert.equal(a.api.pending().length,0)});
 b.enqueue('b-stale');await b.api.flush();
 check('stale second device cannot overwrite the winner or discard its outbox',()=>{assert.equal(backend.state.marker,'a1');assert.equal(b.api.pending().length,1);assert.equal(b.ctx.conflict().uid,'student')});
 a.enqueue('a2');a.enqueue('a3');a.enqueue('a4');await a.api.flush();
 check('offline checkpoints rebase only their own acknowledged lineage',()=>{assert.equal(backend.state.marker,'a4');assert.equal(backend.revision,4);assert.equal(a.api.pending().length,0)});
 const c=device('c',backend);await c.api.pull();backend.dropAck=true;c.enqueue('c1');c.enqueue('c2');await c.api.flush();
 check('a lost acknowledgement retains both durable events',()=>assert.equal(c.api.pending().length,2));
 await c.api.flush();
 check('retry after lost acknowledgement is idempotent and advances the remaining checkpoint',()=>{assert.equal(backend.state.marker,'c2');assert.equal(backend.revision,6);assert.equal(c.api.pending().length,0)});
 const d=device('d',backend);d.ctx.api.persistEvent('hitzbira-journey-v1',{t:'obj',v:{lessons:{t:'union',v:['one']}}});d.enqueue('stale-after-no-op');await d.api.flush();
 check('an unrelated acknowledgement cannot rebase a stale Bidea snapshot',()=>{assert.equal(backend.state.marker,'c2');assert.ok(d.ctx.conflict());assert.equal(d.api.pending().length,1)});
 b.values.set('hitzbira-bidea-v1::hb::student',JSON.stringify({marker:'b-local-draft'}));b.values.set('hitzbira-journey-v1::hb::student',JSON.stringify({lessons:['local-lesson']}));
 b.setBackupBlocked(true);await b.api.resolveBideaConflict();
 check('failed recovery backup never deletes pending work or reloads',()=>{assert.equal(b.api.pending().length,1);assert.equal(b.ctx.reloaded,undefined);assert.equal(JSON.parse(b.values.get('hitzbira-bidea-v1::hb::student')).marker,'b-local-draft')});
 b.setBackupBlocked(false);await b.api.resolveBideaConflict();
 check('explicit recovery archives local draft and events before adopting server progress',()=>{const key=[...b.values.keys()].find(k=>k.startsWith('hb-bidea-recovery::'));const copy=JSON.parse(b.values.get(key));assert.equal(copy.state.marker,'b-local-draft');assert.equal(copy.events.length,1);assert.equal(b.api.pending().length,0);assert.equal(JSON.parse(b.values.get('hitzbira-bidea-v1::hb::student')).marker,'c2');assert.equal(JSON.parse(b.values.get('hitzbira-journey-v1::hb::student')).lessons[0],'local-lesson');assert.equal(b.ctx.reloaded,true)});
 const other=device('other',backend);await other.api.pull();other.enqueue('other-state');await other.api.flush();
 c.enqueue('c-late');await c.api.flush();
 check('a new remote commit is still detected after earlier local success',()=>{assert.ok(c.ctx.conflict());assert.equal(backend.state.marker,'other-state')});
 console.log(checks+' multi-device recovery checks passed');
})().catch(e=>{console.error(e);process.exitCode=1});
