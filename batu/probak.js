'use strict';
function HBProbak({D,root,db,store,cloud,canSave,parse,esc,lines,back,link,btn,resource,show,uiTitle,finish,today,produce,startClock,say,go}){
 const enrolled=()=>cloud.internal?.()||cloud.profile?.()?.schoolStudent;
 const historyKey='sustrai-probak-v1';
 const records=()=>parse(store.getItem(historyKey),[]);
 const external=async(action,body={})=>{
  const {data,error}=await cloud.student('school'+action,body);
  if(error||!data||data.error)throw Error(data?.error==='changed'?'Proba aldatu egin da. Ireki bertsio berria.':'Ezin da proba kargatu. Egiaztatu konexioa eta saioa.');
  return data;
 };
 const texts=[
  {title:'Igerilekuko txandak',level:'A2',source:'Aste honetan, kiroldegiko igerileku txikia goizez bakarrik egongo da zabalik, 08:00etatik 12:00etara. Arratsaldeko haurren ikastaroak auzoko eskolan egingo dira, ohiko orduan. Igerileku handiak ez du aldaketarik izango.\n\nLarunbatean familia osoarentzako jolasak antolatuko ditugu. Izena emateko azken eguna osteguna da. Deitu edo etorri harrerara.',
   questions:[['Noiz erabil dezakezu igerileku txikia?','09:30ean','13:30ean','18:00etan',0,'Eguerdiko hamabietan itxiko dute.'],['Zer aldatuko da haurren saioetan?','Eguna','Lekua','Hasiera-ordua',1,'Eskolan izango dira, ordutegi berean.'],['Larunbatean parte hartzeko, zer egin daiteke?','Ostiralean deitu','Larunbatean izena eman','Asteazkenean harrerara joan',2,'Osteguna da azken eguna. Aurretik ere eman daiteke izena.']]},
  {title:'Geltoki bat gutxiago?',level:'B2',source:'Udala auzoaren ekialdeko bi geltoki elkartzea aztertzen ari da. Proba maiatzean hasiko litzateke, baldin eta oinezkoentzako bidea ordurako egokituta balego. Garraio zerbitzuaren kalkuluen arabera, autobusek bi minutu irabaziko lituzkete batez beste.\n\nAuzo elkarteak ez du asmoa baztertu, baina geltoki urrunenera oinez joan beharko luketenen denbora ere neurtzeko eskatu du. «Autobusean bi minutu aurreztea ez da beti lehenago iristea», adierazi du.\n\nProba eginez gero, hiru hilabeteren buruan erabakiko dute aldaketa behin betiko egin ala ez.',
   questions:[['Zeren mende dago maiatzean hastea?','Auzo elkartea desegitearen','Oinezkoen ibilbidea prest egotearen','Beste autobus bat erostearen',1,'«Baldin eta» egiturak bete beharreko baldintza ezartzen du.'],['Zer neurtu nahi du elkarteak?','Bidaia osoan ematen den denbora','Gidarien atsedenaldiak','Autobusaren batez besteko abiadura soilik',0,'Geltokirainoko tarteak ibilgailuan irabazitako denbora jan dezake.'],['Zer erabaki dute behin betiko?','Bi geltokiak kentzea','Aldaketa abuztuan egitea','Oraindik ez dute azken erabakia hartu',2,'Probaren ondoren hartuko litzateke erabakia. Ez nahasi proposamena eta erabakia.']]}
 ].map((t,i)=>({...t,id:'read'+i,kind:'reading',questions:t.questions.map(([prompt,a,b,c,answer,why])=>({prompt,options:[a,b,c],answer,why}))}));
 texts.push(...HBZubiak,...HBIrakurgaiak);
 const mediations=[...HBMediation,...HBZubiak.flatMap(t=>t.tasks)];
 const plans={
  A1:['12–25',8,2,1],A2:['25–45',12,3,1],B1:['60–80',20,5,2],B2:['70–90',25,20,2],C1:['70–90',25,20,2],C2:['80–110',30,10,3]
 };
 const practice=lv=>['A1','A2','C2'].includes(lv);
 const filterBar=(name,v)=>'<div class="rail">'+['all',...D.levels].map(l=>link('#'+name+'/'+l,l==='all'?'Denak':l,l===v?'primary tiny':'soft tiny')).join('')+'</div>';
 const chosen=(list,lv)=>list.filter(v=>lv==='all'||lv===v.level).sort((a,b)=>(b.level===db.lv)-(a.level===db.lv));
 function card(t,url){
  const last=records().find(x=>x.url===url);
  return resource(url,t.kind==='audio'?'ear':'book',t.title,t.level+(t.questions?' · '+t.questions.length+' galdera':'')+(last?' · '+last.right+'/'+last.total:' · A / B / C'));
 }
 async function catalog(kind,filter='all'){
  const target=root.querySelector('#hbPublished');if(!target||!enrolled()||!cloud.profile()?.active)return;
  target.textContent='Ikastetxeko probak kargatzen…';
  try{
   const {list}=await external('Catalog');
   const rows=list.filter(x=>x.kind===kind&&(filter==='all'||x.level===filter)).sort((a,b)=>(b.level===db.lv)-(a.level===db.lv));
   target.innerHTML=rows.length?'<h2>Ikastetxeko probak</h2><div class="grid list">'+rows.map(t=>card(t,'#proba/'+t.id)).join('')+'</div>':'';
  }catch(e){target.textContent=e.message}
 }
 function reading(arg){
  const filter=D.levels.includes(arg)?arg:'all';
  show(uiTitle('Irakurmena','ULERMEN-PROBAK')+'<p>Irakurri testua eta hautatu erantzun bakarra galdera bakoitzean.</p>'+filterBar('irakurri',filter)+'<div id="hbPublished"></div><h2>HitzBira</h2><div class="grid list">'+chosen(texts,filter).map(t=>card(t,'#proba/'+t.id)).join('')+resource('/irakurmena/','book','Irakurmen-tailerra','Testu gehiago eta azterketak')+'</div>');
  catalog('reading',filter);
 }
 function audio(i){
  const [level,title,source]=D.media[i];run({id:'eoia'+i,level,title,source,kind:'audio',questions:HBEntzun[i]},'#audio/'+i);
 }
 async function open(id){
  const local=[...texts,...HBIrratia].find(t=>t.id===id);
  if(local)return run(local,'#proba/'+id);
  show('<section id="hbLoad" class="paper">Proba kargatzen…</section>');
  const loading=root.querySelector('#hbLoad');
  try{
   if(!enrolled())throw Error('Hasi saioa ikastetxeko kontuarekin.');
   const t=await external('Open',{id});
   if(loading.isConnected)run(t,'#proba/'+id);
  }catch(e){loading.innerHTML='<p>'+esc(e.message)+'</p>'+back('practice','Landu')}
 }
 function run(t,url){
  const audio=t.kind==='audio',qs=t.questions,origin=audio?'listen':'irakurri',title=audio?'Entzumena':'Irakurmena';
  const draft='sustrai-proba-draft-'+t.id,progress=parse(store.getItem(draft),{});
  const answers=progress?.rev===(t.revision||'local1')&&progress.answers?.length===qs.length?progress.answers:Array(qs.length).fill(null);
  const extra=t.credit?'<p>'+link(t.credit,'Euskadi Irratia · EITB','back')+' · '+(t.end?'00:00 – '+Math.floor(t.end/60)+':'+String(Math.floor(t.end%60)).padStart(2,'0'):'Saio osoa')+'</p>':t.strategy?'<details><summary>Irakurtzeko estrategia</summary><p>'+esc(t.strategy)+'</p></details>':'';
  const control=audio?'<audio id="track" controls preload="metadata" src="'+esc(t.source)+'"></audio><div class="rail">'+btn('rewind','−10 s','soft tiny')+btn('speed','0,8×','soft tiny')+btn('speed','1×','soft tiny','1')+btn('bookmark','Markatu','soft tiny')+btn('frommark','Errepikatu','soft tiny')+'</div><small id="clip" role="status"></small>':'<div class="hb-passage" tabindex="0">'+lines(t.source)+'</div>';
  show(back(origin,title)+'<div class="hb-exam"><section class="paper hb-source">'+uiTitle(t.title,t.level+' · '+title)+'<p>'+(audio?'Irakurri galderak. Entzun behin ideia nagusia ulertzeko eta bigarrenez xehetasunak egiaztatzeko.':'Irakurri pasartea eta bilatu aukera bakoitza frogatzeko aztarnak.')+'</p>'+control+extra+
   (audio&&!t.revision&&!t.credit?'<p>'+link(D.exams.EOI[3],'Audioa · EAEko HEOak','back')+' · HitzBiraren galderak</p>':'')+
   '<div class="hb-progress"><strong id="hbCount"></strong><progress max="'+qs.length+'" aria-label="Erantzundako galderak"></progress></div><div class="hb-jump">'+qs.map((_,i)=>'<button type="button" aria-label="'+(i+1)+'. galdera">'+(i+1)+'</button>').join('')+'</div></section>'+
   '<form id="hbPaper"><p>Galdera bakoitzean, markatu A, B edo C. Bidali aurretik alda ditzakezu erantzunak.</p>'+
   qs.map((v,i)=>'<fieldset><legend>'+(i+1)+'. '+esc(v.prompt)+'</legend>'+v.options.map((o,j)=>'<label><input type="radio" name="q'+i+'" value="'+j+'" '+(answers[i]===j?'checked':'')+'><b>'+'ABC'[j]+'</b><span>'+esc(o)+'</span></label>').join('')+'<div class="hb-why"></div></fieldset>').join('')+
   '<div id="hbSubmit"><p role="status"></p><button class="primary" type="submit">Bidali eta zuzendu</button></div><div tabindex="-1" id="hbScore"></div></form></div>');
  const form=root.querySelector('#hbPaper'),sets=[...form.querySelectorAll('fieldset')],buttons=[...root.querySelectorAll('.hb-jump button')],foot=form.querySelector('#hbSubmit'),result=form.querySelector('#hbScore');
  const label=root.querySelector('#hbCount'),bar=root.querySelector('progress'),track=root.querySelector('#track');
  if(track&&t.end){
   track.ontimeupdate=()=>{if(track.currentTime>=t.end){track.pause();track.currentTime=0}};
  }
  if(track)track.onerror=()=>{const el=track.parentElement?.querySelector('#clip');if(el)el.textContent='Ezin da audioa erreproduzitu. Egiaztatu konexioa edo itzuli zerrendara.'};
  const jump=i=>{sets[i].scrollIntoView({block:'center'});sets[i].querySelector('input:checked,input')?.focus({preventScroll:true})};
  function update(){
   bar.value=answers.filter(Number.isInteger).length;label.textContent=bar.value+' / '+qs.length+' erantzunda';
   buttons.forEach((b,i)=>{b.classList.toggle('filled',Number.isInteger(answers[i]));b.onclick=()=>jump(i)});
  }
  update();
  form.onchange=e=>{
   answers[Number(e.target.name.slice(1))]=Number(e.target.value);update();foot.querySelector('p').textContent='';
   if(canSave)store.setItem(draft,JSON.stringify({rev:t.revision||'local1',answers}));
  };
  form.onsubmit=async e=>{
   e.preventDefault();if(foot.hidden||foot.querySelector('button').disabled)return;
   const missing=answers.findIndex(v=>![0,1,2].includes(v));
   if(missing>=0){foot.querySelector('p').textContent='Erantzun galdera guztiei.';say((missing+1)+'. galdera falta da.');jump(missing);return}
   foot.querySelector('button').disabled=true;sets.forEach(s=>s.disabled=true);
   try{
    const key=t.revision?(await external('Grade',{id:t.id,revision:t.revision,answers})).key:qs;
    if(!form.isConnected)return;
    const mistakes=[];
    sets.forEach((set,i)=>{
     const {answer,why}=key[i],ok=answers[i]===answer;
     const opts=set.querySelectorAll('label');opts[answer].classList.add('correct');
     if(!ok){opts[answers[i]].classList.add('incorrect');mistakes.push({prompt:qs[i].prompt,picked:qs[i].options[answers[i]],answer:qs[i].options[answer],why})}
     buttons[i].classList.add(ok?'correct':'incorrect');
     set.querySelector('.hb-why').innerHTML='<strong>'+(ok?'Zuzen':'Zure aukera · '+'ABC'[answers[i]]+' — Zuzena · '+'ABC'[answer])+'</strong><p>'+esc(why)+'</p>';
    });
    const total=qs.length,right=total-mistakes.length;
    const index=HBZubiak.indexOf(t);
    const follow=index>=0?'<h3>Orain, eman mezua</h3><div class="rail">'+[0,1].map(n=>link('#bitartekotza/'+(HBMediation.length+index*2+n),n?'Ahoz azaldu':'Mezua idatzi','soft')).join('')+'</div>':'';
    foot.hidden=true;result.innerHTML='<h2>'+right+' / '+total+' zuzen</h2><p>'+(mistakes.length?'Begiratu zuzenketak eta bilatu azalpen bakoitzaren aztarna.':'Oso ondo! Galdera guztiak asmatu dituzu.')+'</p><div class="rail"><button type="button" class="primary">Berrikusi</button>'+link(url,'Saiatu berriro')+link('#notes','Koadernoa')+'</div>'+follow;
    result.querySelector('button').onclick=()=>jump(Math.max(0,answers.findIndex((a,i)=>a!==key[i].answer)));
    result.focus();result.scrollIntoView({block:'center'});
    const stat=db.stats[audio?'listening':'reading']??={right:0,total:0};
    stat.total+=total;stat.right+=right;
    if(canSave){
     const rows=[{title:t.title,url,day:today(),right,total,mistakes},...records()].slice(0,25);
     while(rows.length>1&&JSON.stringify(rows).length>225000)rows.pop();
     store.setItem(historyKey,JSON.stringify(rows));store.removeItem(draft);
    }
    finish(audio?'audio':'reading',t.title,{correct:right,total});cloud.flush?.();
   }catch(error){sets.forEach(s=>s.disabled=false);foot.querySelector('button').disabled=false;foot.querySelector('p').textContent=error.message}
  };
 }
 function notebook(){
  const rows=records();if(!rows.length)return '';
  return '<h2>Ulermen-probak</h2><section class="paper">'+rows.slice(0,8).map(t=>'<details><summary>'+esc(t.title)+' · '+esc(t.right)+' / '+esc(t.total)+'</summary>'+t.mistakes.map(m=>'<p><b>'+esc(m.prompt)+'</b><br>'+esc(m.picked)+' → '+esc(m.answer)+'<br>'+esc(m.why)+'</p>').join('')+(/^#(?:audio|proba)\/[a-z\d-]+$/.test(t.url)?link(t.url,'Errepikatu','soft tiny'):'')+'</details>').join('')+'</section>';
 }
 function mediation(id){
  if(!/^(?:0|[1-9]\d?)$/.test(id)||!mediations[+id]){
   const filter=D.levels.includes(id)?id:'all';
   const list=chosen(mediations.map((v,i)=>({...v,i})),filter);
   show(back('exam/EOI','HEO · EOI')+uiTitle('Bitartekotza','HEO · EOI')+'<section class="paper"><h2>Norentzat eta zertarako?</h2><p>Irakurri iturria. Aukeratu hartzaileak behar dituen datuak eta azaldu zeure hitzekin, iritzirik gehitu gabe. Amaieran, alderatu eredua eta berrikusi zure lana.</p><p class="meta">HitzBiraren praktika-atazak. A1, A2 eta C2 mailetako denborak orientagarriak dira. Ahozkoan, B2 eta C1 mailetako 20 minutuak bakarrizketarekin partekatzen dira azterketan.</p>'+link(D.exams.EOI[3],'EAEko HEOen azterketa-ereduak','back')+'</section>'+filterBar('bitartekotza',filter)+'<div class="grid list">'+list.map(({i,oral,level,title})=>{
    const [range,time,,minutes]=plans[level];
    return resource('#bitartekotza/'+i,oral?'mic':'edit',title,level+' · '+(practice(level)?'Praktika':'HEO')+' · '+(oral?'Ahozkoa · '+minutes+' min':'Idatziz · '+range+' hitz · '+time+' min'));
   }).join('')+'</div>');return;
  }
  const m=mediations[+id],[range,time,prep,minutes]=plans[m.level];
  const criteria=[m.check,'Nire hitzekin eman dut mezua, datuak aldatu eta nire iritzia gehitu gabe.','Hartzailearentzako erregistro egokia erabili dut, ideiak ondo lotuta.'];
  const start=()=>{
   produce({...m,criteria,task:m.oral?'speaking':'writing',id:'eoi-med-'+id,back:'bitartekotza',title:m.title,tag:(practice(m.level)?'Praktika · ':'HEO · ')+m.level+' · '+(m.oral?'AHOZKO BITARTEKOTZA':'IDATZIZKO BITARTEKOTZA'),
    lead:m.lead+(m.oral?' Prestatu eskema. Azalpena · '+minutes+' min.':' Idatzi '+range+' hitz.'),
    time:m.oral?prep:time,textOnly:!m.oral,mediation:true,checks:m.check,min:m.oral?0:range});
   if(m.oral){
    const box=document.createElement('div');box.className='hb-prep';
    box.innerHTML='<p>Prestaketa · '+prep+' min. Prest zaudenean, hasi ahozko txanda eta grabatu edo hitz egin ozen.</p><button type="button" class="soft">Hasi '+minutes+' minutuko txanda</button>';
    root.querySelector('.hb-answer').prepend(box);
    box.querySelector('button').onclick=()=>{box.textContent='Ahozko txanda · '+minutes+' min';startClock(minutes*60,()=>{root.querySelector('#clock').textContent='Txanda amaituta';say('Bukatu azalpena eta alderatu ereduarekin.')})};
   }
  };
  start();
 }
 return {texts,mediations,reading,audio,open,catalog,mediation,notebook};
}
