'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const run=(names,expr,context={})=>vm.runInNewContext(names.map(n=>fs.readFileSync('batu/'+n+'.js','utf8')).join('\n')+'\n;'+expr,context);
const {HBZubiak,HBMediation,HBIrratia,HBIrakurgaiak,HBErreferentziak,HBKoadernoSortak,HBGramatika,HBLiburua,Batu}=run(['zubiak','bitartekotza','irratia','irakurgaiak','erreferentziak','atalak','ikasgaiak','liburua','engine'],'({HBZubiak,HBMediation,HBIrratia,HBIrakurgaiak,HBErreferentziak,HBKoadernoSortak,HBGramatika,HBLiburua,Batu})');
const levels=['A1','A2','B1','B2','C1','C2'];
const source=[...HBZubiak,...HBIrratia,...HBIrakurgaiak],tasks=HBMediation.concat(HBZubiak.flatMap(t=>t.tasks));
assert.equal(source.length,new Set(source.map(t=>t.id)).size);
const ref=new Set(HBErreferentziak.map(v=>v[0]));assert.equal(ref.size,102);
const books=HBGramatika.lessons.map(([id,level,unit])=>({id,level,unit,subject:+unit[0]}));
const drill=HBLiburua({env:{B:Batu,D:{levels}},books});
const keys=new Set();
for(const level of levels){
 const z=tasks.filter(m=>m.level===level);
 assert(z.some(m=>m.oral)&&z.some(m=>!m.oral));
 assert(HBIrratia.filter(t=>t.level===level).length>=2);
 const unit=HBZubiak.find(t=>t.level===level);assert(unit);
 const limits=[[12,25],[25,45],[60,80],[70,90],[70,90],[80,110]][levels.indexOf(level)];
 const n=unit.tasks[0].model.split(' ').length;
 assert(n>=limits[0]&&n<=limits[1]);
 assert.equal(drill.lessonSets.filter(t=>t.lv===level).length,3);
}
for(const t of drill.lessonSets){
 for(const mode of [true,false])for(const q of drill.make(t,mode)){
  assert(!keys.has(q.id));keys.add(q.id);assert(q.answer&&q.why&&q.prompt.includes('_____'));
  assert(Batu.match(q,q.answer));
  if(!mode)assert.equal(new Set(q.options).size,3);
 }
}
assert.equal(keys.size,144);
for(const t of source){
 assert(t.source&&t.questions.length>=3);
 if(t.kind==='audio')assert(t.source.startsWith('https://media.eitb.eus/')&&t.credit);
 for(const q of t.questions){
  assert.equal(q.options.length,3);assert.equal(new Set(q.options).size,3);
  assert(q.options[q.answer]&&q.prompt&&q.why&&!q.why.includes('null'));
 }
}
console.log('HB_LIBURU',keys.size,'practice prompts,',source.length,'new tests,',source.reduce((n,t)=>n+t.questions.length,0),'questions,',tasks.length,'mediation tasks,',ref.size,'offline entries OK');
let Processor;
run(['mikroa'],'0',{registerProcessor:(name,p)=>Processor=p,AudioWorkletProcessor:class{},sampleRate:48000});
const node=new Processor(),packets=[];
node.port={postMessage:s=>packets.push(s)};
for(let i=0;i<15;i++)node.process([[new Float32Array(128).fill(.25)]]);
assert.equal(packets.length,1);assert.equal(packets[0].byteLength,1280);assert.equal(new Int16Array(packets[0])[4],8192);
const fn=require('../api/elkarrizketa.js');
const request={method:'POST',headers:{origin:'https://hitzbira.vercel.app',authorization:'Bearer '+'u'.repeat(35)},body:{topic:2,level:'A2',user_id:'untrusted'}};
const response={setHeader(){},status(s){this.code=s;return this},json(body){this.body=body}};
(async()=>{
 const old=global.fetch,secret=process.env.GEMINI_API_KEY;
 try{
  let calls=0,mode='bad';
  process.env.GEMINI_API_KEY='mock-private';
  global.fetch=async (url,params)=>{
   calls++;const body=JSON.parse(params.body);
   if(url.includes('supabase.co')){
    assert(!JSON.stringify(params).includes('mock-private'));assert(!body.user_id);
    assert.equal(body.action,'schoolLive');
    return Response.json(mode==='ok'?{allowed:true}:{limited:true},{status:mode==='bad'?403:200});
   }
   assert.equal(params.headers['x-goog-api-key'],'mock-private');assert.equal(body.uses,1);
   assert.equal(body.bidiGenerateContentSetup.generationConfig.speechConfig.languageCode,'eu');
   assert(body.bidiGenerateContentSetup.systemInstruction.parts[0].text.includes('A2'));
   assert(!JSON.stringify(params).includes('Bearer '));return Response.json({name:'auth_tokens/temporary'});
  };
  await fn({...request,headers:{}},response);assert.equal(response.code,403);assert(!calls);
  await fn({...request,body:{level:'A2',topic:99}},response);assert.equal(response.code,400);assert(!calls);
  await fn(request,response);assert.equal(response.code,403);assert.equal(calls,1);
  mode='limited';await fn(request,response);assert.equal(response.code,429);assert.equal(calls,2);
  mode='ok';await fn(request,response);assert.equal(response.code,200);assert.equal(calls,4);assert(!JSON.stringify(response.body).includes('mock-private'));
  delete process.env.GEMINI_API_KEY;
  await fn(request,response);assert.equal(response.code,503);assert.equal(calls,4);
  console.log('HB_LIVE audio packet, session boundary, ephemeral credentials and limits OK');
 }finally{global.fetch=old;if(secret)process.env.GEMINI_API_KEY=secret;else delete process.env.GEMINI_API_KEY}
})().catch(err=>{console.error(err);process.exitCode=1});
