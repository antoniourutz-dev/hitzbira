'use strict';
// Each scene belongs to an existing lesson. Reuse its review queue, storage
// boundary and writing/recording workspace. Never store raw gap answers or audio.
// The final task replaces the opening instruction, while the scene stays available.
function HBSceneContext(r){
 return r.lesson==='aurkeztu'?'Hondartzan zaude. Maialenek ez zaitu ezagutzen.':r.context;
}
function HBSceneBrief(r){
 return 'Hasierako egoera · '+HBSceneContext(r)+'\n\nOrain · '+r.task;
}
const HBBizia=(()=>{
 const stages=['Aukeratu','Aldatu','Osatu','Erantzun'];
 const list=lv=>HBEsaldiak.filter(r=>r.level===lv);
 const scene=id=>HBEsaldiak.find(r=>r.lesson===id);
 const open=s=>s && s.step<4;
 function recommend(lv,log,reviews,day){
  const dues=new Set(Object.values(reviews).filter(x=>x.due<=day).map(x=>x.card?.scene||x.card?.lesson));
  return list(lv).map(r=>{
   const s=log[r.lesson],due=dues.has(r.lesson);
   const priority=open(s)?0:due&&s?.day!==day?1:!s?2:3;
   return {r,priority,time:priority===0?-s.at:s?.at||0};
  }).sort((a,b)=>a.priority-b.priority||a.time-b.time)[0];
 }
 function question(r,part,round=0){
  const base={lesson:r.unit||r.lesson,scene:r.lesson,id:'bizia.'+r.lesson+'.'+part,name:r.title,why:r.why,type:'grammar'};
  if(!part)return {...base,prompt:r.context,options:r.lines.slice(0,2),answer:r.lines[0]};
  const gap=line=>line.replace(/\[.*?\]/,'_____'),i=round%2;
  return {...base,prompt:gap(r.recall[i]),answer:r.recall[i].match(/\[(.*?)\]/)[1],next:gap(r.recall[1-i])};
 }
 // Shortest ordered word diff. Preserve punctuation and repeated words, so
 // moving "ere" shows its old and new position rather than painting the line.
 function diff(a,b){
  const split=s=>s.match(/[\p{L}\p{M}\d-]+|[^\s]/gu)||[];
  const x=split(a),y=split(b),lengths=Array.from({length:x.length+1},()=>Array(y.length+1).fill(0));
  for(let i=x.length-1;i>=0;i--)for(let j=y.length-1;j>=0;j--)
   lengths[i][j]=x[i]===y[j]?1+lengths[i+1][j+1]:Math.max(lengths[i+1][j],lengths[i][j+1]);
  const keep=[new Set(),new Set()];
  let i=0,j=0;
  while(i<x.length&&j<y.length){
   if(x[i]===y[j]){keep[0].add(i++);keep[1].add(j++)}
   else if(lengths[i+1][j]>=lengths[i][j+1])i++;
   else j++;
  }
  return [a,b].map((line,k)=>{
   let n=0;
   return line.match(/\s+|[\p{L}\p{M}\d-]+|[^\s]/gu).map(t=>[t,!!t.trim()&&!keep[k].has(n++)]);
  });
 }
 return {recommend,list,scene,open,stages,question,diff};
})();

function createHBBizia({db,D,B,root,esc,I,link,back,btn,show,save,today,finish,produce,speak,observe,canSave,allTexts}){
 const {scene,list,open,stages,question,diff,recommend}=HBBizia;
 const log=db.bizia??={};
 const dest=r=>'#esaldia/'+r.lesson;
 const tag=t=>'<div class="eyebrow">'+esc(t)+'</div>';
 const art=r=>'<div aria-hidden="true" class="bz-art bz-p'+r.place+'"></div>';
 const label=r=>HBGramatika.lessons.find(t=>t[0]===(r.unit||r.lesson))[4];
 const pick=()=>recommend(db.lv,log,db.reviews,today());
 const completed=lv=>list(lv).filter(r=>log[r.lesson]?.runs).length;
 function home(){
  const {r,priority}=pick(),s=log[r.lesson],active=open(s);
  const title=active?'Jarraitu egoerarekin':priority===1?'Berrikusteko garaia':'Eguneko egoera';
  const action=active?'Jarraitu':s?'Berriro landu':'Hasi erronka';
  const sub=active?' · '+(s.step+1)+'/4 · '+stages[s.step]:' · 5 min';
  return '<section class="bz-home">'+art(r)+'<div class="bz-copy">'+tag(title+' · '+r.level+sub)+
   '<h1>'+esc(r.title)+'</h1><p>'+esc(active&&s.step===3?r.task:r.context)+'</p><div class="rail">'+
   (s&&!active?btn('bzRestart',action+I('repeat',17),'primary',r.lesson):link(dest(r),action+I('arrow',18),'primary'))+
   link('#esaldiak',I('grid',16)+'Egoera guztiak','plain')+'</div></div>'+
   '<div class="bz-place"><span class="dot"></span>'+esc(r.where)+'</div></section>';
 }
 function catalogue(lv){
  if(!D.levels.includes(lv))lv=db.lv;
  const items=list(lv);
  show(back('home','Gaur')+'<section class="bz-shelf">'+tag('Esaldi bizia · '+completed(lv)+' / '+items.length+' osatuta')+
    '<h1>Zer esango zenuke?</h1><p>Aukeratu mezua eta ikusi solaskidearen erantzuna. Aldatu esaldia eta probatu zeure hitzekin, ahoz edo idatziz.</p>'+
    '<nav aria-label="Egoerak mailaz maila" class="rail">'+D.levels.map(l=>'<a class="'+(l===lv?'primary':'soft')+'" href="#esaldiak/'+l+'"'+(l===lv?' aria-current="page"':'')+'>'+l+'</a>').join('')+'</nav>'+
    '<div class="bz-filters"><input type="search" id="bz-search" aria-label="Bilatu egoera" placeholder="Bilatu gaia, herria edo egitura…"><select id="bz-state" aria-label="Egoeraren egoera"><option value="">Denak</option><option value="0">Hasi gabe</option><option value="1">Hasita</option><option value="2">Osatuta</option></select><span id="bz-count" role="status">'+items.length+' egoera</span></div>'+
    '<div class="bz-cards">'+items.map(r=>{
     const s=log[r.lesson],state=open(s)?'Jarraitu · '+stages[s.step]:s?'Osatuta':'Hasi';
     return link(dest(r),art(r)+'<div>'+tag(r.where)+'<h2>'+esc(r.title)+'</h2><p>'+esc(label(r))+'</p><b>'+state+I(s?.step===4?'ok':'arrow',17)+'</b></div>','bz-card');
    }).join('')+'</div></section>');
  const query=root.querySelector('#bz-search'),filter=root.querySelector('#bz-state'),cards=root.querySelectorAll('.bz-card');
  function narrow(){
   const term=query.value.trim().toLowerCase();
   let count=0;
   items.forEach((r,i)=>{
    const state=log[r.lesson];
    cards[i].hidden=!(filter.value===''||+filter.value===(!state?0:open(state)?1:2))||
      ![r.title,r.where,r.why,r.context,label(r),...r.lines].join(' ').toLowerCase().includes(term);
    if(!cards[i].hidden)count++;
   });
   root.querySelector('#bz-count').textContent=count?count+' egoera':'Ez dago emaitzarik';
  }
  query.oninput=filter.onchange=narrow;
 }
 function notebook(){
  const rows=HBEsaldiak.filter(r=>log[r.lesson]).sort((a,b)=>log[b.lesson].at-log[a.lesson].at);
  if(!rows.length)return '';
  return '<section class="paper bz-notes"><div class="row"><h2>Esaldi bizia</h2>'+link('#esaldiak','Egoera guztiak'+I('arrow',16),'back')+'</div>'+
   rows.slice(0,4).map(r=>{
    const s=log[r.lesson];
    return link(dest(r),'<strong>'+r.level+' · '+esc(r.title)+'</strong><span>'+(open(s)?'Jarraitu · '+stages[s.step]:'Osatuta · '+(s.oral?'Ahoz':'Idatziz'))+'</span>'+I('arrow',16),'bz-note');
   }).join('')+'</section>';
 }
 function start(r){
  return log[r.lesson]={step:0,order:B.shuffle([0,1]),runs:log[r.lesson]?.runs||0,at:Date.now()};
 }
 function commit(s){s.at=Date.now();if(canSave)save()}
 function page(id){
  const r=scene(id);
  if(!r)return catalogue(db.lv);
  const s=log[id]||start(r);
  if(!Array.isArray(s.order)||s.order.length!==2||!s.order.includes(0)||!s.order.includes(1))s.order=[0,1];
  const el=k=>root.querySelector('#bz-'+k);
  const button=(k,html,cls='primary')=>'<button type="button" class="'+cls+'" id="bz-'+k+'">'+html+'</button>';
  const next=()=>button('next',stages[s.step+1]+I('arrow',17));
  const lesson=()=>link('#fitxa/'+(r.unit||id),I('practice',16)+'Ikusi ikasgaia','back');
  const bar='<ol class="bz-steps">'+stages.map((t,i)=>'<li'+(i===s.step?' aria-current="step"':'')+' class="'+(i<s.step?'bz-done':'')+'"><b>'+(i<s.step?I('ok',14):i+1)+'</b>'+t+'</li>').join('')+'</ol>';
  const intro=(body)=>{
   show('<section class="bz-session"><div class="row">'+back('esaldiak/'+r.level,'Egoerak')+tag(r.level+' · '+r.where)+'</div>'+bar+
    '<div class="bz-stage'+(s.step?' bz-short':'')+'"><div class="bz-scene">'+art(r)+'<div>'+tag('Esaldi bizia')+'<h1>'+esc(r.title)+'</h1>'+(s.step<3?'<p>'+esc(r.context)+'</p>':'')+'</div></div>'+
    '<div class="bz-work">'+body+'</div></div>'+(!canSave?'<p class="meta">Saio honetan ez da aurrerapenik gordeko.</p>':'')+'</section>');
   if(el('next'))el('next').onclick=()=>{s.step++;commit(s);page(id)};
  };
  function reveal(){
   el('feedback').focus({preventScroll:true});
   el('feedback').scrollIntoView({block:'nearest'});
  }
  const picked=s.pick!==undefined;
  if(s.step===0){
   intro('<h2>Zer esango zenuke?</h2><p>Zein dator bat egoerarekin?</p>'+
    s.order.map((v,i)=>button('pick'+v,'<span>'+('AB'[i])+'</span>'+esc(r.lines[v]),'bz-option'+(picked&&v===0?' bz-good':s.pick===v?' bz-other':''))).join('')+
    (picked?'<div id="bz-feedback" tabindex="-1"><small>'+esc(r.who)+' · Erantzuna</small><blockquote>'+esc(r.replies[s.pick])+'</blockquote>'+
      '<strong>'+(s.pick?'Beste mezua behar zenuen':'Asmoa ulertu du')+'</strong><p>'+esc(r.why)+'</p><div class="rail">'+next()+lesson()+'</div></div>':''));
   s.order.forEach(v=>{
    const b=el('pick'+v);
    b.disabled=picked;
    b.onclick=()=>{
     if(s.pick!==undefined)return;
     s.pick=v;
     observe(question(r,0),r.lines[v],false);
     commit(s);page(id);reveal();
    };
   });
   return;
  }
  if(s.step===1){
   let current=[0,1,2,3].includes(s.mix)?s.mix:Number(s.pick===1);
   let prev=[0,1,2,3].includes(s.previous)?s.previous:current^1;
   intro('<h2>Esaldia zure esku</h2><p>Aldatu aukera bat. Ikusi zein hitz aldatu diren eta zergatik.</p>'+
    r.axes.map(([name,...options],i)=>'<fieldset><legend>'+esc(name)+'</legend>'+options.map((t,j)=>button('mix'+i+j,esc(t),'bz-toggle')).join('')+'</fieldset>').join('')+
    '<div id="bz-diff" aria-live="polite"></div><div class="rail">'+next()+button('listen',I('sound',16)+'Entzun','soft tiny')+'</div>'+
    '<details><summary>Zergatik?</summary><p>'+esc(r.why)+'</p>'+lesson()+'</details>');
   function render(){
    const pair=diff(r.lines[prev],r.lines[current]);
    el('diff').innerHTML=pair.map((words,k)=>'<div><small>'+(s.previous===undefined?(k?'Zure mezua':'Beste aukera'):(k?'Orain':'Lehen'))+'</small>'+words.map(([t,changed])=>changed?'<mark>'+esc(t)+'</mark>':esc(t)).join('')+'</div>').join('');
    for(let i=0;i<2;i++)for(let j=0;j<2;j++){
     const b=el('mix'+i+j);
     b.setAttribute('aria-pressed',String((current>>i&1)===j));
     b.onclick=()=>{
      if((current>>i&1)===j)return;
      s.previous=prev=current;current^=1<<i;s.mix=current;commit(s);
      window.speechSynthesis?.cancel();render();
     };
    }
   }
   render();el('listen').onclick=()=>speak(1,r.lines[current]);
   return;
  }
  if(s.step===2){
   const q=question(r,1,s.runs),done=s.gap!==undefined;
   intro('<h2>Beste egoera batean</h2><p>Osatu hutsunea hitzarekin edo atzizkiarekin. Saiatu aurreko esaldiei begiratu gabe.</p>'+
    '<form id="bz-form"><label for="bz-entry">'+esc(q.prompt)+'</label>'+
    (done?'':'<input id="bz-entry" required maxlength="64" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Falta den hitza"><div class="rail"><button class="primary">Egiaztatu</button>'+button('skip','Oraindik ez dakit','plain')+'</div>')+'</form>'+
    (done?'<div id="bz-feedback" tabindex="-1"><strong>'+(s.gap?'Asmatu duzu!':'Begiratu ereduari')+'</strong><blockquote>'+esc(q.prompt.replace('_____',q.answer.split(' / ')[0]))+'</blockquote>'+
     (q.answer.includes(' / ')?'<p>Onartutako formak · '+esc(q.answer)+'</p>':'')+'<p>'+esc(r.why)+'</p><div class="rail">'+next()+lesson()+'</div></div>':''));
   if(!done){
    function check(v){
     if(s.gap!==undefined)return;
     s.gap=B.match(q,v);
     observe(q,v,s.pick===1);
     finish('practice',r.title,{correct:Number(!s.pick)+Number(s.gap),total:2});
     commit(s);page(id);reveal();
     if(v&&!s.gap){
      const answer=document.createElement('p');
      answer.textContent='Zure erantzuna · '+v;
      el('feedback').prepend(answer);
     }
    }
    el('form').onsubmit=e=>{e.preventDefault();const v=B.clean(el('entry').value);if(v)check(v)};
    el('skip').onclick=()=>check('');
   }
   return;
  }
  if(s.step===3){
   intro('<details><summary>Hasierako egoera</summary><p>'+esc(HBSceneContext(r))+'</p></details><h2>Zure txanda</h2><p>'+esc(r.task)+'</p><div class="rail">'+button('talk',I('mic',18)+'Ahoz erantzun')+button('write',I('edit',18)+'Idatziz erantzun','soft')+'</div>'+
     '<small>Alderatu ereduarekin eta baloratu zeure lana. Grabazioa zuk bakarrik entzungo duzu, eta ez da kontuan gordeko.</small>');
   const respond=oral=>produce({
    id:'bizia-'+id+(oral?'-oral':'-text'),scene:id,title:r.title,tag:r.level+' · '+r.where+' · 4 / 4',back:'esaldia/'+id,
    oral,requireVoice:oral,textOnly:!oral,task:oral?'speaking':'writing',lead:'',text:r.task,model:r.model,checks:r.why,
    criteria:id==='aurkeztu'?['Nire izena esan dut','Non nagoen esan dut','Maialeni non dagoen galdetu diot']:['Eskatutakoari erantzun diot','Mezua solaskideari egokitu diot','Ñabardura zaindu dut · '+r.axes[0][1]+' / '+r.axes[0][2]],
    onDone(pts){
     if(s.step!==3)return;
     s.pts=pts;s.oral=oral;s.runs++;s.day=today();s.step=4;
     commit(s);page(id);
    }
   });
   el('talk').onclick=()=>respond(true);el('write').onclick=()=>respond(false);
   return;
  }
  const draft=s.oral?-1:allTexts().findIndex(t=>t.scene===r.lesson);
  const missed=s.pick||!s.gap,correct=Number(!s.pick)+Number(s.gap);
  const upcoming=db.reviews['bizia.'+id+'.1'];
  const pending=Object.values(db.reviews).some(x=>(x.card?.scene||x.card?.lesson)===id&&x.due<=today());
  const due=pending?'Gaur berrikusteko':upcoming?'Hurrengo errepasoa · '+new Date(upcoming.due*86400000).toISOString().slice(0,10):'';
  intro(tag('Egoera osatuta')+'<h2>'+esc(r.where)+' · '+completed(r.level)+' / '+list(r.level).length+'</h2>'+
   '<div class="bz-results"><div><strong>'+correct+' / 2</strong>Lehen saiakeran</div><div><strong>'+Number(s.pts)+' / 3</strong>Autoebaluazioa · '+(s.oral?'Ahoz':'Idatziz')+'</div></div>'+
   '<p>'+esc(r.why)+'</p><small>'+esc(due)+'</small><div class="rail">'+
   (pending?link('#review','Berrikusi'+I('repeat',16),'primary'):link('#esaldiak/'+r.level,'Beste egoera bat'+I('arrow',16),'primary'))+
   (missed?link('#sendotu/'+(r.unit||id),'Landu akatsa','soft'):lesson())+link('#notes','Koadernoa','back')+'</div>'+
   (draft>=0?btn('studioCopy',I('edit',16)+'Hobetu tailerrean','soft',draft):'')+
   btn('bzRestart',I('repeat',16)+'Berriro egin','plain',id));
 }
 function restart(id){
  const r=scene(id);
  if(!r||open(log[id]))return;
  commit(start(r));
  if(location.hash===dest(r))page(id);else location.hash=dest(r);
 }
 return {page,catalogue,home,notebook,restart};
}
