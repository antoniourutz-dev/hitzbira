import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {schoolAPI,report,normalizeTest} from '../supabase/functions/hb-student-session/school.js';
const get=(file,expr)=>vm.runInNewContext(fs.readFileSync(file,'utf8')+';'+expr);
const tests=get('batu/entzun.js','HBEntzun'),tasks=get('batu/bitartekotza.js','HBMediation');
assert.equal(tests.length,13);
for(const questions of tests){
 assert(questions.length>=4);
 for(const q of questions){assert.equal(new Set(q.options).size,3);assert(q.options[q.answer]&&q.why&&q.prompt)}
}
assert.equal(tasks.length,6);
for(const m of tasks.filter(x=>!x.oral)){
 const len=m.model.split(/ +/).length,low=m.level==='B1'?60:70;
 assert(len>=low&&len<=low+20);
}
const item={kind:'reading',source:'Arratsaldean',level:'B1',title:'Proba',questions:tests[0],published:true};
assert(normalizeTest(item));
assert(!normalizeTest({...item,questions:[]}));
assert(!normalizeTest({...item,questions:[item.questions[0],{...item.questions[0],options:['A','a','c']}]}));
assert(!normalizeTest({...item,kind:'audio',source:'javascript:test'}));
const rows=[{storage_key:'sustrai-batu-v1',value_text:JSON.stringify({notes:[{text:'PRIVATE'}],stats:{grammar:{right:1,total:2}},reviews:{a:{card:{prompt:'Q',answer:'A'},errors:1}}})}];
const result=report(rows);assert(!JSON.stringify(result).includes('PRIVATE'));assert.equal(result.stats[0].right,1);assert.equal(result.errors[0].prompt,'Q');
const id='12222222-4444-4444-4444-123456789012',u={user_id:id};
let calls=[];
const service=schoolAPI({params:o=>new URLSearchParams(o).toString(),admin:async(path,method,body)=>{
 calls.push([path,method,body]);
 if(path.includes('hb_school_tests'))return [{...item,id,revision:id}];
 if(path.includes('hb_registered_accounts'))return [{enabled:true,user_id:id,email:'student@hitzbira.app',username:'student'}];
 if(path.includes('hb_school_roster'))return [{manager:true}];
 throw Error(path);
}});
for(const action of ['schoolTeacher','schoolBank','schoolSave','schoolCreate','schoolAssign','schoolList','schoolReset','schoolReport','schoolEdit','schoolPublish','schoolUpload']){
 assert.equal((await service.run({action,id},u,false)).error,'denied');
}
assert.equal(calls.length,0);
const open=await service.run({action:'schoolOpen',id},u,false);
assert(open.questions.every(q=>!('answer' in q)&&!('why' in q)));assert(calls[0][0].includes('published=eq.true'));
assert.equal((await service.run({action:'schoolGrade',id,revision:id,answers:[0,1]},u,false)).error,'invalid');
assert.equal((await service.run({action:'schoolGrade',id,revision:id,answers:[0,1,1,2]},u,false)).key.length,4);
assert.equal((await service.run({action:'schoolReset',id},u,true)).error,'denied');
assert(!calls.some(([,method])=>method));
console.log('HB_SCHOOL admin boundaries, privacy, correction,',tests.flat().length,'items,',tasks.length,'mediation tasks OK');

// Exercise the account lifecycle against an isolated Auth and PostgREST double.
const owner={user_id:'22222222-4444-4444-4444-123456789012'};
const old='32222222-4444-4444-4444-123456789012',classroom=new Map([[old,{user_id:old,legacy:true}]]);
let member,passChanged=false,linkRequested=false;
const originalFetch=globalThis.fetch;
globalThis.fetch=async (url,options)=>{
 const body=JSON.parse(options.body);
 if(url.endsWith('/auth/v1/admin/users')){
  assert.equal(body.email,'ikasle@hitzbira.app');assert.equal(body.user_metadata.role,'student');
  return Response.json({id});
 }
 assert(url.includes('/recover?redirect_to='));
 assert.equal(body.email,'student@example.org');linkRequested=true;
 return Response.json({});
};
try{
 const api=schoolAPI({BASE:'https://mock',params:o=>new URLSearchParams(o).toString(),admin:async(path,method,body)=>{
  const url=new URL(path,'https://mock'),target=url.searchParams.get('user_id')?.slice(3);
  if(path.includes('hb_school_roster')){
   if(method==='PATCH'){
    assert.deepEqual(Object.keys(body),['teaching_cohort']);
    Object.assign(classroom.get(target),body);
   }
   if(method==='POST')classroom.set(body.user_id,{...classroom.get(body.user_id),...body});
   return [classroom.get(target)];
  }
  if(path.includes('hb_registered_accounts')){
   if(method==='POST')member={...body,enabled:true};
   return [member];
  }
  if(path.includes('sr_app_profiles'))return [{user_id:old,active:true}];
  if(path.includes('/auth/v1/admin/users/'+old)){
   assert.equal(method,undefined);return {id:old,role:'authenticated',email:'student@example.org',email_confirmed_at:'confirmed'};
  }
  assert.equal(path,'/auth/v1/admin/users/'+id);
  if(method==='PUT'){assert.deepEqual(Object.keys(body),['password']);passChanged=true}
  return {id,email:member.email,role:'hitzbira_isolated',app_metadata:{hitzbira_pilot:true},email_confirmed_at:'confirmed'};
 }});
 const create={action:'schoolCreate',username:'ikasle',password:'Example Only',level:'B1',cohort:'A',manager:true};
 assert.equal((await api.run(create,owner,true)).id,id);
 assert.equal(classroom.get(id).level,'B1');assert(!classroom.get(id).manager);
 for(const key of [id,old]){
  assert((await api.run({action:'schoolAssign',id:key,level:'C1',cohort:'B'},owner,true)).ok);
  assert.equal(classroom.get(key).cohort,'B');assert.equal(classroom.get(key).level,'C1');
 }
 assert(classroom.get(old).legacy);
 for(const key of [id,old]){
  const role={action:'schoolTeacher',id:key,previous:null,teaching:'B'};
  assert.equal((await api.run({...role,teaching:' '},owner,true)).error,'invalid');
  assert((await api.run(role,owner,true)).ok);
  assert.equal(classroom.get(key).teaching_cohort,'B');
  assert.equal((await api.run(role,owner,true)).error,'changed');
  assert((await api.run({...role,previous:'B',teaching:'C'},owner,true)).ok);
  assert.equal(classroom.get(key).teaching_cohort,'C');
  assert((await api.run({...role,previous:'C',teaching:null},owner,true)).ok);
  assert.equal(classroom.get(key).teaching_cohort,null);
 }
 assert.equal((await api.run({...create,teacher:true,cohort:''},owner,true)).error,'invalid');
 const reset={...create,action:'schoolReset',id};
 assert.equal((await api.run({...reset,id:old},owner,true)).error,'denied');
 assert.equal((await api.run({...reset,username:'other'},owner,true)).error,'denied');
 assert(!passChanged);
 assert((await api.run(reset,owner,true)).ok);assert(passChanged&&classroom.get(id).reset_at);
 assert.equal(classroom.get(id).cohort,'B');
 assert((await api.run({action:'schoolRecovery',id:old},owner,true)).ok);assert(linkRequested);
}finally{globalThis.fetch=originalFetch}
console.log('HB_SCHOOL simulated enrollment, placement and both recovery methods OK');
