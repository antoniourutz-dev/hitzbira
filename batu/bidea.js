'use strict';
// Only independent, delayed retrieval advances an interval. Keep evidence
// separate from the (self-assessed) writing and from the legacy score.
const HBBidea=(()=>{
 const wait=[0,1,3,7,14,30];
 function observe(prev,q,ok,day,hint=false,skip=false){
  if(q.self||q.modelOnly)return prev;
  const s={stage:0,miss:0,help:0,hits:0,tries:0,...prev,last:day,item:q.id};
  s.tries++;
  if(!ok||hint||skip){
   if(skip||hint)s.help++;
   if(!ok&&!skip)s.miss++;
   s.stage=0;s.due=day;s.lastHelp=skip||hint;
  }else{
   s.hits++;
   if(!s.stage||day>=s.due){
    s.stage=Math.min(5,s.stage+1);
    s.due=day+wait[s.stage];
   }
  }
  return s;
 }
 function rank(rows,progress,day,done){
  return rows.map((r,i)=>{
   const s=progress[r.id],due=s&&s.due<=day,unseen=!s&&!done[r.id];
   const group=due?!s.stage?0:1:s?.page&&!s.complete?2:unseen?3:!s?.complete?4:5;
   return {r,i,s,group};
  }).sort((a,b)=>a.group-b.group ||
    (a.group===0?(b.s.miss-a.s.miss):0)||
    ((a.s?.due??0)-(b.s?.due??0))||a.i-b.i);
 }
 function extra(B,r){
  const [,line,wrong,why]=HBLanak.ariketak.find(x=>x[0]===r.id);
  const slot=line.match(/\[([^\]]+)\]/);
  return B.choice('berri.'+r.id,line.replace(slot[0],'_____'),slot[1],[wrong],why,
    {type:'grammar',lesson:r.id,name:r.title,help:r.desc});
 }
 return {observe,rank,extra};
})();
function createHBBidea({recovery,B,D,g,db,store,cloud,canSave,today,finish,link,btn,show,back,esc,root,I,go,quiz,say,parse,readPlan}){
 const key='sustrai-ibilbidea-v1', data=parse(store.getItem(key),{}), skills=data.skills??={}, pages=data.pages??={};
 const el=id=>document.getElementById(id);
 const books=new Map(g.books.map(r=>[r.id,r]));
 const write=(k,v)=>{
  if(!canSave)return false;
  const raw=JSON.stringify(v);store.setItem(k,raw);
  if(store.getItem(k)!==raw){say('Ezin izan da gorde.');return false}return true;
 };
 const save=()=>write(key,data);
 const text=t=>esc(String(t??'').replaceAll('*',''));
 const read=k=>parse(store.getItem(k),{});
 const nums=n=>String(n).padStart(2,'0');
 const cover=lv=>HBLanak.testuak[lv];
 const skill=r=>skills[r.id]||{};
 const rank=()=>HBBidea.rank(g.track(db.lv),skills,today(),db.gram.done);
 const bar=(n,max)=>'<progress aria-label="Aurrerapena" max="'+max+'" value="'+n+'"></progress>';
 const rail=(...content)=>'<div class="rail">'+content.join('')+'</div>';
 const label=t=>'<div class="eyebrow">'+esc(t)+'</div>';
 const card=(url,tag,title,body)=>link(url,'<b>'+esc(tag)+'</b><span><strong>'+esc(title)+'</strong><small>'+esc(body)+'</small></span>'+I('arrow',18),'wb-card');
 const msg=s=>!s.tries?'Hasteko':!s.stage?s.lastHelp?'Saiatu pistarik gabe':'Berriro landu':s.due<=today()?'Gogoratu gaur':(s.due-today())+' egun barru';
 function observe(q,ok,hint,skip,session){
  if(!books.has(q.lesson)||q.self||q.modelOnly)return;
  const blocked=session.pendingSkills??=new Set();
  const prev=skills[q.lesson];
  const s=skills[q.lesson]=HBBidea.observe(prev,q,ok,today(),hint,skip);
  if(!ok||hint||skip)blocked.add(q.lesson);
  if(blocked.has(q.lesson)){s.stage=0;s.due=today()}
  if(session.opts.unit===q.lesson){
   s.page=true;s.seen=[...new Set([...(s.seen||[]),q.id])];
   if(s.seen.length===6){s.drill=true;s.complete=!!pages[q.lesson]}
  }
  save();
 }
 // Previously recorded mistakes are useful even on the first visit.
 for(const x of Object.values(db.reviews)){
  const id=x.card?.lesson;
  if(books.has(id)&&!skills[id]&&!x.stage)skills[id]={miss:x.errors,tries:x.errors,stage:0,due:x.due,last:x.last,item:x.card.id};
 }
 function reason({s,r,group}){
  if(group===0)return (s.lastHelp?'Pista behar izan zenuen edo erantzuna irekita utzi zenuen.':s.miss+' huts egin dituzu gai honetan.')+' Saiatu beste adibide batekin.';
  if(group===1)return 'Berrikusteko eguna iritsi da. Gogoratzen al duzu laguntzarik gabe?';
  if(group===2)return 'Unitatea hasita daukazu. Jarraitu utzitako lekutik.';
  if(group===3)return 'Oraindik landu gabeko gaia zure mailan. '+r.task;
  if(group===4)return 'Osatu ariketak eta idatzi zure adibidea.';
  return 'Unitate guztiak egin dituzu. Probatu testu oso batekin.';
 }
 function headline(x){
  const {r,group}=x;
  return group===5?cover(db.lv)[0]:r.title;
 }
 function jump(x,cls='primary'){
  if(x.group<=1)return btn('wbRecall','Gogoratu'+I('repeat',16),cls,x.r.id);
  return link(x.group===5?'#testua/'+db.lv:'#unitatea/'+x.r.id,'Jarraitu'+I('arrow',17),cls);
 }
 function banner(){
  const x=rank()[0];
  return '<section class="wb-banner"><div>'+label('Nire ibilbidea · '+db.lv)+'<h2>'+esc(headline(x))+'</h2><p>'+esc(reason(x))+'</p></div>'+rail(x.group===0?link('#sendotu/'+x.r.id,'Landu akatsa'+I('arrow',15),'primary'):jump(x),link('#bidea','Nire plana'),link('#lanak',I('practice',16)+'Lan-koadernoak','plain'))+'</section>';
 }
 const codes={'AD-LAG':'Aditz laguntzailea',DEK:'Deklinabidea',LOK:'Lokailuak',ORT:'Ortografia',LEX:'Lexikoa',SIN:'Sintaxia',KOH:'Kohesioa',ERREG:'Erregistroa',PUNT:'Puntuazioa',KALK:'Kalkoak'};
 function corrections(docs){
  const done=read('sustrai-tailerra-practice'),hits={};
  const topics={'AD-LAG':'nor-nori-nork',DEK:'nori',LOK:'beste',ORT:'ortografia',LEX:'ardura',SIN:'osagarriak',KOH:'kohesioa',ERREG:'estiloa',PUNT:'komak',KALK:'norentzat'};
  for(const d of docs)for(const m of d.marks||[])if(Object.hasOwn(codes,m.code))hits[m.code]=(hits[m.code]||0)+1;
  return Object.keys(hits).sort((a,b)=>(hits[b]-(done[b]||0))-(hits[a]-(done[a]||0))).slice(0,3).map(c=>card('/idazlanak/tailerra/?praktika='+c,'✎',codes[c],hits[c]+' marka idazlanetan · '+(done[c]||0)+' praktika eginda')+link('#sendotu/'+topics[c],'Lotutako adibidea · '+codes[c]+I('arrow',15),'back')).join('');
 }
 async function returned(){
  const node=el('wb-feedback'),uid=cloud.user()?.id;
  const own=(cloud.studyKeys?.()||[]).filter(k=>k.startsWith('sustrai-tailerra-doc-')).map(read).filter(d=>!d.sent);
  node.innerHTML=corrections(own);
  if(!uid)return;
  try{
   const {data:rows,error}=await cloud.client().from('sr_tailerra').select('marks').eq('owner_id',uid).eq('status','itzulita').order('created_at',{ascending:false}).limit(30);
   if(error)throw error;
   node.innerHTML=corrections([...rows,...own]);
  }catch{node.innerHTML+=link('/idazlanak/tailerra/','Ezin izan dira zuzenketak kargatu. Ireki tailerra.','back')}
 }
 function other(){
  const hard=read('sustrai-adizkiak-v1').hard?.length||0;
  const hari=g.sakon.hari.rows.filter(t=>t.lv===db.lv&&db.gram.hari?.[t.id]===-1);
  const reviews=Object.values(db.reviews).filter(x=>x.due<=today()&&!books.has(x.card?.lesson)&&!x.card?.hari).sort((a,b)=>b.errors-a.errors);
  return (hard?card('/baliabideak/?praktika=1','↻','Aditzak',hard+' adizki berrikusteko'):'')+
   (hari.length?card('#ariketak/'+hari[0].ref,'↻',hari[0].title,hari.length+' ariketa berrikusteko · '+db.lv):'')+
   (reviews.length?card('#review','↻',reviews[0].card.name||'Beste ariketak',reviews.length+' ariketa berrikusteko'):'');
 }
 // A short, mixed problem set. Only local, level-matched question banks
 // are used on paper. Never send a saved answer or a private text to print.
 function packet(){
  const due=rank().filter(x=>x.group<=1);
  const known=new Map([...g.lab.rows,...g.sakon.rows].map(r=>[r.id,r]));
  const pool=due.map(({r,s})=>{
   const variants=all(r).filter(q=>q.id!==s.item);
   const fresh=variants.find(q=>!db.seen.includes(q.id))||variants[(s.tries||0)%variants.length];
   return {q:fresh,r,urgent:s.stage===0,miss:s.miss||0};
  });
  const hari=g.sakon.hari.rows.filter(t=>t.lv===db.lv&&db.gram.hari?.[t.id]===-1&&t.type==='pick');
  for(const t of hari)pool.push({q:g.sakon.hari.task(t),urgent:true,miss:db.reviews[t.id]?.errors||1});
  for(const x of Object.values(db.reviews)){
   const q=x.card;
   if(x.due>today()||!q?.id||q.remote||q.self||q.modelOnly||q.hari)continue;
   const r=known.get(q.lesson);
   if(r?.level!==db.lv&&!q.id.startsWith('ulertu.'+db.lv+'.'))continue;
   pool.push({q:B.again(q),urgent:!x.stage,miss:x.errors});
  }
  const picked=new Set();
  return pool.sort((a,b)=>Number(b.urgent)-Number(a.urgent)||b.miss-a.miss).filter(({q})=>{
   const k=q.lesson||q.id;
   if(picked.has(k))return false;
   picked.add(k);return true;
  }).slice(0,db.minutes===5?3:db.minutes===15?6:10);
 }
 function packetCard(){
  const list=packet();if(!list.length)return '';
  const count=list.length;
  return '<section class="wb-panel">'+label('Nire errepasoa · '+db.lv)+'<h2>'+count+' ariketa niretzat</h2><p>Hutsak, pistak eta gaur berrikusi beharrekoak. Lehenik, saiatu laguntzarik gabe.</p>'+
   '<ol class="wb-topics">'+list.map(({q})=>'<li>'+esc(q.name||q.prompt)+'</li>').join('')+'</ol>'+
   rail(btn('wbMix','Landu batera'+I('arrow',15),'primary'),btn('wbPersonal','Inprimatu'))+'</section>';
 }
 function mixed(){
  const list=packet();if(!list.length)return dashboard();
  quiz(list.map(x=>x.q),db.lv+' · Nire errepasoa',{task:'review',path:true,return:'bidea',continue:()=>go('testua/'+db.lv)});
 }
 function printMix(){
  const list=packet();if(!list.length)return;
  const intro='<h2>HitzBira · '+db.lv+' · Nire errepasoa</h2><p>Izena ____________________　 Data ______________</p>';
  const items=list.map(({q},i)=>'<section><h3>'+nums(i+1)+' · '+esc(q.name)+'</h3><p>'+esc(q.context||'')+'</p><p>'+esc(q.prompt)+'</p><p>'+esc((q.options||[]).join('　/　'))+'</p><hr></section>').join('');
  const key=list.map(({q},i)=>'<section><h3>'+nums(i+1)+' · '+esc(q.answer)+'</h3><p>'+esc(q.why)+'</p></section>').join('');
  printSheet('<article>'+intro+items+'<h3>Aukeratu zailena. Azaldu zure hitzekin eta eman beste adibide bat.</h3><hr><hr><hr></article><article><h2>Erantzunak eta arrazoiak</h2>'+key+'</article>');
 }
 function printSheet(body){
  const sheet=document.createElement('section');sheet.id='wb-paper';sheet.innerHTML=body;
  document.body.append(sheet);try{window.print()}finally{sheet.remove()}
 }
 function dashboard(){
  const a=rank(),lv=db.lv,seen=a.filter(x=>x.s?.tries).length,trained=a.filter(x=>x.s?.stage>=2).length;
  const next=a.filter(x=>x.group!==5).slice(0,db.minutes===5?1:db.minutes===15?3:5);
  const goal=readPlan().prefs.focus;
  const output=goal==='speaking'?['#talk','Mintzamena','Erabili gaurko egitura ahoz.']:goal==='writing'?['/idazlanak/tailerra/?gaiak='+lv,'Idazlan Tailerra','Sartu gaurko bi egitura zirriborroan.']:['#testua/'+lv,cover(lv)[0],'Irakurri, ondorioak atera eta idatzi beste egoera batean.'];
  show('<section class="wb">'+back('home','Gaur')+'<div class="row"><h1>Nire ibilbidea</h1>'+btn('levels',lv+' · '+db.minutes+' min '+I('down',15))+'</div>'+
   '<div class="wb-split"><div class="wb-flow">'+recovery.block()+label('Gaur · '+lv)+'<h2>'+(next.length?'Landu hurrenez hurren':'Testua osatzeko unea')+'</h2>'+
   next.map((x,i)=>'<article class="wb-step"><b>'+nums(i+1)+'</b><div><h3>'+esc(headline(x))+'</h3><p>'+esc(reason(x))+'</p>'+rail(jump(x,i?'soft tiny':'primary'),x.group<2?link('#unitatea/'+x.r.id,'Ikusi araua','plain tiny'):'')+'</div></article>').join('')+
   card(output[0],'✎',output[1],output[2])+'</div><aside><section class="wb-panel">'+label('Nire aurrerapena')+'<h2>'+seen+' / 12 gai</h2>'+bar(seen,12)+'<p>'+trained+' gai gogoratu dituzu egun desberdinetan, laguntzarik gabe.</p>'+rail(btn('wbTest','6 galderako abiapuntua'),link('#lanak/'+lv,lv+' · Koadernoa','primary'))+
   '<details><summary>Nola aldatzen da plana?</summary><p>Lehenik, hutsak eta pistarekin egindakoak. Gero, oroimena eta gai berriak. Laguntzarik gabe asmatuz gero, 1, 3, 7, 14 eta 30 egunera itzuliko da gaia. Egun berean errepikatzeak ez du tartea luzatuko. Idazlan irekiak zuk edo irakasleak berrikusiko dituzue.</p></details></section>'+
   packetCard()+'<div class="wb-flow" id="wb-feedback"></div><div class="wb-flow">'+other()+card('#lanak','A–C','Lan-koadernoak','A1etik C2ra · Ariketak eta erantzun-orriak')+card('#egiturak','C','Esapideak testuan','Idatziz eta ahoz · C1 eta C2')+'</div></aside></div>'+
   '<h2>Gaiz gai</h2><div class="wb-list">'+a.map(({r,s={}})=>card('#unitatea/'+r.id,nums(r.pos+1),r.title,msg(s)+(s.tries?' · '+(s.miss||0)+' huts · '+(s.help||0)+' laguntza':''))).join('')+'</div></section>');
  returned();
 }
 function book(requested){
  const lv=D.levels.includes(requested)?requested:db.lv;
  const rows=g.track(lv),count=rows.filter(r=>skill(r).complete).length;
  const more=g.sakon.hari.books.filter(b=>b.lv===lv);
  const title=cover(lv)[0];
  show('<section class="wb">'+back('bidea','Nire ibilbidea')+'<h1>Lan-koadernoak</h1><nav aria-label="Koadernoa aukeratu" class="wb-covers">'+
   D.levels.map((v,i)=>'<a href="#lanak/'+v+'" '+(v===lv?'aria-current="page"':'')+'><span>'+nums(i+1)+'　/　'+v+'</span><strong>'+esc(cover(v)[0])+'</strong><small>'+g.track(v).filter(r=>skill(r).complete).length+' / 12</small></a>').join('')+'</nav>'+
   '<div class="wb-banner"><div>'+label(lv+' · '+count+' / 12 unitate')+'<h2>'+esc(title)+'</h2><p>Irakurri egoera. Landu unitateak eta idatzi zure bertsioa.</p></div>'+
   rail(link('#orriak/'+lv,'Ariketa-orriak','primary'),link('#testua/'+lv,'Ireki testua'+I('arrow',16),'primary'),link('#sorta/'+lv,'Ariketa-koadernoa','soft'),btn('wbPrint','Inprimatu koadernoa','soft',lv))+'</div>'+
   '<div class="wb-list">'+rows.map((r,i)=>card('#unitatea/'+r.id,nums(i+1),r.title,(skill(r).complete?'✓ Eginda · ':'')+msg(skill(r)))).join('')+'</div>'+
   '<h2>Sakondu</h2><div class="wb-list">'+more.map(b=>card('#ariketak/'+b.num,b.num,b.theme,b.list.length+' ariketa · '+b.extra.length+' berridazketa')).join('')+
   card('#lib/'+lv,lv,'Gramatika','Adibideak, fitxak eta salbuespenak')+card('#hitzak','H','Hitzak testuan','Hiztegia eta erabilera')+card('#aditzak','N','Aditzak testuan','Esanahia, kasua eta laguntzailea')+
   (lv[0]==='C'?card('#egiturak','C','Esapideak testuan','Ahozko eta idatzizko ereduak'):'')+
   (lv==='B2'?card('/gramatika/ibilbidea/','B2','Gramatika ibilbidea','Egoerak eta aukerak'):'')+'</div></section>');
 }
 const all=r=>[...g.questions(r),...g.variants(r),HBBidea.extra(B,r)];
 function recall(id){
  const r=books.get(id);if(!r)return;
  const s=skill(r),pool=all(r).filter(q=>q.id!==s.item);
  const q=pool.find(q=>!db.seen.includes(q.id))||pool[(s.tries||0)%pool.length];
  quiz([q],r.title,{return:'bidea',task:'review',path:true,continue:()=>go('unitatea/'+r.id)});
 }
 function test(){
  const rows=g.track(db.lv),n=data[db.lv]||0;
  const picks=rows.slice(n%2*6,n%2*6+6);
  const items=picks.map(r=>all(r)[[5,0,2,3,4][Math.floor(n/2)%5]]);
  quiz(items,db.lv+' · Abiapuntua',{return:'bidea',test:true,task:'grammar',path:true,onEnd:()=>{data[db.lv]=n+1;save()},continue:()=>go('bidea')});
 }
 function train(id){
  const r=books.get(id);if(!r)return;
  const items=all(r),s=skill(r);
  const first=items.filter(q=>!(s.seen||[]).includes(q.id));
  quiz(first.length?first:items,r.title,{task:'grammar',return:'unitatea/'+id,path:true,unit:id,
   onEnd:()=>{const p=skills[id];p.drill=true;p.complete=!!pages[id];save()},continue:()=>go('idatzi/'+id)});
 }
 function unit(id){
  const r=books.get(id);if(!r)return book();
  const s=skill(r),v=g.track(r.level)[r.pos+1],n=s.seen?.length||0;
  const related=g.sakon.rows.filter(x=>x.level===r.level&&x.unit.startsWith(r.unit.split('.').slice(0,2).join('.')+'.')).slice(0,2);
  show('<section class="wb focus">'+back('lanak/'+r.level,r.level+' · Lan-koadernoa')+'<div class="wb-panel">'+label(r.level+' · '+nums(r.pos+1)+' / 12 · '+msg(s))+
   '<h1>'+esc(r.title)+'</h1><p>'+text(r.desc)+'</p><div class="wb-contrast">'+[r.a,r.b].map((t,i)=>'<div>'+label(i?'B':'A')+'<p>'+esc(t).replace(/\*([^*]+)\*/g,'<mark>$1</mark>')+'</p></div>').join('')+'</div>'+
   '<p>'+text(r.note)+'</p>'+rail(link('#fitxa/'+r.id,'Azalpen osoa','back'),btn('wbRecall','Galdera bakarra','soft tiny',id),link('#sendotu/'+id,'Landu pausoz pauso','soft tiny'))+'</div>'+
   '<section class="wb-panel">'+label('01 · Aukeratu, osatu eta bereizi')+'<h2>Ariketak · '+n+' / 6</h2>'+bar(n,6)+rail(link('#orria/u-'+id,'Seiak batera','primary'),btn('wbTrain',(n===6?'Berriro egin':n?'Jarraitu':'Hasi')+I('arrow',16),'primary',id),btn('wbSheet','Inprimatu unitatea','soft',id))+
   '<hr>'+label('02 · Idatzi')+'<h2>'+text(r.task)+'</h2>'+rail(link('#idatzi/'+id,pages[id]?'Berrikusi nire adibidea':'Idatzi eta alderatu','soft'),v?link('#unitatea/'+v.id,'Hurrengo unitatea'+I('arrow',15),'plain'):link('#testua/'+r.level,'Amaierako lana','plain'))+'</section>'+
   related.map(x=>card('#fitxa/'+x.id,x.unit,x.title,'Gehiago jakiteko')).join('')+'</section>');
 }
 function reading(lv){
  if(!D.levels.includes(lv))return book();
  const [title,context,task]=cover(lv);
  show('<section class="wb focus">'+back('lanak/'+lv,lv+' · Koadernoa')+'<section class="wb-panel">'+label(lv+' · Testutik idazmenera')+'<h1>'+esc(title)+'</h1><p class="wb-reading">'+esc(context)+'</p>'+
    rail(btn('wbRead','Ulermena · 3 galdera'+I('arrow',16),'primary',lv),link('#lanak/'+lv,'Landu arauak'))+'<hr><h2>Zure txanda</h2><p>'+esc(task)+'</p>'+link('#idatzi/'+lv,pages[lv]?'Ireki nire testua':'Idatzi nire bertsioa')+'</section></section>');
 }
 function comprehension(lv){
  const [title,context]=cover(lv);
  const items=HBLanak.ulermena[lv].map(([prompt,answer,x,why],i)=>B.choice('ulertu.'+lv+'.'+i,prompt,answer,[x],why,{name:title,context,type:'reading'}));
  quiz(items,title,{task:'reading',return:'testua/'+lv,path:true,continue:()=>go('idatzi/'+lv)});
 }
 function paper(rows){
  const lv=rows[0].level,[title,body,task]=cover(lv);
  const qs=rows.map(r=>all(r)),more=rows.length>1;
  const contents=(more?'<article><h1>HitzBira · '+lv+' — '+esc(title)+'</h1><p>'+esc(body)+'</p>'+HBLanak.ulermena[lv].map(([q])=>'<p>'+esc(q)+'</p><hr>').join('')+'<p>'+esc(task)+'</p></article>':'')+
    rows.map((r,i)=>'<article><b>HitzBira · '+lv+' / '+nums(r.pos+1)+'　　 Izena ____________________</b><h2>'+esc(r.title)+'</h2>'+qs[i].map((q,j)=>'<p><b>'+(j+1)+'.</b> '+esc(q.context||'')+' '+esc(q.prompt)+'<br>'+esc(q.options?.join('　/　')||'')+'</p>').join('')+'<h3>'+esc(r.task)+'</h3><hr><hr><hr></article>').join('')+
    '<article><h2>Erantzunak · '+lv+'</h2>'+(more?HBLanak.ulermena[lv].map(a=>esc(a[1])).join(' / '):'')+rows.map((r,i)=>'<section><h3>'+nums(r.pos+1)+' · '+esc(r.title)+'</h3>'+qs[i].map((q,j)=>(j+1)+'. '+esc(q.answer)).join('　')+'<p>'+esc(qs[i].at(-1).why)+'</p></section>').join('')+'</article>';
  printSheet(contents);
 }
 function compose(id){
  const r=books.get(id),lv=r?.level||id;if(!D.levels.includes(lv))return book();
  const [title,,task,model,check]=r?[r.title,'',r.task,r.a+'\n'+r.b,r.note]:cover(lv);
  writer({id,title,task,model,check,where:r?'unitatea/'+id:'testua/'+lv,next:r?g.track(lv)[r.pos+1]:null});
 }
 function writer({id,title,task,model,check,where,next}){
  const k='sustrai-ibilbidea-testua-'+id;
  const old=read(k);
  show('<section class="wb focus">'+back(where,'Itzuli')+'<section class="wb-panel">'+label('Idatzi · Alderatu · Berridatzi')+'<h1>'+esc(title)+'</h1><label for="wb-text">'+text(task)+'</label>'+
    '<textarea id="wb-text" maxlength="6000" rows="7">'+esc(old.body||'')+'</textarea><small role="status" id="wb-save">'+(canSave?'':'Irakurtzeko soilik. Ezingo dira aldaketak gorde.')+'</small>'+
    rail('<button class="primary" id="wb-look">Alderatu ereduarekin</button>','<button class="soft" id="wb-copy">Jarraitu tailerrean</button>')+
    '<section id="wb-model" hidden><p class="wb-reading">'+text(model)+'</p><p>'+text(check)+'</p><p>Begiratu nork egin duen zer, nori eta noiz. Aldatu xehetasun bat eta berrirakurri ozen. Zuk ebaluatuko duzu testua.</p>'+
    rail('<button class="primary" id="wb-done">Berrikusi dut</button>',link('#bidea','Nire plana'),next?link('#unitatea/'+next.id,'Hurrengoa','plain'):'')+'</section></section></section>');
  const box=el('wb-text'),status=el('wb-save');
  const valid=()=>!!box.value.trim()||(box.focus(),say('Idatzi lehenengo zure erantzuna.'),false);
  box.oninput=()=>{
   if(write(k,{body:box.value}))status.textContent=B.words(box.value).length+' hitz · '+(cloud.user()?'Kontuan gordetzeko prest':'Gailuan gordeta');
   if(pages[id]){delete pages[id];if(skills[id])skills[id].complete=false;save()}
  };
  el('wb-look').onclick=()=>{if(valid()){el('wb-model').hidden=false;el('wb-model').scrollIntoView({block:'nearest'})}};
  el('wb-done').onclick=()=>{
   if(!valid())return;
   if(!pages[id])finish('note',title);
   pages[id]=today();if(skills[id])skills[id].complete=!!skills[id].drill;save();
   el('wb-done').textContent='✓ Berrikusita';status.textContent='Berrikusita · Autoebaluazioa';
  };
  el('wb-copy').onclick=async()=>{
   if(!valid())return;
   try{
    const code=crypto.randomUUID();
    sessionStorage.setItem('hb-writing-'+code,JSON.stringify({user:cloud.user()?.id||'guest',data:{title:title.slice(0,150),body:box.value,prompt:task,base:B.words(box.value).length}}));
    await cloud.flush();location.assign('/idazlanak/tailerra/?kopia='+code);
   }catch{say('Ezin izan da kopia ireki. Kopiatu testua eskuz.')}
  };
 }
 const sources={
  egiturak:['Esapideak testuan','egitura_sarrerak','id,familia,eredua,funtzioa,noiz_zertarako,joskera,idazmen_adibidea,ahozko_adibidea,transferentzia_agindua',
   q=>q.eq('argitaratzeko_prest',true).eq('eduki_egoera','published'),
   r=>[r.familia,r.eredua,r.funtzioa,r.transferentzia_agindua||'Idatzi zure iritzia. Gero, moldatu esaldia lagun bati ahoz esateko.',[r.idazmen_adibidea,r.ahozko_adibidea].filter(Boolean).join('\n'),[r.noiz_zertarako,r.joskera].filter(Boolean).join(' · ')]],
  aditzak:['Aditzak testuan','aditz_adierak','id,aditza,definizioa_eu,erregimena_laguntzailea,kasu_eredua,adibidea_eu',q=>q,
   r=>[r.erregimena_laguntzailea,r.aditza,r.definizioa_eu,'Erabili «'+r.aditza+'» aditzaren adiera hau esaldi batean. Ondoren, aldatu pertsona edo denbora eta egokitu laguntzailea.',r.adibidea_eu,[r.erregimena_laguntzailea,r.kasu_eredua].filter(Boolean).join(' · ')]],
  hitzak:['Hitzak testuan','lexiko_sarrerak','id,lema,kategoria,definizio_didaktikoa_eu,erabilera_joskera,adibide_originala_eu',q=>q.eq('berrikusi_behar_da',false),
   r=>[r.kategoria,r.lema,r.definizio_didaktikoa_eu,'Erabili «'+r.lema+'» testuinguru berri batean. Berridatzi esaldia hitz hori erabili gabe, esanahiari eutsiz.',r.adibide_originala_eu,r.erabilera_joskera]]
 };
 const cache=new Map(),filters={},pending=new Map();
 // Reuse the published, access-controlled exercise banks. Requests are shared
 // with their original pages and are never made by the landing page.
 async function sourceItems(name){
  if(cache.has(name))return cache.get(name);
  if(pending.has(name))return pending.get(name);
  const [,table,cols,filter,shape]=sources[name];
  const job=(async()=>{
    const rows=[];
    for(let i=0;i<5000;i+=500){
     const {data:list,error}=await filter(cloud.client().from(table).select(cols)).order('id').range(i,i+499);
     if(error||!list)throw error;
     rows.push(...list);if(list.length<500)break;
    }
    const items=rows.map(r=>[name+'-'+r.id,...shape(r)]).filter(a=>a[2]&&a[3]&&a[5]).sort((a,b)=>a[2].localeCompare(b[2],'eu'));
    if(!items.length)throw Error();
    cache.set(name,items);
    return items;
  })();
  pending.set(name,job);
  try{return await job}finally{pending.delete(name)}
 }
 async function vocabulary(){
  const names=Object.keys(sources),batches=await Promise.allSettled(names.map(sourceItems));
  return {partial:batches.some(b=>b.status==='rejected'),rows:batches.flatMap((b,i)=>b.status==='fulfilled'?b.value.map(([id,category,title,info])=>({
   url:'#'+names[i]+'/'+encodeURIComponent(id),type:names[i],title,info,category
  })):[])};
 }
 async function catalogue(name,arg=''){
  const [title]=sources[name];
  show('<section class="wb">'+back('lanak','Lan-koadernoak')+'<h1>'+title+'</h1>'+rail(...Object.keys(sources).map(v=>link('#'+v,sources[v][0],v===name?'primary tiny':'soft tiny'))) +
   '<section id="wb-data" class="wb-panel"><p role="status">Materiala kargatzen…</p></section></section>');
  const host=el('wb-data');
  try{await sourceItems(name)}catch{
   if(host.isConnected)host.innerHTML='<p>Ezin izan dugu materiala kargatu. Egiaztatu konexioa eta sarbidea.</p>'+rail(link('#'+name,'Saiatu berriro'),link('#lanak','Tokiko ariketak'));return;
  }
  if(!host.isConnected)return;
  const items=cache.get(name),f=filters[name]??={q:'',cat:'',count:12};
  if(arg){
   const item=items.find(r=>encodeURIComponent(r[0])===arg);
   if(item)return openItem(item[0]);
   say('Ez da sarrera aurkitu. Bilatu zerrendan.');
  }
  const groups=[...new Set(items.map(x=>x[1]).filter(Boolean))].sort();
  host.innerHTML='<p>Hautatu egoera bat, idatzi zure adibidea eta alderatu ereduarekin.</p><div class="wb-search"><label>Bilatu<input id="wb-q" type="search" value="'+esc(f.q)+'"></label><label>Multzoa<select id="wb-cat"><option value="">Guztiak</option>'+groups.map(v=>'<option '+(v===f.cat?'selected':'')+'>'+esc(v)+'</option>').join('')+'</select></label></div><p role="status" id="wb-total"></p><div class="wb-list" id="wb-list"></div><button class="soft" id="wb-more">Gehiago</button>';
  function render(){
   const matches=items.filter(a=>(!f.cat||a[1]===f.cat)&&B.norm(a.slice(1).join(' ')).includes(B.norm(f.q)));
   el('wb-total').textContent=matches.length+' emaitza · '+matches.filter(a=>pages[a[0]]).length+' berrikusita';
   el('wb-list').innerHTML=matches.slice(0,f.count).map(([id,cat,title,desc])=>btn('wbOpen',label((pages[id]?'✓ ':'')+(cat||''))+'<strong>'+esc(title)+'</strong><span>'+esc(desc)+'</span>','wb-entry',id)).join('');
   el('wb-more').hidden=matches.length<=f.count;
  }
  el('wb-more').onclick=()=>{f.count+=12;render()};
  el('wb-cat').onchange=e=>{f.cat=e.target.value;f.count=12;render()};
  el('wb-q').oninput=e=>{f.q=e.target.value;f.count=12;render()};
  render();
 }
 function openItem(id){
  const where=id.split('-')[0],r=cache.get(where)?.find(a=>a[0]===id);if(!r)return;
  const [,cat,title,desc,task,model,check]=r;
  writer({id,title,task:desc+'\n\n'+task,model,check,where});
 }
 function after(z){
  if(z.opts.diagnostic)return '';
  const errors=z.errors.filter(q=>books.has(q.lesson));
  if(!z.opts.path&&!errors.length)return '';
  const r=books.get(errors[0]?.lesson);
  const rec=r?link('#unitatea/'+r.id,esc(r.title),'soft'):'';
  return '<div class="wb-follow">'+label('Nire ibilbidea')+rail(rec,link('#bidea','Ikusi hurrengo urratsa'+I('arrow',15),'back'))+'</div>';
 }
 return {observe,dashboard,banner,after,book,unit,reading,compose,catalogue,vocabulary,
  actions:{wbMix:mixed,wbPersonal:printMix,wbTrain:train,wbRecall:recall,wbTest:test,wbPrint:lv=>paper(g.track(lv)),wbSheet:id=>paper([books.get(id)]),wbRead:comprehension,wbOpen:openItem}};
}
