'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const files=[...fs.readFileSync('batu/index.html','utf8').matchAll(/src="\/batu\/(\w+)\.js/g)].map(m=>m[1]).filter(x=>!['app','shell','berbetan'].includes(x));
const ctx=vm.runInNewContext(files.map(f=>fs.readFileSync('batu/'+f+'.js','utf8')).join('\n')+'\n;({HBTaskOrder,HBClassBank,createHBGrammar,HBProbak,HBOrriak,HBAzaldu,B:Batu,D:BatuData})',{document:{addEventListener(){}},URLSearchParams});
const env={...ctx,db:{lv:'A2'},btn:()=>'',esc:s=>String(s??''),link:(url,t)=>'<a>'+t+'</a>',I:()=>'',bank:{cards:[]},store:{getItem:()=>null}};
const g=ctx.createHBGrammar(env),probak=ctx.HBProbak(env);
const engine=ctx.HBOrriak({...env,g,probak}),pages=[...engine.pages.values()],ids=new Set();
for(const p of pages){
 const qs=p.make();
 assert.equal(qs.length,p.count,p.id);
 if(p.next)assert(engine.pages.has(p.next));
 for(const q of qs){
  assert(q.prompt&&q.answer&&q.id&&q.why,JSON.stringify(q).slice(0,200));
  assert(!ids.has(q.id),q.id);ids.add(q.id);
  if(q.id.startsWith('go.'))assert(q.specific?.length===2&&q.specific.every(([word,why])=>q.options.includes(word)&&why),q.id);
  if(q.options)assert.equal(q.options.filter(v=>ctx.B.match(q,v)).length,1,q.id);
  assert(!ctx.B.match(q,''));
 }
}
const refs=[...g.sakon.hari.rows,...g.sakon.hari.rewrites];
for(const t of refs)assert(ids.has(t.id),t.id);
for(const lv of ctx.D.levels){
 assert.equal(pages.filter(p=>p.lv===lv&&p.unit).length,12);
 assert.equal(pages.filter(p=>p.lv===lv&&!p.unit&&!p.vol&&!p.ego&&!p.argitu).length,4);
}
for(const t of g.book.lessonSets)assert(ctx.HBAzaldu[t.id]);
for(const id of Object.keys(ctx.HBAzaldu))assert(g.books.find(b=>b.id===id),id);
for(const p of pages.filter(p=>p.passage)){
 const xs=p.make();assert.equal(xs.length,p.work?12:6);
 if(p.work)assert.deepEqual(xs.map(q=>q.lesson).sort(),g.track(p.lv).map(r=>r.id).sort());
 assert.equal(xs.filter(q=>q.self).length,p.work?4:1);
 for(const q of xs)assert(g.books.some(r=>r.id===q.lesson),q.id);
}
assert.equal(g.folio.pointer.size,916);
const linked=[...g.books,...g.folio.rows].filter(r=>g.folio.footer(r).includes('eg-elkar'));
assert(linked.length>=185);
for(const r of g.books){
 const ix=g.track(r.level).indexOf(r);
 const next=g.track(r.level)[ix+1];
 if(next)assert(g.folio.footer(r).includes(next.title),r.id);
}
for(const r of g.folio.rows){
 const html=g.folio.deepen(r);
 assert(!html.includes('undefined')&&html.length>200,r.id);
 assert(g.folio.pointer.get(r.id).make().some(q=>q.lesson===r.id),r.id);
}
for(const r of g.books){assert(g.folio.reason(r).length>260,r.id)}
const ar=g.folio.argitu;
assert.equal(ar.byId.size,916);
assert.equal(ar.examples.size,916);
const plain=s=>s.toLowerCase().replace(/[\s\p{P}]/gu,'');
const models=new Set(g.folio.rows.flatMap(t=>[plain(t.sample),plain(t.pair)]));
const frames=new Set(),mapped=new Set();
for(const lv of ctx.D.levels){
 const list=ar.pages.filter(t=>t.lv===lv);
 assert(list.length>1);
 for(const [j,p] of list.entries()){
  assert.equal(p.next,list[j+1]?.id||'itzuli-'+lv);
  assert(engine.pages.has(p.next));
  const qs=p.make();assert(qs.length>=8&&qs.length<=9);
  assert(qs.some(q=>q.options)&&qs.some(q=>q.literal)&&qs.at(-1).self);
  for(const [i,q] of qs.entries()){
   const r=g.folio.rows.find(t=>t.id===q.lesson),x=ar.examples.get(q.lesson);
   assert.equal(r.level,lv);
   assert.equal(ar.target(r),'#orria/'+p.id+'@'+i);
   assert.equal(q.answer,x.a);assert(!mapped.has(r.id));mapped.add(r.id);
   assert(!frames.has(x.prompt),x.prompt);frames.add(x.prompt);
   assert(!models.has(plain(x.model)),q.id);models.add(plain(x.model));
   assert(x.note.length>75&&x.reason.length>15&&x.ref.includes('Euskaltzaindia')&&x.prompt.includes('_____'),r.id);
   assert(q.why.includes(x.reason)&&!x.model.match(/[\[\]~\u00ad]/),q.id);
   assert(!ctx.B.match(q,x.b),r.id);
   assert(g.folio.deepen(r).includes('data-argitu='),r.id);
  }
 }
}
assert.equal(mapped.size,916);
console.log('HB_ARGITU',ar.pages.length,'sheets',frames.size,'unique contexts and topic links OK');
assert.equal(ids.size,refs.length+72*6+144+36+916*2+72+916);
assert.equal(Object.keys(ctx.HBAzaldu).length,72);
const entries=engine.entries();
assert(!entries.some(t=>!t.title||!t.url||t.url.includes('undefined')));
console.log('HB_ORRIA',pages.length,'pages',ids.size,'prompts',refs.length,'workbook references',entries.length,'local entries',Object.keys(ctx.HBAzaldu).length,'guides');

assert.equal(engine.lookup(entries,'19.12')[0].url,'#orria/k19-2');
assert(engine.lookup(entries,'partitivo').some(r=>r.url==='#fitxa/partitiboa'));
assert(engine.lookup(entries,'baldintza').length>100);
assert(engine.lookup(entries,'banu nuke','B2').some(r=>r.url==='#esaldia/hipotesia'));
assert(engine.lookup(entries,'condicional','C1').every(r=>!r.lv||r.lv==='C1'));
for(const lv of ctx.D.levels){
 const bank=ctx.HBClassBank(lv);
 assert.equal(bank.length,27);
 assert(bank.every(t=>t.brief&&t.goal&&t.title));
}
assert(!ctx.HBClassBank('A1')[0].brief.includes('ez non zauden'));
const jobs=[{state:'revise',due:'2026-03-08'},{state:'sent',due:'2026-03-01'},{state:'open',due:'2026-03-03'},{state:'open',due:'2026-03-09',draft:true}];
const sortedJobs=ctx.HBTaskOrder(jobs,false,'2026-03-03',t=>t.draft);
assert.equal(sortedJobs[0],jobs[2]);
assert.equal(sortedJobs[1],jobs[3]);
assert.equal(ctx.HBTaskOrder(jobs,true,'2026-03-03')[0],jobs[1]);
console.log('HB_DESK shared search, 162 assignments, level and deadline priorities OK');

// Home must keep all feedback reachable while putting the due task first.
(async()=>{
 const today='2026-12-29';
 const box=()=>({isConnected:true,innerHTML:'',querySelector:()=>null,insertAdjacentHTML(_,html){this.innerHTML+=html}});
 const els={hbToday:box(),hbNotice:box()};
 const factory=vm.runInNewContext(fs.readFileSync('batu/ikasgela.js','utf8')+';HBGela',{
  document:{getElementById:k=>els[k]},HBClassFlow:{day:date=>date.toISOString().slice(0,10)},
  Date:class extends Date{constructor(value){super(value||today)}}
 });
 const task=(id,state,due)=>({id,state,due,level:'A2',title:id,author:'Irakaslea',version:1,step:1});
 let rows=[task('correction','done','2026-12-25'),task('rewrite','revise','2027-01-05'),task('today','open',today),task('draft','open','2027-01-09')];
 const drafts=new Map([['sustrai-gela-ikaslea-draft-0-open','{"body":"zati bat"}']]);
 const cloud={user:()=>({id:'student'}),canSaveStories:()=>true,storage:{getItem:k=>drafts.get(k)},student:async(op,body)=>{
  assert.equal(op,'schoolClassroom');assert.equal(body.op,'list');assert.equal(body.side,'student');return {data:{list:rows}};
 }};
 const gel=factory({cloud,esc:t=>String(t),I:()=>''});
 await gel.refresh();
 assert(els.hbToday.innerHTML.includes('ikaslea-today'));
 assert(els.hbNotice.innerHTML.includes('ikaslea-correction'));
 assert(els.hbNotice.innerHTML.includes('ikaslea-rewrite'));
 rows=rows.filter(t=>t.id!=='today');await gel.refresh();
 assert(els.hbToday.innerHTML.includes('ikaslea-draft'));
 assert(els.hbToday.innerHTML.includes('Jarraitu'));
 rows=rows.filter(t=>t.id!=='draft');await gel.refresh();
 assert(els.hbToday.innerHTML.includes('ikaslea-rewrite'));
 els.hbToday.isConnected=false;els.hbToday.innerHTML='replaced';await gel.refresh();
 assert.equal(els.hbToday.innerHTML,'replaced');
 console.log('HB_GAUR deadlines, multiple unread corrections, drafts, future revision and stale view OK');
})().catch(err=>{console.error(err);process.exitCode=1});
