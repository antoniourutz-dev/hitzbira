const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict');
const root='sustrai/idazlanak/tailerra/';
const {lessons,S}=vm.runInNewContext(['lessons.js','studio.js'].map(x=>fs.readFileSync(root+x,'utf8')).join('\n')+
 '\n;({lessons:HBWritingLessons,S:HBStudio({esc:String,btn:String,field:String})})');
assert.equal(new Set(lessons.map(l=>l.id)).size,14);
assert.equal(S.criteria.length,5);
for(const c of S.criteria)assert.equal(c.length,6);
for(const lv of S.levels)assert(S.localCards(lv).includes('tw-brief'));
for(const l of lessons){
 assert(S.tools({task:l.id}).includes(l.plan[0]));
 assert(!S.tools({task:l.id}).includes(l.model));
 assert(S.after({task:l.id}).includes(l.model));
 assert(l.min>0&&l.plan.length>=3&&l.words.length>=3&&l.why&&l.transfer);
}
assert(S.rubric({rubric:[1,2,3,4,3]}).includes('Bikain'));
assert.equal(S.rubric({}),'');
console.log('HB_STUDIO lessons, guidance and five rubric dimensions OK');
