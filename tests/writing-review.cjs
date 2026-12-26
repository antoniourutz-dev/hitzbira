// Memory-only UI harness. Live row policies have a separate transactional test.
const assert=require('node:assert/strict'), vm=require('node:vm'), fs=require('node:fs');
const src=['bank.js','lessons.js','studio.js','document.js','ereduak.js','eskola.js','simulazioa.js','app.js'].map(x=>fs.readFileSync('sustrai/idazlanak/tailerra/'+x,'utf8')).join('\n');
const submission={id:'w1',owner_id:'student',teacher_id:'teacher',group_id:'group',title:'Gutuna',student_label:'Ikaslea',body:'Kaixo Ane',status:'bidalita',created_at:new Date().toISOString(),marks:[],teacher_note:''};
let draft,finished;
const client={
 rpc:async key=>({data:key==='sr_is_teacher'?true:[]}),
 from(table){
   let changes;
   return {
    select(){return this},eq(){return this},order(){return this},limit(){return this},
    then(resolve){resolve({data:table==='sr_tailerra'?[{...submission}]:[]})},
    async maybeSingle(){return {data:draft}},
    async upsert(v){draft=v;return {data:v}},
    update(v){changes=v;return this},
    async single(){finished={...submission,...changes};return {data:finished}}
   };
 }
};
async function setup(){
 const elements={};
 const el=id=>elements[id]??={id,innerHTML:'',value:'',addEventListener(key,fn){this[key]=fn},querySelector(){},setAttribute(){},focus(){},scrollIntoView(){}};
 const cloud={client:()=>client,user:()=>({id:'teacher'}),canSaveStories:()=>true,studyKeys:()=>[],storage:{getItem(){return null}}};
 const context={window:{SustraiCloud:cloud,addEventListener(){}},document:{getElementById:el,body:{dataset:{}}},location:{search:'?irakaslea=1'},history:{replaceState(){}},URLSearchParams,TextDecoder,crypto,clearTimeout,setTimeout,clearInterval,setInterval,confirm:()=>true};
 await vm.runInNewContext(src,context);
 const click=tw=>el('twApp').click({target:{closest:()=>({dataset:{tw},isConnected:true})}});
 assert.match(el('twView').innerHTML,/Irakaslearen panela/);
 await click('open:w1');
 assert.match(el('twView').innerHTML,/data-score/);
 return {click,el};
}
(async()=>{
 const {click,el}=await setup();
 await click('accept');
 Object.assign(el('tw-source'),{selectionStart:0,selectionEnd:5});
 el('tw-code').value='PUNT';
 await click('mark');
 el('tw-correction').value='Kaixo,';
 await click('annotate');
 el('twView').input({target:{id:'tw-teacher_note',value:'Ondo!'}});
 await click('return');
 assert.equal(finished.status,'zuzentzen');
 for(let i=0;i<5;i++)await el('twView').change({target:{id:'',value:'3',hasAttribute:k=>k==='data-score',dataset:{score:i}}});
 await click('saveReview');
 assert.equal(draft.feedback.marks[0].quote,'Kaixo');
 assert.equal(draft.feedback.teacher_note,'Ondo!');
 assert.deepEqual([...draft.feedback.rubric],[3,3,3,3,3]);
 const next=await setup();
 assert.match(next.el('twView').innerHTML,/Ondo!/);
 await next.click('return');
 assert.equal(finished.status,'itzulita');
 assert.equal(finished.marks[0].correction,'Kaixo,');
 assert.equal(finished.rubric.length,5);
 console.log('HB_STUDIO teacher annotation, save, reopen, rubric and return OK');
})().catch(err=>{console.error(err);process.exitCode=1});
