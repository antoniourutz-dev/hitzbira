const assert=require('node:assert/strict');
(async()=>{
 const {task,coach,readResult}=await import('../supabase/functions/hb-irakasle/tutor.mjs');
 const input={action:'coach',consent:true,level:'C1',genre:'kexa',phase:'review',text:'Bi agiriak erantsi dizuet.',lang:'eu'};
 const t=task(input);
 assert.equal(t.body.store,false);
 assert.equal(t.price(1000,100),1500);
 assert.equal(task({...input,consent:false}),null);
 assert.equal(task({...input,text:'ab@cd.es'}).error,'private');
 assert.equal(task({...input,text:'a'.repeat(5201)}),null);
 assert.equal(task({...input,phase:'retry',previous:input.text}),null);
 const sample=task({...input,action:'sample',phase:'explain',question:'EVIL'});
 assert(!sample.body.input.includes('EVIL'));assert.equal(sample.price(1000,100),150);
 const edit={quote:'dizuet',proposal:'dizkizuet',why:'Bi agiri',hint:'Zenbat?'};
 const criteria={fit:'Hartzailea',logic:'Bilakaera',links:'Lotura',range:'Lexikoa',accuracy:'Aditza'};
 const result={status:'completed',output:[{type:'message',role:'assistant',content:[{type:'output_text',text:JSON.stringify({criteria,advice:'Begiratu',strength:'Ondo',challenge:'Saiatu berriro',edits:[edit,{...edit,quote:'asmatua'},edit]})}]}],usage:{input_tokens:1000,output_tokens:100}};
 assert.deepEqual(readResult(t,result).edits,[edit]);
 assert(!readResult(t,{...result,status:'incomplete'}));
 let charged=0;
 const ask=deny=>coach(t,'uuid',{rpc:async(k,p)=>k==='hb_tutor_book'?deny?{error:'budget'}:{id:1}:charged=p.p_charge,generate:async()=>({ok:true,json:async()=>result})});
 assert.equal((await ask(true)).error,'budget');assert.equal(charged,0);
 assert((await ask(false)).answer);assert.equal(charged,1500);
 const quick=task({...input,phase:'explain',focus:'sentence',prompt:'private notes'});
 assert(quick.quick&&!quick.body.input.includes('private notes'));
 assert.equal(quick.body.model,'gpt-6-luna');
 assert.equal(t.body.model,'gpt-6.1-terra');
 assert.equal(task({...input,phase:'explain',focus:'sentence',text:'a'.repeat(651)}),null);
 const cached=await coach(task({action:'sample',phase:'review'}),null,{rpc:async()=>({sample:{edits:[]}})});
 assert.equal(cached.answer.local.proposal,'Bi ordainagiriak erantsi dizkizuet');
 assert.equal(cached.charge,0);
 const examples=Function(require('node:fs').readFileSync(require.resolve('../sustrai/idazlanak/tailerra/zuzenketak.js'),'utf8')+';return HBZuzenketak')();
 assert.deepEqual(examples.map(c=>c.key.length),[5,5,4,5]);
 for(const [i,c] of examples.entries()){
  const draft={...input,...c,lang:'es'};
  const a=task(draft),b=task({...draft,mode:'economy'});
  assert.equal(a.body.model,'gpt-6.1-terra');
  assert.equal(b.body.model,'gpt-6-luna');
  assert.deepEqual({...a.body,model:b.body.model},b.body);
  assert.deepEqual(Object.keys(a.criteria),c.key.map(k=>k[0]));
  assert(c.text.split(/\s+/).length>=[200,300,140,350][i]);
  assert(!a.body.input.includes('"key"'));
  for(const [,q,h] of c.key){
   assert.equal(c.text.split(q).length,2);
   assert(!a.body.input.includes(h));
  }
  assert.equal(b.price(1000,100,100),141);
  assert.equal(a.price(1000,100,100),1405);
  assert.equal(a.price(1000,100,1100),1500);
  assert.equal(b.phase,'review');
  assert.equal(task({...draft,phase:'retry',previous:draft.text+' aldaketa'}).body.model,'gpt-6-luna');
 }
 assert(!task({...input,level:'C2',kind:'mediation'}));
 assert(!task({...input,kind:'mediation',prompt:'Testua'}));
 assert(!task({...input,level:'C2',kind:'mediation',prompt:'X'.repeat(4201)}));
 assert.equal(task({...input,level:'C2',kind:'mediation',prompt:'posta@posta.test'}).error,'private');
 assert.equal(task({...input,action:'sample',mode:'economy'}).body.model,'gpt-6.1-terra');
 assert.equal(task({...input,level:'A2'}).criteria,null);
 assert(!readResult(task({...input,...examples[2]}),result));
 const wrong={...result,output:[{type:'message',role:'assistant',content:[{type:'output_text',text:JSON.stringify({strength:'Ongi',advice:'Begiratu',challenge:'Saiatu',edits:[],criteria:{...criteria,accuracy:'bidali dizuet concuerda'}})}]}]};
 const review=async text=>(await coach(task({...input,mode:'economy',lang:'es',text}),'uuid',{
  rpc:async(k,p)=>k==='hb_tutor_book'?(assert.equal(p.p_phase,'review'),{id:2}):true,
  generate:async()=>({ok:true,json:async()=>wrong})
 })).answer;
 const pair=await review('Hiru fitxategi bidali dizuet.');
 assert.equal(pair.local.proposal,'Hiru fitxategi bidali dizkizuet');
 assert(!pair.criteria.accuracy.includes('concuerda'));
 assert(!(await review('Mezu bat bidali dizuet.')).local);
 assert(!(await review('Hiru fitxategi bidali dizkizuet.')).local);
 assert(!(await review('Hiru aldiz bidali dizuet.')).local);
 console.log('HB_TUTOR cap, model routing, request isolation, consent and quote verification OK');
})().catch(e=>{console.error(e);process.exit(1)});
