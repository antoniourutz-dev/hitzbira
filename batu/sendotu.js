'use strict';
// An observed choice is evidence about the response, not a diagnosis of the person.
// Persist only curriculum references, outcome counts, self-reports and dates.
const HBSendotu=(()=>{
 function catalogue(g){
  const map=new Map(g.books.map(r=>[r.id,{...r,c:HBKontrasteak.get(r.id)}]));
  for(const [id,level,title,desc,a,b,note,exercise,bad,reason,story,question,answer,wrong,why,oral,task,transfer] of HBTailerrak)
   map.set(id,{id,level,title,desc,a,b,note,exercise,wrong:[bad],task,extra:true,c:{a:reason,b:reason,story,question,answer,wrong,why,oral,transfer}});
  return map;
 }
 // Reuse the two independently authored examples from each reference card.
 // The learner first interprets a paired example, then reconstructs a different one.
 function extend(g,map){
  const pool=[...g.lab.rows,...g.sakon.rows];
  for(const [i,t] of pool.entries()){
   const [q1,q2]=t.kind===4?[g.lab.question(t),g.lab.transfer(t)]:g.questions(t);
   const other=pool.find((x,j)=>j>i%55&&x.level===t.level&&x.subject!==t.subject&&x.title!==t.title&&!t.desc.includes(x.title))||
    pool.find(x=>x.subject!==t.subject&&x.title!==t.title);
   const c={story:t.sample+'\n'+t.desc,question:'Zein da pasarte honen gaia?',answer:t.title,wrong:other.title,
    why:t.desc,oral:'Azaldu ikaskide bati zer gertatzen den adibidean. Eman beste adibide bat eta galdetu nola esango lukeen berak.',a:t.desc,b:t.desc};
   map.set(t.id,{...t,ref:true,c,first:q1,second:q2,a:t.sample,b:t.pair,note:t.desc,
    task:'Idatzi bi esaldi berri «'+t.title+'» gaia lantzeko. Aldatu egoera eta azaldu zer zaindu duzun.'});
  }
  return map;
 }
 const mark=(r,q,val,ok,hint,B)=>{
  if(q.self||q.modelOnly||ok&&!hint)return null;
  if(!B.clean(val))return {kind:'skip'};
  if(ok)return {kind:'help'};
  if(r.ref&&q.options?.length){
   if(q.id===r.first.id)return {kind:'example1'};
   if(q.id===r.second.id)return {kind:'example2'};
  }
  if(q.id==='go.'+r.id||q.id==='srule.'+r.id){
   const i=r.wrong.indexOf(val);
   if(i>=0)return {kind:i?'b':'a'};
  }
  if(q.id.startsWith('alda.')&&q.specific){
   const chosen=q.specific.findIndex(([v])=>v===val);
   return {kind:'meaning',chosen,asked:Number(q.id.split('.').pop())};
  }
  if(q.id==='berri.'+r.id)return {kind:'extra'};
  if(q.type==='reading'||q.type==='listening')return {kind:'reading'};
  if(!q.options?.length){
   const a=B.norm(q.answer),b=B.norm(val);
   if(a.replace(/[\s,.-]/g,'')===b.replace(/[\s,.-]/g,''))return {kind:'spacing'};
   const x=[...a],y=[...b];let pos=0;
   while(pos<x.length&&x[pos]===y[pos])pos++;
   if(x.length>3&&y.length>3&&pos>=3&&pos>=Math.min(x.length,y.length)-2)return {kind:'ending'};
  }
  return {kind:'form'};
 };
 function event(prev,signal,day){
  let s={...prev};
  if(!s.steps||s.steps.check){s.steps={};s.turn=(s.turn||0)+1;delete s.due;delete s.repeat;delete s.cause;delete s.fail}
  const k=signal.kind;
  s.signal=signal;s.day=day;
  s.counts={...s.counts,[k]:(s.counts?.[k]||0)+1};
  if(!['skip','help'].includes(k))s.errors=(s.errors||0)+1;
  else s.support=(s.support||0)+1;
  return s;
 }
 function sequence(s){
  const readFirst=s.cause==='meaning'||(!s.cause&&['reading','meaning'].includes(s.signal?.kind));
  return [...(readFirst?['read','rule']:['rule','read']),...(s.cause==='form'?['write','talk']:['talk','write']),'exit','check'];
 }
 function advance(state,step,pass,day,pts){
  const s={...state,steps:{...state.steps},day};
  if(step==='check'&&(!s.due||day<s.due))return state;
  if(sequence(s).find(x=>!s.steps[x])!==step)return state;
  if(pass){
   s.steps[step]=true;delete s.fail;
   if(pts!==undefined)s[step+'Score']=pts;
   if(step==='exit')s.due=day+1;
   if(step==='check')delete s.due;
  }else{
   s.fail=step;s.repeat=(s.repeat||0)+1;
   if(step==='exit'||step==='check'){
    delete s.steps.rule;delete s.steps.exit;delete s.due;
    if(step==='check')delete s.steps.read;
   }
  }
  return s;
 }
 function item(B,g,r,step,s){
  const c=r.c;
  const make=(prompt,answer,wrong,why,context='',type='grammar')=>B.choice('s'+step+'.'+r.id,prompt,answer,wrong,why,{name:r.title,context,type});
  if(step==='read')return make(c.question,c.answer,[c.wrong],c.why,c.story,'reading');
  if(r.ref){
   const q=step==='exit'?r.second:r.first;
   const independent=step==='check'||!q.options?.length;
   return {...q,id:'s'+step+'.'+r.id,lesson:undefined,help:undefined,
    options:independent?undefined:B.shuffle(q.options),
    prompt:independent?'Gogoratu fitxako eredu zehatza.\n'+q.prompt:q.prompt};
  }
  if(step==='rule'){
   const [slot,answer]=r.exercise.match(/\[([^\]]+)\]/);
   const q=make(r.exercise.replace(slot,'_____'),answer,r.wrong,r.note);
   q.specific=r.wrong.map((v,i)=>[v,c[i?'b':'a']+' '+r.note]);return q;
  }
  if(step==='check'&&!r.extra&&!r.ref){
   const variants=g.variants(r);
   const n=((s.signal?.asked??-1)+(s.turn||1)+(s.repeat||0))%variants.length;
   const source=variants[n===s.signal?.asked?(n+1)%variants.length:n];
   return {...source,id:'scheck.'+r.id,lesson:undefined,help:undefined};
  }
  if(step==='check'){
   const [slot,answer]=r.exercise.match(/\[([^\]]+)\]/);
   return {...make('Osatu laguntzarik gabe.\n'+r.exercise.replace(slot,'_____'),answer,[],r.note),options:undefined};
  }
  const [slot,answer,wrong]=c.transfer.match(/\[([^~]+)~([^\]]+)\]/);
  return make(c.transfer.replace(slot,'_____'),answer,[wrong],r.note);
 }
 return {catalogue,extend,mark,event,sequence,advance,item};
})();
function createHBSendotu({B,D,g,db,store,cloud,canSave,today,finish,link,btn,show,back,esc,root,I,go,quiz,say,parse,produce,allTexts,listenBtn,proof}){
 const P=HBSendotu,map=P.extend(g,P.catalogue(g)),key='sustrai-sendotu-v1-';
 const log=Object.assign({},...D.levels.map(l=>parse(store.getItem(key+l),{})));
 const $=id=>document.getElementById(id);
 const plain=s=>String(s||'').replaceAll('*','');
 const tag=s=>'<div class="eyebrow">'+esc(s)+'</div>';
 const rail=(...a)=>'<div class="rail">'+a.join('')+'</div>';
 const title={rule:'Gramatika',read:'Ulermena',talk:'Mintzamena',write:'Idazmena',exit:'Egoera berria',check:'Biharamuneko proba'};
 const causes={meaning:'Mezua beste era batera ulertu dut',rule:'Ez nekien zein arau erabili',form:'Idaztean nahastu naiz',memory:'Ez zait forma gogoratu'};
 const hints={meaning:'Irakurri egoera lehenik. Aurkitu erantzuna frogatzen duen esaldia.',rule:'Alderatu bi adibideak. Azaldu zer aldatzen den araua aplikatzean.',form:'Ahoz esan bi formak. Idatzi lehenengo, eta berrikusi hitzaren amaiera eta tarteak.',memory:'Estali eredua, gogoratu forma eta erabili beste adibide batean.'};
 const save=()=>{
  if(!canSave)return;
  for(const l of D.levels){
   const raw=JSON.stringify(Object.fromEntries(Object.entries(log).filter(([id])=>map.get(id)?.level===l)));
   if(raw==='{}'||store.getItem(key+l)===raw)continue;
   store.setItem(key+l,raw);if(store.getItem(key+l)!==raw)say('Ezin izan da aurrerapena gorde.');
  }
 };
 const get=r=>log[r.id]||{steps:{},day:today(),turn:1};
 const order=s=>P.sequence(s);
 const current=s=>order(s).find(k=>!s.steps[k]);
 const wait=s=>current(s)==='check'&&today()<s.due;
 const reason=(r,s)=>{
  const e=s.signal,c=r.c;
  if(!e)return r.desc;
  if(e.kind==='example1'||e.kind==='example2'){
   const q=e.kind==='example1'?r.first:r.second;
   return '«'+q.options.find(x=>x!==q.answer)+'» → «'+q.answer+'». '+q.why;
  }
  if(e.kind==='a'||e.kind==='b'){
   const bad=r.wrong[e.kind==='a'?0:1],good=r.exercise.match(/\[([^\]]+)\]/)[1];
   return '«'+bad+'» → «'+good+'». '+c[e.kind];
  }
  if(e.kind==='meaning'){
   const items=g.variants(r)[0].specific;
   const clue=n=>items[n]?.[1]?.split(' → ')[0]?.replace(/^Bai\. /,'');
   const variants=g.variants(r);
   return 'Zure aukerak beste galdera honi erantzuten dio: «'+(variants[e.chosen]?.prompt||clue(e.chosen))+'». Eskatutakoa: «'+variants[e.asked]?.prompt+'».';
  }
  if(e.kind==='extra')return HBBidea.extra(B,r).why;
  return ({reading:'Testuko aztarna berrikusi. Erantzuna aukeratu aurretik, zehaztu nor, zer eta noiz.',skip:'Erantzuna irekita geratu da. Ez dakigu oraindik zerk sortu duen zalantza.',help:'Pistarekin asmatu duzu. Probatu beste egoera bat laguntzarik gabe.',spacing:'Letren ordena bat dator. Begiratu hitzen banaketa eta puntuazioa.',ending:'Hasiera bat dator ereduarekin. Begiratu azken letrak eta atzizkia.',form:'Erantzuna ez dator bat ereduarekin. Egiaztatu zer adierazi nahi zenuen.'})[e.kind]||r.desc;
 };
 const related={
  A1:['non','erakusleak','ordua'],A2:['ohitura','galdegaia','norekin'],B1:['kausa','denbora','nor-nori-nork'],
  B2:['hipotesia','subjuntiboa','galdegaia-b2'],C1:['iruzkina','uste-eza','omen'],C2:['irismena','estiloa','ziurtasuna']
 };
 const guided=new Map(g.sakon.hari.rows.map(t=>[t.id,t]));
 function lookup(q){
  if(map.has(q.lesson))return map.get(q.lesson);
  const match=q.id?.match(/^ulertu\.(\w\d)\.(\d)$/);
  if(match)return map.get(related[match[1]]?.[+match[2]]);
  const ref=map.get(guided.get(q.id)?.guide);
  if(ref)return ref;
  return null;
 }
 function observe(q,val,ok,hint,z){
  if(z.opts.repair||q.self||q.modelOnly||q.remote||ok&&!hint)return;
  const r=lookup(q);if(!r)return;
  const signal=P.mark(r,q,val,ok,hint,B);if(!signal)return;
  log[r.id]=P.event(log[r.id],signal,today());save();
  z.repairIds??=new Set();z.repairIds.add(r.id);
  z.answers[z.answers.length-1].repair=r.id;
 }
 // Carry forward mistakes from previous releases without inferring a wrong option.
 for(const x of Object.values(db.reviews)){
  if(x.stage||!x.card||x.card.remote||x.card.self||x.card.modelOnly)continue;
  const r=lookup(x.card);
  if(r&&!log[r.id])log[r.id]={steps:{},turn:1,day:x.last,old:true};
 }
 function inline(z){
  const id=z.answers.at(-1)?.repair,r=map.get(id);
  if(!r)return '';
  return '<div class="sr-inline">'+tag('Zer gertatu da?')+'<p>'+esc(reason(r,get(r)))+'</p>'+link('#sendotu/'+id,'Landu pausoz pauso'+I('arrow',15),'back')+'</div>';
 }
 function summary(z){
  if(!z.repairIds?.size)return z.errors.length&&!z.opts.diagnostic?link('#sendotu','Aukeratu landu nahi duzun gaia','back'):'';
  return '<section class="sr-inline">'+tag('Zure zalantzak')+[...z.repairIds].map(id=>link('#sendotu/'+id,esc(map.get(id).title)+I('arrow',16),'back')).join('')+'</section>';
 }
 function list(lv=db.lv){
  return [...map.values()].filter(r=>(!lv||r.level===lv)&&log[r.id]&&current(get(r)))
   .sort((a,b)=>{const x=get(a),y=get(b);return Number(wait(x))-Number(wait(y))||Number(current(y)==='check')-Number(current(x)==='check')||(y.errors||0)-(x.errors||0)||y.day-x.day});
 }
 const status=s=>wait(s)?'Bihar · Laguntzarik gabe':title[current(s)]||'Eginda';
 const row=r=>link('#sendotu/'+r.id,'<span>'+esc(r.level)+'</span><div><strong>'+esc(r.title)+'</strong><small>'+esc(status(get(r)))+'</small></div>'+I('arrow',16),'sr-row');
 function block(){
  const todo=list();
  return '<section class="sr-panel">'+tag('Akatsak ulertu · '+db.lv)+'<h2>'+(todo.length?todo.length+' gai lantzeko':'Zalantzetatik ikasi')+'</h2>'+
   (todo.length?todo.slice(0,3).map(row).join(''):'<p>Hautatu zalantza bat eta landu irakurriz, hitz eginez eta idatziz.</p>')+
   rail(link('#sendotu','Nire zailtasunak'+I('arrow',15),'soft tiny'),link('#akatsak','Adibide gehiago','plain tiny'))+'</section>';
 }
 function overview(arg){
  const lv=D.levels.includes(arg)?arg:db.lv,todo=list(lv);
  const done=[...map.values()].filter(r=>r.level===lv&&get(r).steps.check);
  const special=[...map.values()].filter(r=>r.extra);
  show('<section class="wb sr">'+back('bidea','Nire ibilbidea')+'<h1>Akatsak ulertu</h1>'+rail(...D.levels.map(l=>link('#sendotu/'+l,l+(list(l).length?' · '+list(l).length:''),l===lv?'primary tiny':'soft tiny')))+
   '<div class="wb-split"><section class="wb-flow"><h2>Landu beharrekoak</h2>'+(todo.map(row).join('')||'<p>Ez dago gai irekirik maila honetan. Aukeratu zalantza bat behean.</p>')+
   (done.length?'<h2>Beste egun batean asmatuta</h2>'+done.map(row).join(''):'')+'</section><aside class="sr-panel">'+tag('Adibideetatik praktikara')+'<h2>Esaldiak konpondu</h2><p>Bilatu bi formen arteko aldea, defendatu zure aukera edo berridatzi testua.</p>'+rail(link('#akatsak','Akatsen bankua','primary'),link('#akatsak/ahoz','Ahozko erronkak'))+'</aside></div>'+
   '<h2>'+lv+' · Gaiz gai</h2><div class="wb-list">'+g.track(lv).map(row).join('')+'</div><h2>Ikasgelako ohiko zalantzak</h2><div class="wb-list">'+special.map(row).join('')+'</div></section>');
 }
 function page(id){
  const r=map.get(id);if(!r)return overview(id);
  const s=get(r),step=current(s),done=order(s).filter(k=>s.steps[k]).length;
  const paused=wait(s),why=s.cause?hints[s.cause]:s.old?'Lehenagoko ariketa batean zalantza izan zenuen. Ez dugu aukera zehatza gorde.':'Aukera batetik bakarrik ezin da arrazoia ziur jakin. Aukeratu zer gertatu zaizun.';
  const proof=step==='read'?r.c.story:step==='rule'?r.desc:step==='talk'?r.c.oral:step==='write'?r.task:step==='exit'?'Aplikatu ikasitakoa beste egoera batean. Saiatu eredua begiratu gabe.':paused?'Gaurko lana eginda. Itzuli bihar, oroimena beste adibide batekin probatzeko.':step?'Beste egun bat da. Saiatu laguntzarik gabe.':'Beste egun batean ere asmatu duzu. Jarraitu tartekako berrikuspenekin.';
  const name=step?title[step]:'Berreskuratuta';
  const review=s.steps.write?allTexts().findIndex(n=>n.repair===id):-1;
  show('<section class="wb sr">'+back('sendotu/'+r.level,'Akatsak ulertu')+'<div>'+tag(r.level+' · '+done+' / 6')+'<h1>'+esc(r.title)+'</h1></div><ol class="sr-track">'+order(s).map((k,i)=>'<li class="'+(s.steps[k]?'sr-done':k===step?'sr-active':'')+'" '+(k===step?'aria-current="step"':'')+'><b>'+(s.steps[k]?I('ok',15):i+1)+'</b>'+esc(title[k])+'</li>').join('')+'</ol>'+
   '<div class="wb-split"><section class="wb-flow"><article class="wb-panel">'+tag(paused?'Bihar':step?'Hurrengo urratsa':'Eginda')+'<h2>'+esc(name)+'</h2>'+
   (s.fail?'<p role="status" class="sr-alert">'+(s.fail==='check'||s.fail==='exit'?'Beste egoera batean zalantza sortu da. Itzuli araura. Ahozko eta idatzizko lana gordeta dago.':s.fail==='read'?'Bilatu testuan erantzuna frogatzen duen zatia. '+esc(r.c.why):esc(r.note))+'</p>':'')+
   '<p class="wb-reading">'+esc(proof)+'</p>'+(step==='read'?rail(listenBtn(r.c.story)):'')+
   (step==='rule'?'<div class="wb-contrast">'+[r.a,r.b].map(t=>'<div><p>'+esc(t).replace(/\*([^*]+)\*/g,'<mark>$1</mark>')+'</p></div>').join('')+'</div>':'')+
   rail(step&&!paused?btn('srStart',esc(name)+I('arrow',16),'primary',id):link('#bidea','Nire plana','primary'),review>=0?btn('studioCopy','Ireki testua tailerrean','soft',review):'')+
   ([s.talkScore,s.writeScore].some(n=>n!=null)?'<p class="meta">Autoebaluazioa · '+['talk','write'].filter(k=>s.steps[k]).map(k=>title[k]+' '+s[k+'Score']+'/3').join(' · ')+'</p>':'')+'</article>'+
   rail(r.ref?link('#fitxa/'+id,'Fitxa osoa','soft tiny'):!r.extra?link('#unitatea/'+id,'Koadernoa','soft tiny'):'',link('#akatsak/'+family(id),'Ariketa gehiago','soft tiny'),link('#bidea','Nire plana','plain tiny'))+
   '</section><aside class="wb-flow"><details class="sr-panel" '+(step&&!['check','exit'].includes(step)?'open':'')+'><summary>Zergatik?</summary><p>'+esc(reason(r,s))+'</p>'+
   '<p class="meta">'+(s.errors||0)+' huts · '+(s.support||0)+' laguntza edo erantzun gabe · '+(s.repeat||0)+' berriz saiatuta</p><p>'+esc(why)+'</p><div class="sr-causes">'+Object.entries(causes).map(([v,t])=>btn('srReason',t,s.cause===v?'primary tiny':'soft tiny',id+'|'+v)).join('')+'</div></details>'+
   '<p class="meta">Ahozko eta idatzizko lanak zeuk berrikusiko dituzu. Azken bi probetan laguntzarik gabe asmatu behar da.</p></aside></div></section>');
 }
 function choose(value){
  const [id,cause]=value.split('|'),r=map.get(id);
  if(!r||!Object.hasOwn(causes,cause))return;
  const s=get(r);
  if(!current(s))return say('Ibilbidea amaitu duzu.');
  s.cause=cause;log[id]=s;save();page(id);
 }
 function start(id){
  const r=map.get(id);if(!r)return;
  const s=get(r),step=current(s);if(!step||wait(s))return;
  log[id]=s;save();
  const back='sendotu/'+id;
  if(['talk','write'].includes(step)){
   const oral=step==='talk',duration=['15','20','30','45','60','75'][D.levels.indexOf(r.level)];
   const aim=oral?r.c.oral:r.task;
   const model=[plain(r.a),plain(r.b),r.c.story].join('\n');
   return produce({id:'repair-'+id+'-'+step,back,oral,textOnly:!oral,repair:id,tag:r.level+' · '+title[step],title:r.title,
    lead:oral?'Hitz egin '+duration+' segundo inguru. Grabatu edo esan ozen, eta gero entzun eta alderatu.':'Idatzi zure bertsioa. Aldatu pertsona, lekua edo egoera. Berrikusi eta zuzendu testua.',
    text:aim+'\n\n'+(oral?'Amaitu galdera batekin.':'Azaldu azken lerroan zergatik aukeratu duzun forma hori.'),
    model,checks:r.note,criteria:[oral?'Mezua ozen eman dut':'Nire adibidea idatzi dut','Bi formen arteko aldea zaindu dut',oral?'Amaieran galdera egin dut':'Nire aukera azaldu dut'],
    onDone:pts=>{log[id]=P.advance(s,step,true,today(),pts);save();go(back)}});
  }
  const q=P.item(B,g,r,step,s);
  quiz([q],title[step],{return:back,repair:true,task:step==='read'?'reading':'grammar',
   resolve:z=>{
    const pass=z.answers[0].ok&&!z.hinted;
    log[id]=P.advance(s,step,pass,today());save();
    if(step==='check'&&!r.extra&&!r.ref){
     // The regular plan may advance only on delayed independent evidence.
     pathProof(r,q,pass);
    }
    go(back);
   }});
 }
 function pathProof(r,q,pass){
  if(typeof proof==='function')proof({...q,lesson:r.id},pass);
 }
 const families={
  perpaus_osagarriak:['osagarriak','uste-eza'],zehar_galderak:['zehar'],denborazko_perpausak:['denbora','ordurako','ahal-neurri','noiztik','ordena-denbora'],
  erlatibozko_perpausak:['erlatiboa','erlatibo-labur','erlatibo-azalpena'],baldintzazko_perpausak:['baldintza','hipotesia','baldintza-iragana','ezik'],
  kontzesiboak:['kontzesioa','kontzesioa-c1','kontzesio-askea'],kausazko_perpausak:['kausa','bait'],helburuzko_perpausak:['helburua','subjuntiboa'],
  konparaziozko_perpausak:['konparatu','bezain','zenbat-eta'],postposizioak_kasu_gobernua:['aditz-erregimena','ekin','non','nori','nora','nondik','norekin','esker','norentzat'],
  zenbatzaile_zehaztugabeak:['mugagabea','partitiboa'],zenbatzaile_orokorrak:['irismena']
 };
 function family(id){return Object.keys(families).find(k=>families[k].includes(id))||(['kohesioa','iruzkina','aitzitik','beste','ondorioa','estiloa'].includes(id)?'testua':'akatsa')}
 const sets={
  akatsa:['Akatsak','grammar_error_patterns','id,entry_code,level,wrong_eu,correct_eu,explanation_eu,detection_hint_eu'],
  aldea:['Kontrasteak','grammar_form_contrasts','id,entry_code,level,title_eu,left_explanation_eu,right_explanation_eu,contrast_explanation_eu,wrong_use_eu,better_use_eu'],
  testua:['Kohesioa','cohesion_exercises','id,level,title_eu,instruction_eu,source_text_eu,improved_text_eu,expected_answer_eu,explanation_eu'],
  ahoz:['Elkarreragina','mintzamen_habe_interaction_prompts','id,task_code,prompt_eu,expected_response_focus_eu']
 };
 const cache=new Map(),filters={},marks=parse(store.getItem('sustrai-sendotu-bankua'),{});
 const category=x=>(x||'').replaceAll('_',' ');
 const clean=x=>String(x||'').replace(/^\s*\*+\s*/,'').trim();
 function adapt(k,r){
  const a={id:r.id,lv:r.level||'C1',family:r.entry_code,topic:r.title_eu||category(r.entry_code||r.task_code?.replace(/^habe_c1_/,''))};
  switch(k){
   case 'akatsa':return {...a,text:clean(r.wrong_eu),task:'Zuzendu esaldia eta azaldu aldaketa. Ondoren, asmatu zeure adibidea.',model:r.correct_eu,why:r.explanation_eu};
   case 'aldea':return {...a,text:clean(r.wrong_use_eu)||r.title_eu,task:'Bereizi bi erabilerak. Idatzi adibide bana eta azaldu zer aldatzen den.',model:[r.left_explanation_eu,r.right_explanation_eu,r.better_use_eu].filter(Boolean).join('\n'),why:r.contrast_explanation_eu};
   case 'testua':return {...a,text:r.source_text_eu,task:r.instruction_eu,model:[r.improved_text_eu,r.expected_answer_eu].filter(Boolean).join('\n'),why:r.explanation_eu};
   case 'ahoz':return {...a,text:r.prompt_eu,task:'Erantzun solaskideari. Jaso haren ideia, arrazoitu zure jarrera eta itzuli hitza galdera batekin.',model:r.expected_response_focus_eu,why:'Alderatu zure esku-hartzea helburuarekin. Esan beste modu batean, adibide zehatz bat erantsita.'};
  }
 }
 async function bank(arg){
  const group=Object.hasOwn(families,arg)?arg:'',k=Object.hasOwn(sets,arg)?arg:'akatsa';
  const [name,table,fields]=sets[k];
  show('<section class="wb sr">'+back('sendotu','Akatsak ulertu')+'<h1>Adibideetatik praktikara</h1>'+rail(...Object.entries(sets).map(([v,[t]])=>link('#akatsak/'+v,t,v===k?'primary tiny':'soft tiny')))+'<section class="wb-panel" id="sr-bank"><p role="status">Ariketak kargatzen…</p></section></section>');
  const host=$('sr-bank');
  if(!cache.has(k)){
   try{
    const {data,error}=await cloud.client().from('public_editorial_'+table).select(fields).order('id').limit(500);
    if(error||!data?.length)throw error;
    const items=data.map(x=>adapt(k,x)).filter(a=>a.text&&a.model);
    if(!items.length)throw Error();
    cache.set(k,items);
   }catch{
    host.innerHTML='<p>Ezin dira ariketak kargatu. Tokiko ibilbideak erabil ditzakezu.</p>'+rail(link(location.hash,'Saiatu berriro'),link('#sendotu','Tokiko gaiak'));return;
   }
  }
  if(!host.isConnected)return;
  const items=cache.get(k),f=filters[arg||k]??={q:'',cat:group,n:12,only:false};
  const groups=[...new Set(items.map(x=>x.family).filter(Boolean))].sort();
  if(!groups.includes(f.cat))f.cat='';
  host.innerHTML=tag(name)+'<p>'+(k==='akatsa'?'Adibide hauetan akatsak daude. Saiatu zuzentzen eredua ikusi aurretik.':'Aukeratu jarduera bat. Alderatu zure bertsioa azalpenarekin.')+'</p><div class="wb-search"><label>Bilatu<input id="sr-q" type="search" value="'+esc(f.q)+'"></label>'+
   (groups.length?'<label>Gaia<select id="sr-cat"><option value="">Guztiak</option>'+groups.map(v=>'<option value="'+esc(v)+'" '+(v===f.cat?'selected':'')+'>'+esc(category(v))+'</option>').join('')+'</select></label>':'')+'</div>'+
   '<label><input id="sr-filter" type="checkbox" '+(f.only?'checked':'')+'> Egiteko daudenak bakarrik</label><p role="status" id="sr-total"></p><div id="sr-list" class="wb-list"></div><button id="sr-more" class="soft">Gehiago</button>';
  function render(){
   const hits=items.filter(a=>(!f.only||!marks[a.id])&&(!f.cat||a.family===f.cat)&&B.norm(a.lv+' '+a.topic+' '+a.text).includes(B.norm(f.q)));
   $('sr-total').textContent=hits.length+' ariketa · '+hits.filter(a=>marks[a.id]).length+' berrikusita';
   $('sr-list').innerHTML=hits.slice(0,f.n).map(a=>btn('srPractice',tag(a.lv+' · '+(marks[a.id]?'✓ ':'')+a.topic)+'<span>'+esc(a.text.slice(0,175))+(a.text.length>175?'…':'')+'</span><b>'+(k==='ahoz'?'Erantzun':'Landu')+' →</b>','wb-entry',k+'|'+a.id)).join('');
   $('sr-more').hidden=hits.length<=f.n;
  }
  $('sr-q').oninput=e=>{f.q=e.target.value;f.n=12;render()};
  $('sr-filter').onchange=e=>{f.only=e.target.checked;f.n=12;render()};
  if($('sr-cat'))$('sr-cat').onchange=e=>{f.cat=e.target.value;f.n=12;render()};
  $('sr-more').onclick=()=>{f.n+=12;render()};render();
 }
 function practice(value){
  const [k,id]=value.split('|'),a=cache.get(k)?.find(x=>x.id===id);if(!a)return;
  const oral=k==='ahoz',back=location.hash.slice(1);
  produce({id:'example-'+k+'-'+a.id,back,oral,textOnly:!oral,title:a.topic,lead:a.task,text:a.text,model:a.model,checks:a.why||'Alderatu zure erantzuna ereduarekin.',tag:a.lv+' · '+sets[k][0],
   criteria:oral?['Solaskidearen ideia jaso dut','Adibide bat eman dut','Hitza itzuli diot']:['Zeregina bete dut','Aukera azaldu dut','Nire bertsioa berrikusi dut'],
   onDone:(pts,v,saved)=>{
    marks[a.id]=today();if(canSave)store.setItem('sustrai-sendotu-bankua',JSON.stringify(marks));
    const targets=families[a.family]||(oral?['iritzia','iruzkina']:['kohesioa','estiloa']);
    show('<section class="wb focus"><section class="wb-panel">'+tag('Autoebaluazioa · '+pts+' / 3')+'<h2>'+esc(a.topic)+'</h2><p>'+esc(a.why)+'</p>'+rail(link('#'+back,'Jarraitu','primary'),v&&saved&&!oral?btn('studioCopy','Idazlan Tailerra','soft',0):'')+'</section><h2>Lotutako gaiak</h2>'+targets.map(id=>row(map.get(id))).join('')+'</section>');
   }});
 }
 return {observe,inline,summary,block,overview,page,bank,actions:{srReason:choose,srStart:start,srPractice:practice}};
}
