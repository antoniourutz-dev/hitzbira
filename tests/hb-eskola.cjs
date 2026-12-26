'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const folder='sustrai/idazlanak/tailerra/';
const src=['document','ereduak','eskola','simulazioa'].map(f=>fs.readFileSync(folder+f+'.js','utf8')).join('\n');
const {content,notes,models,exam,words}=vm.runInNewContext(src+';({content:HBIdazketa,notes:HBIdazOharrak,models:HBIdazEreduak,exam:HBExamDesk,words:HBText.words})',{TextDecoder});
assert.equal(content.cases.length,24);
assert.equal(Object.keys(content.genres).length,8);
assert.equal(Object.keys(content.links).length,12);
assert.equal(notes.length,24);
for(const [i,c] of content.cases.entries()){
 assert(Object.values(c).every(Boolean),c.id);
 assert(c.genre in content.genres && c.join in content.links,c.id);
 assert.equal(new Set(c.word).size,3);
 assert(c.example.includes(c.word[0]),c.id);
 assert(c.introNote.length>65,c.id);
 assert(c.distractors.length>=2&&c.distractors.every(t=>content.links[t][0]!==content.links[c.join][0]),c.id);
 if(c.id==='c4')assert.match([c.opening,c.frame,c.end].join(' '),/dizut.*bazenigu\].*zenuke\?.*zure/);
 if(c.id==='c7')assert.match([c.opening,c.frame,c.end].join(' '),/agurgarriak.*dizuet.*dizkizuet.*dizuet/);
 assert.match(c.frame,/^[^\[\]]*\[[^\[\] ]+\][^\[\]]*$/);
 assert.equal(notes[i].length,2);
 assert(notes[i].every(t=>t.length>50));
}
for(const k of Object.keys(content.genres))assert.equal(content.cases.filter(c=>c.genre===k).length,3);
for(const k of ['id','title','brief','opening','weak','example','introNote','end','shift','frame'])assert.equal(new Set(content.cases.map(c=>c[k])).size,24,k);
assert.equal(Object.keys(models).length,4);
for(const [id,paragraphs] of Object.entries(models)){
 assert(content.cases.find(c=>c.id===id));
 assert(paragraphs.every(([label,p,note])=>label&&p.length>100&&note));
 const total=words(paragraphs.map(r=>r[1]).join(' '));
 assert(total>=(['c7','c10'].includes(id)?300:150),id+' '+total);
}
assert.equal(new Set(exam.sets.map(p=>p.id)).size,46);
for(const [k,v] of Object.entries(exam.profiles)){
 assert(v[3].startsWith('https://'));
 assert(exam.sets.some(p=>p.key===k));
}
for(const p of exam.sets){
 assert(p.tasks.every(t=>t.genre in content.genres&&t.brief&&t.title&&t.min>0&&(!t.max||t.max>=t.min)));
 const limits={B1:[60,140,100],B2:[75,200,150],C1:[90,300,150],IVAP:[90,null,180]}[p.key];
 if(limits){assert.equal(p.minutes,limits[0]);assert(p.tasks.every(t=>t.min===limits[p.tasks.length]))}
 if(p.key==='EOI'){assert.equal(p.minutes,100);assert.equal(p.tasks.map(t=>t.goal).join('/'),'120–140/200–235')}
 if(p.key==='C2')assert(p.split&&p.minutes===160&&p.tasks[0].source&&p.tasks[0].min===150&&p.tasks[1].min===350);
}
console.log('HB_ESKOLA 24 cases, 8 genres, 4 annotated models, 46 timed sets and reference formats OK');
