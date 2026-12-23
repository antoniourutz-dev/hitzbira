'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const files=[...fs.readFileSync('batu/index.html','utf8').matchAll(/src="\/batu\/(\w+)\.js/g)].map(m=>m[1]).filter(x=>!['app','shell','berbetan'].includes(x));
const ctx=vm.runInNewContext(files.map(f=>fs.readFileSync('batu/'+f+'.js','utf8')).join('\n')+'\n;({createHBGrammar,HBProbak,HBOrriak,HBAzaldu,B:Batu,D:BatuData})',{document:{addEventListener(){}},URLSearchParams});
const env={...ctx,db:{lv:'A2'},btn:()=>'',bank:{cards:[]},store:{getItem:()=>null}};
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
 assert.equal(pages.filter(p=>p.lv===lv&&!p.unit&&!p.vol&&!p.ego).length,3);
}
for(const t of g.book.lessonSets)assert(ctx.HBAzaldu[t.id]);
for(const id of Object.keys(ctx.HBAzaldu))assert(g.books.find(b=>b.id===id),id);
for(const p of pages.filter(p=>p.passage)){
 const xs=p.make();assert.equal(xs.length,6);
 assert.equal(xs.filter(q=>q.self).length,1);
 for(const q of xs)assert(g.books.some(r=>r.id===q.lesson),q.id);
}
assert.equal(g.folio.pointer.size,916);
assert.equal(ids.size,refs.length+72*6+144+36+916*2);
assert.equal(Object.keys(ctx.HBAzaldu).length,72);
const entries=engine.entries();
assert(!entries.some(t=>!t.title||!t.url||t.url.includes('undefined')));
console.log('HB_ORRIA',pages.length,'pages',ids.size,'prompts',refs.length,'workbook references',entries.length,'local entries',Object.keys(ctx.HBAzaldu).length,'guides');
