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
for(const action of ['schoolBank','schoolSave','schoolCreate','schoolAssign','schoolList','schoolReset','schoolReport','schoolEdit','schoolPublish','schoolUpload']){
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
