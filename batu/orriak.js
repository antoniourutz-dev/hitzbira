'use strict';
// Preserve references and numbering when a workbook has uneven chapter lengths.
function hbPageNo(list,index){
 const total=Math.ceil(list.length/10);
 return 1+Math.floor(index*total/list.length);
}
function hbPageId(b,t){
 const extra=t.rewrite&&b.extra.length>1;
 return 'k'+b.num+(extra?'b':'')+'-'+(t.rewrite&&!extra?Math.ceil(b.list.length/10):hbPageNo(extra?b.extra:b.list,(extra?b.extra:b.list).indexOf(t)));
}
function HBOrriak({materials=()=>[],g,B,D,db,root,store,show,back,esc,link,btn,I,canSave,save,today,finish,path,recovery,probak,go,say}){
 const levels=D.levels,hari=g.sakon.hari,pages=new Map();
 const key=p=>'sustrai-orri-v1-'+p.id,read=p=>{
  try{const x=JSON.parse(store.getItem(key(p)));if(x?.values&&x.checked&&x.help)return x}catch{}
  return {values:{},checked:{},help:{}};
 };
 const at=p=>'#orria/'+p.id;
 const add=p=>pages.set(p.id,p);
 for(const lv of levels){
  const blocks=g.book.lessonSets.filter(t=>t.lv===lv);
  for(const fill of [false,true]){
   const id=lv+(fill?'-idatzi':'');
   add({id,lv,title:fill?'Osatu hutsuneak':'Aukeratu forma egokia',note:blocks.map(t=>t.title).join(' · '),count:12,
    next:fill?'u-'+g.track(lv)[0].id:lv+'-idatzi',tags:blocks.flatMap(t=>[t.rule,t.model,t.lesson.title,...(HBAzaldu[t.id]||[])]),
    make:()=>blocks.flatMap(t=>g.book.make(t,fill).map(q=>({...q,heading:t.title,context:'',help:t.model+'\n'+q.help})))});
  }
  g.track(lv).forEach((r,i)=>{
   const next=g.track(lv)[i+1];
   add({id:'u-'+r.id,lv,title:r.title,note:'§ '+r.unit+' · '+r.desc,count:6,unit:r.id,next:next?'u-'+next.id:'',tags:[r.tags,r.a,r.b,...(HBAzaldu[r.id]||[])],
    make:()=>{
     const [a,b]=g.questions(r),variants=g.variants(r),contrast=HBKontrasteak.get(r.id);
     if(contrast)a.specific=r.wrong.map((v,i)=>[v,contrast[i?'b':'a']]);
     return [{...a,heading:'Aukeratu forma'}, {...HBBidea.extra(B,r),heading:'Aukeratu forma'},
       ...variants.map(q=>({...q,heading:q.context,context:''})),
       {...b,heading:'Osatu eredua',prompt:b.prompt.split('\n').slice(1).join('\n'),help:r.a.replaceAll('*',''),context:'Gogoratu fitxako lehen adibidea. Behar baduzu, begiratu eredua eta itxi berriro.'}];
    }});
  });
 }
 for(const [lv,title,passage,source,rows] of HBOrriTestuak){
  add({id:'egoera-'+lv,title,lv,count:rows.length,passage,source,note:'Testua irakurri, bost erantzun eman eta idatzi zeure bertsioa.',next:lv,
   tags:[passage,source,...rows.flatMap(([id,question])=>[id,question])],
   make:()=>rows.map(([lesson,prompt,answer,a,b,explain],i)=>{
    const id='egoera.'+lv+'.'+i,self=i===rows.length-1,heading=i<4?'Ulertu eta aukeratu':self?'Idatzi zeure hitzekin':'Osatu hutsunea';
    const meta={name:title,type:'grammar',lesson,heading,context:passage};
    if(a)return B.choice(id,prompt,answer,[a,b],explain,meta);
    return {...meta,id,prompt,answer,self,why:(self?'Eredu bat · '+answer+'\\n':'')+explain};
   })});
 }
 for(const b of hari.books){
  const sets=new Map();
  for(const t of [...b.list,...b.extra]){
   const id=hbPageId(b,t);if(!sets.has(id))sets.set(id,[]);sets.get(id).push(t);
  }
  const ids=[...sets.keys()];
  ids.forEach((id,i)=>{
   const rows=sets.get(id),first=rows[0],last=rows.at(-1),range=first.ref+' – '+last.ref;
   add({id,lv:b.lv,vol:b.num,title:(first.rewrite?'Berridatzi · ':'')+b.theme,note:[...new Set(rows.map(t=>t.topic))].join(' · '),
    number:i+1,siblings:ids,range,count:rows.length,next:ids[i+1],
    tags:['Elkar',b.title,...rows.flatMap(t=>[t.ref,t.title,t.prompt,t.why])],
    make:()=>rows.map(t=>{
     const q=hari.task(t);
     return {...q,heading:t.topic,guide:t.guide,context:q.context.slice(t.topic.length).trim(),label:t.ref+' · '+t.title};
    })});
  });
 }
 for(const page of g.folio.sets)add(page);
 for(const page of g.folio.argitu.pages)add(page);
 for(const series of HBBerrikuspena)add(hbReviewSheet(B,series));
 const strip=s=>String(s??'').replace(/\*/g,'').replace(/\s+/gu,' ').trim();
 const cut=(s,n=135)=>strip(s).length>n?strip(s).slice(0,n).replace(/\s+\S*$/,'')+'…':strip(s);
 const menu=lv=>'<nav class="rail" aria-label="Mailak">'+levels.map(l=>link('#orriak/'+l,l,l===lv?'primary tiny':'soft tiny')).join('')+'</nav>';
 const status=p=>{
  const x=read(p),n=Object.keys(x.checked).length,a=Object.values(x.values).filter(v=>String(v).trim()).length;
  return n===p.count?(Object.values(x.checked).some(s=>s==='miss'||s==='again')?'Berrikusi':Object.values(x.checked).includes('model')?'Alderatu':'Zuzenduta'):a?a+' / '+p.count+' beteta':p.count+' ariketa';
 };
 function card(p){
  return link(at(p),'<small>'+esc((p.range||p.lv)+' · '+status(p))+'</small><strong>'+esc(p.range?cut(p.note,72):p.title)+'</strong><span>'+esc(p.range?p.title:cut(p.note,100))+'</span>','or-card');
 }
 function guide(all,lv){
  const list=all.filter(p=>p.argitu);
  if(!list.length)return '';
  const inProgress=[],errors=[],empty=[],models=[],completed=[];
  for(const p of list){
   const state=read(p),s=Object.values(state.checked);
   if(s.some(v=>v==='miss'||v==='again'))errors.push(p);
   else if(s.includes('model'))models.push(p);
   else if(s.length===p.count)completed.push(p);
   else if(Object.keys(state.values).some(k=>B.clean(state.values[k])))inProgress.push(p);
   else empty.push(p);
  }
  const next=errors[0]||models[0]||inProgress[0]||empty[0];
  const action=errors.length?'Hutsak berrikusi':models.length?'Ereduarekin alderatu':inProgress.length?'Jarraitu':completed.length?'Hurrengo orria':'Hasi lehen orrian';
  return '<section class="ar-cover"><div><div class="eyebrow">'+lv+' · GRAMATIKA</div><h2>Ulertu eta erabili</h2>'+
   '<p>Aukeratu, osatu eta azaldu azken erantzuna. Zuzendu dena batera.</p>'+
   '<div class="ar-meter"><progress value="'+completed.length+'" max="'+list.length+'" aria-label="Landutako orriak"></progress><small>'+completed.length+' / '+list.length+' orri · '+list.reduce((n,p)=>n+p.count,0)+' ariketa</small></div></div>'+
   (next?link(at(next),action+' · '+next.number+' →','primary'):link('#orria/itzuli-'+lv,'Amaierako erronka →','primary'))+
   '<details class="ar-list"><summary>Koadernoaren aurkibidea</summary><div class="or-cards">'+list.map(card).join('')+'</div></details></section>';
 }
 function index(arg){
  const lv=levels.includes(arg)?arg:db.lv,all=[...pages.values()].filter(p=>p.lv===lv);
  const started=all.filter(p=>!p.argitu).filter(p=>{const x=read(p);return Object.keys(x.values).length&&Object.keys(x.checked).length<p.count});
  show('<section class="g-wrap or-main">'+back('practice','Landu')+'<div class="eyebrow">LAN-KOADERNOAK　/　'+lv+'</div><h1>Ariketa-orriak</h1><p>Bete orri osoa eta zuzendu batera. Hutsak berriro egin ditzakezu, asmatutakoak aldatu gabe.</p>'+menu(lv)+guide(all,lv)+
   (started.length?'<div class="rail"><b>Jarraitu</b>'+started.map(p=>link(at(p),esc(p.range||p.title),'soft tiny')).join('')+'</div>':'')+
   '<h2>Testuinguruan landu</h2><div class="or-cards">'+all.filter(p=>!p.vol&&!p.unit&&!p.ego&&!p.argitu).map(card).join('')+'</div>'+
   '<h2>Euskal Gramatika Osoa · '+lv+'</h2>'+g.folio.groups.map(([title],i)=>{
    const pages=all.filter(p=>p.ego===i+1);
    return pages.length?'<details class="or-chapter eg-work"><summary>0'+(i+1)+' · '+esc(title)+' <small> · '+pages.length+' orri · '+pages.reduce((n,p)=>n+p.count,0)+' ariketa</small></summary><div class="or-cards">'+pages.map(card).join('')+'</div></details>':'';
   }).join('')+(hari.books.some(b=>b.lv===lv)?'<h2>Elkar · Lan-koadernoak</h2>':'')+
   hari.books.filter(b=>b.lv===lv).map(b=>'<details class="or-chapter"><summary>'+b.num+'. '+esc(b.title)+' <small> · '+(b.list.length+b.extra.length)+' ariketa</small></summary><div class="or-cards">'+all.filter(p=>p.vol===b.num).map(card).join('')+'</div></details>').join('')+
   '<h2>Gaika · 12 unitate</h2><div class="or-cards">'+all.filter(p=>p.unit).map(card).join('')+'</div><div class="rail">'+link('#bilatu','Gai bat bilatu')+link('#lanak/'+lv,'Lan-koadernoa')+'</div></section>');
 }
 const order=(q,s)=>Array.from(q.id+'|'+s).reduce((n,c)=>Math.imul(n^c.charCodeAt(0),16777619)>>>0,2166136261);
 function sheet(arg){
  const [pageId,offset]=String(arg||'').split('@');
  const p=pages.get(pageId);if(!p)return index();
  const focusIndex=p.argitu&&/^\d+$/.test(offset)&&Number(offset)<p.count?Number(offset):-1;
  const xs=p.make(),x=read(p),k=key(p);
  const retry=i=>['miss','again'].includes(x.checked[i]);
  const pending=()=>xs.map((q,i)=>i).filter(i=>!x.checked[i]&&B.clean(x.values[i]||''));
  const persist=()=>{
   if(!canSave)return false;
   const raw=JSON.stringify(x);store.setItem(k,raw);
   return store.getItem(k)===raw;
  };
  const display=(q,i)=>{
   const v=x.values[i]||'',s=x.checked[i],ok=s==='right',id='or'+i;
   const options=q.options?.slice().sort((a,b)=>order(q,a)-order(q,b));
   const control=options?'<div class="or-opts">'+options.map((a,j)=>'<label><input type="radio" name="'+id+'" data-or="'+i+'" value="'+esc(a)+'" '+(v===a?'checked':'')+' '+(s?'disabled':'')+'><span>'+String.fromCharCode(97+j)+') '+esc(a)+'</span></label>').join('')+'</div>':
    '<textarea data-or="'+i+'" aria-label="'+(i+1)+'. erantzuna" spellcheck="false" maxlength="'+(q.self?1600:360)+'" rows="'+(q.self?3:1)+'" '+(s?'readonly':'')+' placeholder="'+(q.self?'Idatzi zeure bertsioa…':'Idatzi falta den zatia…')+'">'+esc(v)+'</textarea><div class="or-print">'+esc(v)+'</div>';
   const ref=q.guide||q.lesson,manual=q.self||q.modelOnly&&!ok;
   const detail=q.specific?.find(a=>a[0]===v)?.[1];
   const explanation=detail&&!ok?detail+'\n'+q.why:q.why;
   const verdict={right:'Ongi',miss:'Berrikusi',model:'Alderatu ereduarekin',seen:'Alderatuta',again:'Berriro landu'};
   return (xs[i-1]?.heading===q.heading?'':'<h2 class="or-block">'+esc(q.heading)+'</h2>')+
    '<fieldset class="or-line '+(s?'or-'+s:'')+(i===focusIndex?' ar-target':'')+'" id="'+id+'" tabindex="-1"><legend><b>'+String(i+1).padStart(2,'0')+'</b> '+esc(q.label||q.prompt)+'</legend>'+
    (q.label?'<p>'+esc(q.prompt)+'</p>':'')+(!p.passage&&q.context?'<small>'+esc(q.context)+'</small>':'')+control+
    (!s&&q.help?'<details data-hint="'+i+'"><summary>Pista ikusi</summary><p>'+esc(q.help)+'</p></details>':'')+
    (s?'<div class="or-note"><strong>'+verdict[s]+'</strong>'+(s==='miss'?'<p>Erantzuna · '+esc(q.answer)+'</p>':'')+
     '<p>'+esc(explanation)+'</p><div class="rail">'+(manual?'<button type="button" class="soft tiny" data-seen="'+i+'">Alderatu dut</button><button type="button" class="soft tiny" data-again="'+i+'">Berriro landu</button>':'')+
     (ref?link('#fitxa/'+ref,'Azalpena','back'):'')+(s==='miss'&&q.lesson&&g.books.some(r=>r.id===q.lesson)?link('#sendotu/'+q.lesson,'Pausoz pauso','back'):'')+'</div></div>':'')+'</fieldset>';
  };
  function render(focus){
   const scores=Object.values(x.checked),miss=xs.filter((q,i)=>retry(i)).length,hits=scores.filter(s=>s==='right').length,
    total=hits+scores.filter(s=>s==='miss').length,n=scores.length;
   const pageNav=p.vol?'<nav class="rail" aria-label="Koadernoko orriak">'+p.siblings.map((id,i)=>link('#orria/'+id,''+(i+1),id===p.id?'primary tiny':'soft tiny')).join('')+'</nav>':'';
   const next=p.argitu&&(miss||scores.includes('model'))?'':p.next?link('#orria/'+p.next,p.next.startsWith('itzuli-')?'Amaierako erronka →':'Hurrengo orria →','soft'):p.unit?link('#idatzi/'+p.unit,'Idatzi zure adibidea','soft'):link('#orriak/'+p.lv,'Beste gai bat','soft');
   const summary='<section id="orSummary" class="or-sum" tabindex="-1" aria-live="polite">'+(n?'<strong>'+(total?hits+' / '+total+' zuzen · ':'')+n+' / '+xs.length+' berrikusita</strong>'+
    (scores.includes('model')?'<span>Irakurri ereduak eta alderatu zure erantzunak.</span>':'')+
    (miss?btn('orRetry','Hutsak berriro egin · '+miss,'soft tiny'):''):'')+(n===xs.length?next:'')+'</section>';
   show('<section class="g-wrap or-main or-sheet">'+back('orriak/'+p.lv,'Ariketa-orriak')+
    '<div class="eyebrow">'+p.lv+'　/　'+(p.argitu?'ULERTU ETA ERABILI · '+p.number+'. ORRIA':p.vol?p.vol+'. KOADERNOA · '+p.number+'. ORRIA':'LAN-KOADERNOA')+'</div><h1>'+esc(p.title)+'</h1><p>'+esc(p.note)+'</p>'+
    (p.passage?'<article class="or-explain or-passage"><div class="eyebrow">IRAKURRI</div><p>'+esc(p.passage)+'</p><small>'+esc(p.source)+'</small></article>':'')+
    (p.vol?'<p class="meta">Elkar · Gramatika. Lan-koadernoa '+p.vol+' · '+p.range+' · HitzBiraren ariketa propioak</p>'+pageNav:'')+
    '<div class="rail">'+(p.argitu?link('#aurkibidea','Gramatikaren aurkibidea','soft tiny'):p.ego?link('#aurkibidea/'+p.ego,'Kapituluaren aurkibidea','soft tiny'):p.passage?link('#orriak/'+p.lv,'Beste ariketak','soft tiny'):p.unit?link('#fitxa/'+p.unit,'Azalpena eta adibideak','soft tiny'):p.vol?link('#ariketak/'+p.vol,'Banaka landu','soft tiny'):link('#sorta/'+p.lv,'Ereduak ikusi','soft tiny'))+
    btn('orPrint','Inprimatu','plain tiny')+(n?btn('orReset','Berriro hasi','plain tiny'):'')+'</div>'+
    (xs.some(q=>q.self||q.modelOnly)?'<p class="meta">Idazketa librean, alderatu zure erantzuna ereduarekin. Beste formulazio egoki batzuk ere egon daitezke. Alderatzeko utzitakoak ez dira notan sartzen.</p>':'')+summary+
    '<form id="orForm" autocomplete="off">'+xs.map(display).join('')+'<div class="or-foot"><div><b id="orCount"></b><small id="orSave"></small></div>'+
    (n===xs.length?(miss?btn('orRetry','Hutsak berriro egin · '+miss,'soft tiny'):next):'<button type="submit" class="primary" id="orGrade">Zuzendu orria</button>')+'</div></form></section>');
   const form=root.querySelector('#orForm');
   const refresh=()=>{
    const filled=Object.values(x.values).filter(v=>B.clean(v)).length;
    form.querySelector('#orCount').textContent=filled+' / '+xs.length+' beteta';
    const button=form.querySelector('#orGrade');if(button)button.disabled=!pending().length;
   };
   const update=()=>{
    const saved=persist();form.querySelector('#orSave').textContent=saved?'Zirriborroa gordeta':'Gorde gabe';refresh();
   };
   form.oninput=e=>{
    const i=e.target.dataset.or;if(i==null||x.checked[i])return;
    x.values[i]=e.target.value;update();
   };
   form.querySelectorAll('details').forEach(el=>{el.ontoggle=()=>{if(el.open&&form.isConnected){x.help[el.dataset.hint]=true;update()}}});
   form.onsubmit=e=>{
    e.preventDefault();if(!form.isConnected||!pending().length)return;
    const session={opts:{task:'grammar',unit:p.unit},answers:[]};
    let correct=0,total=0;
    for(const i of pending()){
     const q=xs[i],v=x.values[i],ok=B.match(q,v);
     if(q.self||q.modelOnly&&!ok){x.checked[i]='model';continue}
     x.checked[i]=ok?'right':'miss';
     total++;if(ok)correct++;
     session.answers.push({q,val:v,ok});
     path.observe(q,ok,!!x.help[i],false,session);recovery.observe(q,v,ok,!!x.help[i],session);
     B.record(db,q,ok,today());g.record(q,ok);db.seen.push(q.id);
    }
    const saved=persist();
    if(total)finish('grammar',p.lv+' · '+(p.range||p.title),{correct,total});
    render('orSummary');if(!saved)say('Ezin izan da orria gorde.');
   };
   root.querySelector('.or-sheet').onclick=e=>{
    const b=e.target.closest('button');if(!b)return;
    const a=b.dataset.act;
    if(a==='orPrint')return window.print();
    if(a==='orReset'&&window.confirm('Orriko erantzunak garbitu? Aurreko saioaren emaitza gordeta geratuko da.')){
     x.values={};x.checked={};x.help={};persist();render();return;
    }
    if(a==='orRetry'){
     const first=xs.findIndex((q,i)=>retry(i));
     xs.forEach((q,i)=>{if(retry(i)){delete x.checked[i];if(!q.self&&!q.modelOnly)delete x.values[i];delete x.help[i]}});
     persist();render('or'+first);return;
    }
    const i=b.dataset.seen??b.dataset.again;if(i==null)return;
    const seen=b.dataset.seen!=null;
    x.checked[i]=seen?'seen':'again';
    g.record({...xs[i],self:true},seen);save();persist();render('or'+i);
   };
   refresh();
   if(focus){const el=root.querySelector('#'+focus);el?.focus({preventScroll:true});el?.scrollIntoView({block:'center'})}
  }
  render(focusIndex<0?'':'or'+focusIndex);
 }
 const types={fitxa:'Gramatika',orria:'Ariketa-orriak',audio:'Entzumena',text:'Irakurmena',med:'Bitartekotza',bizia:'Esaldi bizia',lab:'Beste baliabideak'};
 const fold=s=>String(s||'').normalize('NFD').toLowerCase().replace(/[\u0300-\u036f]/g,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
 const synonyms=['idazmena escritura idazlan','deklinabidea declinacion kasuak','ahozkoa oral mintzamena','aditzak verbos aditza','bitartekotza mediacion','entzumena escucha audio','irakurmena lectura','ariketak ejercicios','gramatika gramatica','partitiboa partitivo','lokailuak conectores','baldintza condicional','erlatiboa relativo','izenordainak pronombres','nork ergativo','nori dativo','galdegaia foco','nahiz aunque kontzesioa','ortografia idazkera','hitzordena orden','juntagailuak conjunciones'].map(x=>x.split(' '));
 let cached;
 const lexLabels={hitzak:'Hiztegia',aditzak:'Aditzak',egiturak:'Esapideak'};
 Object.assign(types,lexLabels);
 let lex=[],loading,lexState='off';
 function extraButton(){
  return '<button type="button" class="soft tiny" id="orLex" '+(lexState==='busy'?'disabled':'')+' aria-pressed="'+(lexState==='ready')+'">'+
   ({off:'Hitzak, aditzak eta esapideak ere bilatu',busy:'Hiztegia kargatzen…',ready:'Hiztegia ere aktibo · '+lex.length+' · Kendu',partial:'Hiztegia osatu gabe · Saiatu berriro'})[lexState]+'</button>';
 }
 async function includeVocabulary(enabled=true){
  if(loading)return loading;
  if(!enabled){lex=[];lexState='off';cached=null;return}
  lexState='busy';
  loading=path.vocabulary().then(({partial,rows})=>{
   lex=rows;lexState=partial?'partial':'ready';cached=null;
  }).catch(()=>{lexState='partial'}).finally(()=>{loading=null});
  return loading;
 }
 function wireLex(button,redraw,resetType){
  if(!button)return;
  if(loading)loading.then(()=>{if(button.isConnected)redraw()});
  button.onclick=()=>{
   const enable=lexState!=='ready';
   if(!enable)resetType?.();
   includeVocabulary(enable);redraw();
  };
 }
 function entries(){
  const source=g.catalogue();
  if(cached?.source===source&&cached.level===db.lv&&cached.minutes===db.minutes)return cached.rows;
  const rows=[];
  const add=(url,lv,type,title,info,...tags)=>{
   const label=types[type],head=fold(title),body=fold([label,lv,info,...tags].join(' '));
   rows.push({url,lv,type,title,info,label,head,body});
  };
  for(const p of pages.values()){
   add(at(p),p.lv,'orria',(p.range?p.range+' · ':'')+p.title,p.count+' ariketa · '+p.note,'ariketak koadernoa',...p.tags);
  }
  for(const t of g.catalogue())add('#fitxa/'+encodeURIComponent(t.id),t.level,'fitxa',t.title,(t.unit?'§ '+t.unit+' · ':'')+t.desc,t.index,...(Object.hasOwn(HBAzaldu,t.id)?HBAzaldu[t.id]:[]));
  for(const r of HBEsaldiak)add('#esaldia/'+r.lesson,r.level,'bizia',r.title,r.where+' · '+r.context,r.lesson,r.why,...r.lines);
  probak.texts.forEach(t=>add('#proba/'+t.id,t.level,'text',t.title,t.questions.length+' galdera · A / B / C',t.source));
  D.media.forEach(([lv,t],i)=>add('#audio/'+i,lv,'audio',t,'A / B / C · Entzun eta erantzun'));
  HBAhotsak.forEach(({level,audio,reading})=>add('#proba/'+audio.id,level,'audio',audio.title,'Entzun eta idatzi · '+reading.title+' · '+audio.by));
  HBIrratia.forEach(t=>add('#proba/'+t.id,t.level,'audio',t.title,'Euskadi Irratia · '+t.questions.length+' galdera'));
  probak.mediations.forEach((t,i)=>add('#bitartekotza/'+i,t.level,'med',t.title,'HEO · '+(t.oral?'Ahozkoa':'Idatzizkoa')+' · '+t.lead,'EOI',t.text));
  for(const [url,t,info] of [['#berbetan','Mintzamena','Gemini Live · Elkarrizketa'],['/idazlanak/tailerra/','Idazlan Tailerra','Idazmena · Plangintza, zuzenketa eta berridazketa'],['/baliabideak/','Aditzen taulak','Aditzak · jokabidea eta adizkiak · conjugaciones'],['#lab','Hizkuntza-laborategia','Aditzak eta deklinabidea'],['#bidea','Nire ibilbidea','Akatsak, errepasoa eta maila'],['#exam','Azterketak','HABE, IVAP, EGA, HEO eta EOI']])add(url,'','lab',t,info);
  const known=new Set(rows.map(r=>r.url));
  for(const [section,items] of materials())for(const [url,,title,info,only] of items){
   if(known.has(url))continue;
   known.add(url);
   add(url,only?.length===1?only[0]:'','lab',title,info,section);
   rows[rows.length-1].only=only;
  }
  for(const item of lex){
   const only=item.type==='egiturak'?['C1','C2']:null;
   add(item.url,'',item.type,item.title,item.info,item.category);
   rows.at(-1).only=only;
  }
  cached={rows,source,level:db.lv,minutes:db.minutes};
  return rows;
 }
 function lookup(all,raw,lv='',type=''){
   const q=fold(raw);
   const bits=q?q.split(' ').map(w=>['banu','nuke'].includes(w)?[w,'baldintza','hipotesia']:synonyms.find(a=>a.includes(w))||[w]):[];
   const numeric=/^\d+(?:\.\d+)+b?$/.test(raw);
   const rank=r=>{
    if(numeric)return r.type==='orria'&&pages.get(r.url.slice(7))?.tags.includes(raw)?-1:r.info?.startsWith('§ '+raw+' ')?0:99;
    if(!bits.every(a=>a.some(w=>r.head.includes(w)||r.body.includes(w))))return 99;
    const bonus=r.lv===db.lv?-1:0;
    if(!q)return (r.type==='orria'?0:2)+bonus;
    return (r.head===q?0:r.head.includes(q)?2:bits.every(a=>a.some(w=>r.head.includes(w)))?4:r.body.includes(q)?6:9)+bonus;
   };
   const rows=all.filter(r=>(!lv||(r.only?r.only.includes(lv):!r.lv||r.lv===lv))&&(!type||r.type===type)).map(r=>[rank(r),r]).filter(([k])=>k<99).sort(([a],[b])=>a-b).map(([,r])=>r);
   // Show a route into each skill before listing more hits in a single large category.
   const first=type||numeric?[]:[...new Map([...rows].reverse().map(r=>[r.type,r])).values()].sort((a,b)=>rows.indexOf(a)-rows.indexOf(b));
   // Topic searches start with an explanation, a worksheet and a scene.
   // Preserve the original order for numbers and free-text queries.
   if(/\b(baldintza\w*|condicional|banu|nuke|hipotesia)\b/.test(q)){
    const order=['fitxa','orria','bizia','aditzak','egiturak','hitzak','text','audio','med','lab'];
    first.sort((a,b)=>order.indexOf(a.type)-order.indexOf(b.type));
   }
   return first.concat(rows.filter(r=>!first.includes(r)));
 }
 function search(arg){
  const params=new URLSearchParams(arg||''),level=params.get('l'),type=params.get('t'),word=(params.get('q')||'').slice(0,100);
  const select=(title,name,all,items,sel)=>'<label>'+title+'<select name="'+name+'"><option value="">'+all+'</option>'+items.map(([v,t])=>'<option value="'+v+'" '+(sel===v?'selected':'')+'>'+t+'</option>').join('')+'</select></label>';
  show('<section class="g-wrap or-main">'+back('home','HitzBira')+'<div class="eyebrow">A1 – C2　/　HITZBIRA</div><h1>Bilatu materiala</h1>'+
   '<form id="orSearch"><label>Gaia, adibidea edo zenbakia<input type="search" autocomplete="off" placeholder="Adib. partitiboa, nork, 19.12…" name="q" maxlength="100" value="'+esc(word)+'"></label>'+
   select('Maila','l','Maila guztiak',levels.map(l=>[l,l]),level)+select('Materiala','t','Mota guztiak',Object.entries(types),type)+
   '<button class="soft" type="reset">Garbitu</button></form><div class="rail">'+['Partitiboa','Nor-nori-nork','Elkar 19','Lokailuak'].map(t=>link('#bilatu/q='+encodeURIComponent(t),esc(t),'soft tiny')).join('')+link('#orriak/'+db.lv,'Ariketa-orriak →','primary tiny')+'</div><div id="orHits"></div></section>');
  const form=root.querySelector('#orSearch'),out=root.querySelector('#orHits');
  let all=entries(),limit=Number(history.state?.hbLimit)||24;
  function draw(){
   const data=new URLSearchParams(new FormData(form)),raw=data.get('q').trim(),lv=data.get('l'),type=data.get('t');
   if(!form.isConnected)return;
   for(const name of ['q','l','t'])if(!data.get(name))data.delete(name);
   const target='#bilatu'+(data.size?'/'+data:'');
   if(location.hash!==target)history.replaceState({},'',target);
   if(Object.hasOwn(lexLabels,type)&&lexState==='off')includeVocabulary();
   all=entries();
   const results=lookup(all,raw,lv,type);
   out.innerHTML='<div class="or-tools"><b role="status">'+results.length+' emaitza</b>'+(!lv?link('#bilatu/'+new URLSearchParams({q:raw,l:db.lv,t:type}),'Nire maila · '+db.lv,'back'):'')+
    (lv?link('#bilatu/'+new URLSearchParams({q:raw,t:type}),'Maila guztietan bilatu','back'):'')+
    extraButton()+'</div>'+
    (results.length?'<div class="or-cards">'+results.slice(0,limit).map(r=>link(r.url,'<small>'+esc((r.only?.join(' / ')||r.lv||'A1 – C2')+' · '+r.label)+'</small><strong>'+esc(strip(r.title))+'</strong><span>'+esc(cut(r.info))+'</span>','or-card')).join('')+'</div>' :loading?'<p role="status">Bilatzen…</p>':'<p>Saiatu hitz laburrago batekin edo '+link('#bilatu','kendu iragazkiak','back')+'.</p>')+
    (results.length>limit?'<button id="orMore" class="soft" type="button">Gehiago ikusi · '+(results.length-limit)+'</button>':'');
   wireLex(out.querySelector('#orLex'),draw,()=>{
    if(Object.hasOwn(lexLabels,type))form.elements.t.value='';
   });
   const more=out.querySelector('#orMore');if(more)more.onclick=()=>{limit+=24;history.replaceState({...history.state,hbLimit:limit}, "",location.href);draw();out.querySelectorAll('.or-card')[limit-24]?.focus()};
  }
  form.oninput=()=>{limit=24;draw()};form.onsubmit=e=>{e.preventDefault();draw();out.querySelector('a.or-card')?.focus()};
  form.onreset=e=>{e.preventDefault();go('bilatu')};
  out.setAttribute('aria-busy','true');
  draw();g.live().catch(()=>{}).then(()=>{
   if(!form.isConnected)return;
   const current=entries();if(current!==all){all=current;draw()}
   out.setAttribute('aria-busy','false');
  });
 }
 function entry(){
  return '<nav class="or-entry" aria-label="Ikasmateriala">'+link('#bilatu',I('search')+'Bilatu gaia, adibidea edo ariketa','or-find')+link('#orriak/'+db.lv,I('practice',18)+'Ariketa-orriak · '+db.lv,'primary')+'</nav>';
 }
 return {pages,index,sheet,search,entry,entries,lookup,extraButton,wireLex};
}
