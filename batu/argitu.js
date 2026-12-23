'use strict';
// A single decision per reference entry. Never use free compositions for an automatic mark.
const HBArgituData=Object.freeze({...HBArgitu1,...HBArgitu2,...HBArgitu3});
function HBArgitu(env,rows,concept,groups,anchor){
 const {esc,link,root,B,D}=env;
 const examples=new Map(),pages=[],byId=new Map();
 const reference=r=>{
  const [direct]=HBArgituData[r.unit],base=direct||HBArgituData[r.parent][0];
  const book=base.startsWith('a')?base.slice(1)+'. araua':'Euskararen Gramatika (2021) · § '+base;
  return (direct?'Gaiari buruz':'Atal nagusiari buruz')+' · Euskaltzaindia · '+book;
 };
 function split(frame){
  const [slot,a,b]=frame.match(/\[([^~\]]+)~([^\]]+)\]/);
  const [left,right]=frame.split(slot);
  return {a,b,left,right,prompt:left+'_____'+right,model:left+a+right};
 }
 const mark=(x,word=x.a)=>esc(x.left)+'<mark>'+esc(word)+'</mark>'+esc(x.right);
 const markRecall=frame=>esc(frame).replace(/\[([^\]]+)\]/g,'<mark>$1</mark>');
 for(const r of rows){
  const [,frame,reason]=HBArgituData[r.unit];
  const prior=r.kind===4?r.slot.replace(']','~'+r.other+']'):r.a;
  const x={...split(frame),prior:split(prior),reason,ref:reference(r)};
  examples.set(r.id,x);
  r.index+=' '+[x.model,x.reason,x.ref].join(' ').toLowerCase().replace(/[^\p{L}\d]+/gu,' ');
 }
 // Keep references stable across sessions and leave the older notebooks and their drafts untouched.
 function question(r,i,n){
  const x=examples.get(r.id);
  const props={lesson:r.id,type:'grammar',literal:true,extension:true,name:r.title,context:anchor(r),guide:r.id};
  const id='argitu.'+r.unit,why=x.model+'\n'+x.reason;
  const help=r.desc;
  if(i===n-1){
   return {...props,id,self:true,heading:'03 · Azaldu zeure hitzekin',label:r.title,
    prompt:x.prompt+'\n«'+x.a+'» ala «'+x.b+'»? Osatu eta azaldu erabakia esaldi batean.',
    help,answer:x.a,why:'Eredu bat · '+why+'\nZure azalpenak arrazoi bera ematen du? Ez duzu hitzez hitz kopiatu behar.'};
  }
  const short=i>=Math.ceil((n-1)/2);
  if(short){
   return {...props,id,heading:'02 · Osatu',prompt:x.prompt,context:anchor(r)+' · Idatzi bi aukera hauetako bat, ageri den bezala. '+choices(r,x).map(t=>'«'+t+'»').join(' / '),
    answer:x.a,why,help};
  }
  return B.choice(id,x.prompt,x.a,[x.b],why,{...props,help,heading:'01 · Aukeratu'});
 }
 function choices(r,x){
  return Array.from(r.id).reduce((a,c)=>(a*31+c.charCodeAt(0))%997,0)%2?[x.b,x.a]:[x.a,x.b];
 }
 for(const lv of D.levels){
  const pool=rows.filter(r=>r.level===lv),total=Math.ceil(pool.length/9);
  for(let n=0;n<total;n++){
   const items=pool.slice(Math.floor(pool.length*n/total),Math.floor(pool.length*(n+1)/total));
   const num=n+1,id='argitu-'+lv+'-'+num,chapters=[...new Set(items.map(r=>groups[r.subject-1][0]))];
   const p={id,lv,number:num,argitu:true,count:items.length,title:num+'. '+chapters.join(' · '),
    note:[...new Set(items.map(r=>concept(r)||r.title))].join(' · '),
    next:num<total?'argitu-'+lv+'-'+(num+1):'itzuli-'+lv,
    tags:['Euskal Gramatika Osoa','Euskaltzaindia',...items.flatMap(t=>[t.title,t.unit,t.page,examples.get(t.id).model])],
    make:()=>items.map((r,i)=>question(r,i,items.length))};
   pages.push(p);items.forEach((t,i)=>byId.set(t.id,{page:p,index:i}));
  }
 }
 const target=r=>{const loc=byId.get(r.id);return '#orria/'+loc.page.id+'@'+loc.index};
 function panel(r){
  const x=examples.get(r.id),prior=x.prior;
  const ask=choices(r,x);
  return '<section class="ar-learn" data-example="'+esc(r.id)+'"><div class="eyebrow">'+esc(concept(r)||groups[r.subject-1][0])+' · '+esc(anchor(r))+'</div>'+
   '<h2>«'+esc(prior.a)+'» ala «'+esc(prior.b)+'»?</h2>'+
   '<p class="eg-quote">'+mark(prior)+'</p><p>'+esc(r.desc)+'</p>'+
   '<div class="ar-contrast"><h3>Beste egoera batean</h3><p>'+markRecall(r.kind===4?r.second:r.b)+'</p>'+
   (r.kind===4?'<p>'+esc(r.tip)+'</p>':'')+'</div>'+
   '<div class="ar-try"><div class="eyebrow">ZEURE KABUZ · NOTARIK GABE</div><h3>'+esc(x.prompt)+'</h3>'+
   '<div class="rail">'+ask.map((v,i)=>'<button type="button" class="soft" aria-pressed="false" data-argitu="'+i+'">'+esc(v)+'</button>').join('')+'</div>'+
   '<div class="ar-feedback" aria-live="polite"></div>'+
   '<details class="ar-key"><summary>Irakurri arrazoia</summary><p>'+mark(x)+'</p><p>'+esc(x.reason)+'</p></details></div>'+
   '<small class="eg-cite">'+esc(x.ref)+'</small></section>';
 }
 root?.addEventListener?.('click',e=>{
  const b=e.target.closest?.('[data-argitu]');if(!b)return;
  const el=b.closest('[data-example]'),r=rows.find(t=>t.id===el.dataset.example);
  if(!r)return;
  const x=examples.get(r.id),ok=choices(r,x)[Number(b.dataset.argitu)]===x.a;
  el.querySelectorAll('[data-argitu]').forEach(a=>a.setAttribute('aria-pressed',String(a===b)));
  const out=el.querySelector('.ar-feedback');out.classList.toggle('ar-miss',!ok);
  out.innerHTML=ok?'<b>Ongi.</b> '+esc(x.reason):'<b>Begiratu berriro.</b> '+esc(x.reason);
  const details=el.querySelector('.ar-key');details.open=false;
  details.querySelector('summary').textContent='Ikusi eredu osoa';
  details.querySelector('p:last-child').hidden=true;
 });
 return {examples,pages,byId,target,panel,reference};
}
