const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const sources=['engine','ikasgaiak','esaldiak','bizia'].map(f=>fs.readFileSync('batu/'+f+'.js','utf8'));
const {B,M,rows,lessons}=vm.runInNewContext(sources.join('\n')+'\n;({B:Batu,M:HBBizia,rows:HBEsaldiak,lessons:HBGramatika.lessons})');
assert.equal(rows.length,144);
const all=new Set();
for(const lv of ['A1','A2','B1','B2','C1','C2']){
 const items=M.list(lv);
 assert.equal(items.length,24);
 assert.equal(new Set(items.map(r=>r.where)).size,4);
 const [a,b,c]=items,log={};
 const reviews={key:{card:{lesson:b.lesson},due:12}};
 const recommend=d=>M.recommend(lv,log,reviews,d).r;
 assert.equal(recommend(11),a);
 assert.equal(recommend(12),b);
 log[c.lesson]={step:2,at:1};
 assert.equal(recommend(12),c); // unfinished takes precedence over due
 log[c.lesson].step=4;
 log[b.lesson]={step:4,day:12,at:2};
 assert.equal(recommend(12),a);
 assert.equal(recommend(13),b);
 for(const r of items){
  assert.equal(M.scene(r.lesson),r);
  assert.equal(lessons.find(([id])=>id===(r.unit||r.lesson))[1],lv);
  assert(!all.has(r.lesson));all.add(r.lesson);
  assert.equal(r.replies.length,2);
  assert.equal(M.question(r,1).lesson,r.unit||r.lesson);
  for(const t of [...r.lines,r.context,r.task,r.model,...r.replies])assert(!/[{}~|\[\]]/.test(t),r.lesson+' '+t);
  assert.equal(r.axes.length,2);
  for(const a of r.axes)assert.equal(a.length,3);
  assert.equal(new Set(r.lines).size,4);
  for(const t of [r.context,r.task,r.why,r.model,...r.replies,...r.lines])assert(t?.trim());
  for(const [i,t] of r.lines.entries()){
   for(const mask of [1,2]){
    const pair=M.diff(t,r.lines[i^mask]);
    assert(pair.flat().some(p=>p[1]));
    for(const [j,l] of pair.entries())assert.equal(l.map(([w])=>w).join(''),r.lines[j?i^mask:i]);
   }
  }
  const pick=M.question(r,0);
  assert.equal(pick.options.filter(o=>B.match(pick,o)).length,1);
  assert(B.match(pick,r.lines[0]));
  const q=M.question(r,1),later=M.question(r,1,1);
  assert.equal(B.norm(q.answer),B.norm(later.answer));
  assert.equal(q.next,later.prompt);
  assert.notEqual(q.prompt,q.next);
  for(const item of [q,later]){
   assert.equal(item.prompt.split('_____').length,2);
   assert(!item.prompt.includes('['));
   for(const form of item.answer.split(' / '))assert(B.match(item,form.toUpperCase()+'!'));
   assert(!B.match(item,' '));assert(!B.match(item,'__'));
  }
  const db={stats:{},reviews:{}};
  B.record(db,q,true,30);
  assert.equal(db.reviews[q.id].due,31);
  assert.equal(B.again(db.reviews[q.id].card).prompt,later.prompt);
  B.record(db,q,true,30);
  assert.equal(db.reviews[q.id].due,31);
  B.record(db,q,false,31);
  assert.equal(db.reviews[q.id].due,31);
 }
}
assert.equal(M.scene('__proto__'),undefined);
console.log('HB_BIZIA 144 scenes, 576 readings, 288 transfer prompts, six levels, scheduling and resumption OK');
