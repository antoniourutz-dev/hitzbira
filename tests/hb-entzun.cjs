'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const {HBAhotsak,HBReadCollection}=Function(['entzunbidea','bilduma'].map(n=>fs.readFileSync('batu/'+n+'.js','utf8')).join('\n')+';return {HBAhotsak,HBReadCollection}')();
const levels=['A1','A2','B1','B2','C1','C2'];
assert.deepEqual(HBAhotsak.map(x=>x.level),levels);
const ids=new Set();
let count=0;
for(const {audio,reading,goal,model,example,prompt,level} of HBAhotsak){
 assert.equal(audio.next,reading.id);
 assert(fs.statSync('.'+audio.source).size>300000);
 assert(audio.start>=0&&audio.end>audio.start&&audio.end<=([0,118.4,65.1][+audio.source.slice(-5,-4)]));
 assert(audio.by&&audio.credit.startsWith('https://')&&goal&&model&&example&&prompt);
 for(const t of [audio,reading]){
  assert(!ids.has(t.id));ids.add(t.id);assert.equal(t.level,level);
  assert(t.questions.length>=3&&t.title&&t.strategy);
  for(const q of t.questions){
   assert.equal(new Set(q.options).size,3);
   assert(q.why.length>12&&q.prompt&&q.options[q.answer]);count++;
   if(t===audio)assert(q.start>=audio.start-.2&&q.stop>q.start&&q.stop<=audio.end+.2);
  }
 }
}
function entry(name,body){
 const h=Buffer.alloc(30);h.writeUInt32LE(0x04034b50);h.writeUInt32LE(body.length,18);h.writeUInt32LE(body.length,22);h.writeUInt16LE(name.length,26);
 return Buffer.concat([h,Buffer.from(name),body]);
}
const pack=(id='demo',filename='demo.mp3',answer=1)=>new Blob([entry('hitzbira.json',Buffer.from(JSON.stringify({format:'HB-ulermena-1',tracks:[
 {id,title:'Proba',day:'Gaur',type:'Demo',duration:10,cues:[[0,'Hasiera']],qs:[['Galdera',['Bai','Ez','Agian'],answer,'Erantzunaren azalpena',0,8]]}
]}))),entry(filename,Buffer.from('local test'))]);
(async()=>{
 const [local]=await HBReadCollection(pack());assert.equal(local.file.size,10);
 assert.equal(local.questions[0].answer,1);
 for(const bad of [pack().slice(0,20),pack().slice(0,-1),pack('../demo'),pack('demo','../bad.mp3'),pack('demo','demo.mp3',8)])await assert.rejects(()=>HBReadCollection(bad));
 console.log('HB_ENTZUN',count,'public questions, six classroom routes, evidence bounds and local ZIP checks OK');
})().catch(err=>{console.error(err);process.exit(1)});
