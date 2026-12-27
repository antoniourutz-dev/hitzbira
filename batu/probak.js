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
 texts.push(...HBZubiak,...HBIrakurgaiak,...HBAhotsak.map(x=>x.reading));
 const collection=HBPrivateAudio({show,root,esc,link,back,run,go,cloud,say});
 const current=(lv)=>HBAhotsak.find(x=>x.level===lv)||HBAhotsak[0];
 function nextTask(level){
  const u=current(level),audio='#proba/'+u.audio.id,reading='#proba/'+u.reading.id;
  const done=url=>records().some(x=>x.url===url);
  const started=t=>store.getItem('sustrai-proba-draft-'+t.id);
  if(started(u.reading)||(!started(u.audio)&&done(audio)&&!done(reading)))return {url:reading,label:'2 / 3 · Irakurri',title:u.reading.title};
  if(!started(u.audio)&&done(reading)&&done(audio)&&!store.getItem('sustrai-ibilbidea-lotu-'+level))return {url:'#lotu/'+level,label:'3 / 3 · Idatzi',title:u.reading.title};
  if(!started(u.audio)&&done(audio)&&done(reading))return {url:'#listen/'+level,label:'Entzumena',title:'Aukeratu beste saio bat'};
  return {url:audio,label:started(u.audio)?'Jarraitu entzuten':'1 / 3 · Entzun',title:u.audio.title};
 }
 function trail(level,reading=false){
  const u=current(level),t=reading?u.reading:u.audio;
  const path='#proba/'+t.id,last=records().find(x=>x.url===path);
  const completed=records().some(x=>x.url==='#proba/'+u.reading.id);
  const resume=last&&!reading&&!completed?'<p>'+link('#proba/'+u.reading.id,'Jarraitu · 2 / 3 · Irakurri →','primary')+'</p>':last&&completed?'<p>'+link('#lotu/'+level,'3 / 3 · Idatzi →','primary')+'</p>':'';
  const started=store.getItem('sustrai-proba-draft-'+t.id);
  return '<section class="hb-trail"><div><div class="eyebrow">'+esc(level)+' · '+(reading?'2 / 3 · IRAKURRI':'1 / 3 · ENTZUN')+'</div><h2>'+esc(t.title)+'</h2><p>'+esc(t.strategy)+'</p><div class="rail">'+link(path,started?'Jarraitu →':last?'Errepikatu · '+last.right+'/'+last.total+' →':reading?'Hasi irakurtzen →':'Hasi entzuten →','primary')+
   link('#proba/'+(reading?u.audio.id:u.reading.id),reading?'Entzun aurretik':'Irakurri testua','back')+'</div></div>'+
   '<div class="hb-route"><b>Entzun · Irakurri · Idatzi</b><p>'+esc(u.example)+'</p>'+(resume||link('#lotu/'+level,'Idazteko erronka →','back'))+'</div></section>';
 }
 function transfer(level){
  const u=current(level);
  produce({id:'lotu-'+u.level,tag:u.level+' · 3 / 3 · IDATZI',title:u.reading.title,lead:u.prompt,text:u.reading.source+'\n\nAdibidea · '+u.example,model:u.model,checks:u.goal,criteria:[u.goal,'Hartzailea kontuan hartu dut.','Nire hitzekin azaldu dut.'],back:'proba/'+u.reading.id});
 }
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
  show(uiTitle('Irakurmena','ULERMEN-PROBAK')+'<p>Irakurri testua eta hautatu erantzun bakarra galdera bakoitzean.</p>'+filterBar('irakurri',filter)+trail(filter==='all'?db.lv:filter,true)+'<div id="hbPublished"></div><h2>HitzBira</h2><div class="grid list">'+chosen(texts,filter).map(t=>card(t,'#proba/'+t.id)).join('')+resource('/irakurmena/','book','Irakurmen-tailerra','Testu gehiago eta azterketak')+'</div>');
  catalog('reading',filter);
 }
 function audio(i){
  const [level,title,source]=D.media[i];run({id:'eoia'+i,level,title,source,kind:'audio',questions:HBEntzun[i]},'#audio/'+i);
 }
 async function open(id){
  const local=[...texts,...HBIrratia,...HBAhotsak.map(u=>u.audio)].find(t=>t.id===id);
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
  const audio=t.kind==='audio',qs=t.questions,origin=t.local?'bilduma':(audio?'listen':'irakurri')+(t.by||t.follow?'/'+t.level:''),title=t.local?'Nire entzunaldiak':audio?'Entzumena':'Irakurmena';
  const draft='sustrai-proba-draft-'+t.id,progress=t.local?t.session.get('draft-'+t.id):parse(store.getItem(draft),{});
  const free=t.local&&qs[0].answer===-1;
  const answers=progress?.rev===(t.revision||'local1')&&progress.answers?.length===qs.length?progress.answers:Array(qs.length).fill(null);
  const extra=t.by?'<details class="hb-source-note"><summary>Jatorria eta lizentzia</summary><p>'+link(t.credit,esc(t.by),'back')+' · '+esc(t.range)+' · MP3 mono, 24 kHz. Pasartea eta laburpena egokituta. '+link('https://creativecommons.org/licenses/by-sa/4.0/','CC BY-SA 4.0','back')+'</p></details>':t.local?'':t.credit?'<p>'+link(t.credit,'Euskadi Irratia · EITB','back')+' · '+(t.end?'00:00 – '+Math.floor(t.end/60)+':'+String(Math.floor(t.end%60)).padStart(2,'0'):'Saio osoa')+'</p>':t.strategy?'<details><summary>Irakurtzeko estrategia</summary><p>'+esc(t.strategy)+'</p></details>':'';
  const fmt=n=>Math.floor(n/60)+':'+String(Math.floor(n%60)).padStart(2,'0');
  const control=audio?'<audio id="track" aria-label="Entzungaia" controls preload="metadata"'+(t.by?'':' src="'+esc(t.source)+'"')+'></audio><div class="rail">'+(t.by?'<button type="button" class="soft tiny" id="hbSegment">Pasartea · '+fmt(t.start)+' – '+fmt(t.end)+'</button>':'')+btn('rewind','−10 s','soft tiny')+btn('speed','0,8×','soft tiny')+btn('speed','1×','soft tiny','1')+btn('bookmark','Markatu','soft tiny')+btn('frommark','Errepikatu','soft tiny')+'</div><small id="clip" role="status"></small>':'<div class="hb-passage" tabindex="0">'+lines(t.source)+'</div>';
  show(back(origin,title)+'<div class="hb-exam"><section class="paper hb-source">'+uiTitle(t.title,t.level+' · '+title)+'<p>'+(audio&&t.strategy?esc(t.strategy):audio?'Irakurri galderak. Entzun behin ideia nagusia ulertzeko eta bigarrenez xehetasunak egiaztatzeko.':'Irakurri pasartea eta bilatu aukera bakoitza frogatzeko aztarnak.')+'</p>'+control+extra+
   (audio&&!t.revision&&!t.credit&&!t.local?'<p>'+link(D.exams.EOI[3],'Audioa · EAEko HEOak','back')+' · HitzBiraren galderak</p>':'')+
   '<div class="hb-progress"><strong id="hbCount"></strong><progress max="'+qs.length+'" aria-label="Erantzundako galderak"></progress></div><div class="hb-jump">'+qs.map((_,i)=>'<button type="button" aria-label="'+(i+1)+'. galdera">'+(i+1)+'</button>').join('')+'</div></section>'+
   '<form id="hbPaper"><p>'+(free?'Azaldu zeure hitzekin. Gero, alderatu ereduekin.':'Markatu A, B edo C. Bidali aurretik alda ditzakezu erantzunak.')+'</p>'+
   qs.map((v,i)=>'<fieldset><legend>'+(i+1)+'. '+esc(v.prompt)+'</legend>'+(free?'<textarea rows="4" name="q'+i+'" aria-label="'+esc(v.prompt)+'" maxlength="1800">'+esc(answers[i])+'</textarea>':v.options.map((o,j)=>'<label><input type="radio" name="q'+i+'" value="'+j+'" '+(answers[i]===j?'checked':'')+'><b>'+'ABC'[j]+'</b><span>'+esc(o)+'</span></label>').join(''))+'<div class="hb-why"></div></fieldset>').join('')+
   '<div id="hbSubmit"><p role="status"></p><button class="primary" type="submit">'+(free?'Alderatu ereduekin':'Bidali eta zuzendu')+'</button></div><div tabindex="-1" id="hbScore"></div></form></div>');
  const form=root.querySelector('#hbPaper'),sets=[...form.querySelectorAll('fieldset')],buttons=[...root.querySelectorAll('.hb-jump button')],foot=form.querySelector('#hbSubmit'),result=form.querySelector('#hbScore');
  const label=root.querySelector('#hbCount'),bar=root.querySelector('progress'),track=root.querySelector('#track');
  let limit=t.end||0;
  const seek=(at,to)=>{
   limit=to||t.end||0;
   if(!track.readyState){say('Itxaron audioa kargatu arte.');return}
   track.currentTime=at;
   track.play().catch(()=>say('Ezin izan da audioa erreproduzitu. Sakatu erreproduzitzeko botoia.'));
  };
  if(track){
   track.dataset.floor=t.start||0;
   if(t.by){
    const button=root.querySelector('#hbSegment');
    button.disabled=true;
    track.addEventListener('loadedmetadata',()=>button.disabled=false,{once:true});
    HBClips.mount(track,t);
    button.onclick=()=>seek(t.start,t.end);
   }
   track.ontimeupdate=()=>{
    if(!track.paused&&limit&&track.currentTime>=limit){
     track.pause();if(limit===t.end)track.currentTime=t.start||0;
     limit=t.end||0;
    }
   };
   if(!t.by&&t.end)track.onplay=()=>{if(track.currentTime>=t.end)track.currentTime=0};
   track.onerror=()=>{const el=track.parentElement?.querySelector('#clip');if(el)el.textContent='Ezin da audioa erreproduzitu. Egiaztatu fitxategia edo konexioa.'};
  }
  const jump=i=>{sets[i].scrollIntoView({block:'center'});sets[i].querySelector('input:checked,input,textarea')?.focus({preventScroll:true})};
  const filled=v=>free?!!v?.trim():[0,1,2].includes(v);
  function update(){
   bar.value=answers.filter(filled).length;label.textContent=bar.value+' / '+qs.length+' erantzunda';
   buttons.forEach((b,i)=>{b.classList.toggle('filled',filled(answers[i]));b.onclick=()=>jump(i)});
  }
  update();
  form.oninput=e=>{
   answers[Number(e.target.name.slice(1))]=free?e.target.value:Number(e.target.value);update();foot.querySelector('p').textContent='';
   if(t.local)t.session.set('draft-'+t.id,{rev:'local1',answers});
   else if(canSave)store.setItem(draft,JSON.stringify({rev:t.revision||'local1',answers}));
  };
  form.onsubmit=async e=>{
   e.preventDefault();if(foot.hidden||foot.querySelector('button').disabled)return;
   const missing=answers.findIndex(v=>!filled(v));
   if(missing>=0){foot.querySelector('p').textContent='Erantzun galdera guztiei.';say((missing+1)+'. galdera falta da.');jump(missing);return}
   foot.querySelector('button').disabled=true;form.querySelectorAll('input,textarea').forEach(el=>el.disabled=true);
   try{
    const key=t.revision?(await external('Grade',{id:t.id,revision:t.revision,answers})).key:qs;
    if(!form.isConnected)return;
    const mistakes=[];
    track?.pause();
    sets.forEach((set,i)=>{
     const {answer,why}=key[i],ok=answers[i]===answer;
     const stamp=audio&&t.credit&&!t.by?/^(\d+):(\d+)\s*·/.exec(why):null;
     const start=stamp?Math.max(0,Number(stamp[1])*60+Number(stamp[2])-1):key[i].start;
     const stop=stamp?Math.min(t.end||Infinity,start+14):key[i].stop;
     const hint=set.querySelector('.hb-why');
     if(!free){
      const opts=set.querySelectorAll('label');opts[answer].classList.add('correct');
      if(!ok){opts[answers[i]].classList.add('incorrect');mistakes.push({prompt:qs[i].prompt,picked:qs[i].options[answers[i]],answer:qs[i].options[answer],why})}
      buttons[i].classList.add(ok?'correct':'incorrect');
     }
     hint.innerHTML='<strong>'+(free?'Eredu bat':ok?'Zuzen':'Zure aukera · '+'ABC'[answers[i]]+' — Zuzena · '+'ABC'[answer])+'</strong><p>'+esc(why)+'</p>';
     if(track&&Number.isFinite(start)&&stop>start){
      const btn=document.createElement('button');btn.type='button';btn.className='soft tiny hb-evidence';
      btn.textContent='Entzun berriro · '+fmt(start)+' – '+fmt(stop);
      btn.onclick=()=>seek(start,stop);hint.append(btn);
     }
    });
    if(t.summary||t.local){
     const transcript=document.createElement('details');transcript.className='hb-source-note';
     transcript.innerHTML=t.local?'<summary>Transkripzioa · automatikoa</summary><p>Entzun jatorrizkoa. Izenak, hitzak eta denborak oker egon daitezke.</p>':
      '<summary>Entzundakoa hitz gutxitan</summary><p>'+esc(t.summary)+'</p>';
     if(t.local)t.cues.forEach(([at,line],n)=>{
      const p=document.createElement('p'),bt=document.createElement('button');bt.type='button';bt.className='soft tiny';
      bt.textContent=fmt(at);bt.onclick=()=>seek(at,t.cues[n+1]?.[0]);p.append(bt,' ',line);transcript.append(p);
     });
     root.querySelector('.hb-source').append(transcript);
     const read=document.createElement('button');read.type='button';read.className='soft tiny';read.textContent=t.local?'Ikusi transkripzioa':'Irakurri laburpena';
     read.onclick=()=>{transcript.open=true;transcript.scrollIntoView({block:'center'});transcript.querySelector('summary').focus({preventScroll:true})};
     result.after(read);
    }
    const total=qs.length,right=total-mistakes.length;
    const index=HBZubiak.indexOf(t);
    const follow=t.next?link('#proba/'+t.next,'2 / 3 · Irakurri →','primary'):t.follow?link('#lotu/'+t.level,'3 / 3 · Idatzi →','primary'):t.after?link(t.after,'Hurrengo audioa →','primary'):index>=0?'<h3>Orain, eman mezua</h3><div class="rail">'+[0,1].map(n=>link('#bitartekotza/'+(HBMediation.length+index*2+n),n?'Ahoz azaldu':'Mezua idatzi','soft')).join('')+'</div>':'';
    foot.hidden=true;result.innerHTML='<h2>'+(free?'Alderatu erantzunak':right+' / '+total+' zuzen')+'</h2><p>'+(free?'Ez dago automatikoki emandako notarik. Egiaztatu ideia nagusiak eta entzun pasarteak berriro.':mistakes.length?'Begiratu zuzenketak eta bilatu azalpen bakoitzaren aztarna.':'Oso ondo! Galdera guztiak asmatu dituzu.')+'</p><div class="rail"><button type="button" class="primary">Berrikusi</button>'+link(url,'Saiatu berriro')+(t.local?link('#bilduma','Bildumara'):link('#notes','Koadernoa'))+'</div>'+follow;
    result.querySelector('button').onclick=()=>jump(Math.max(0,answers.findIndex((a,i)=>a!==key[i].answer)));
    result.focus();result.scrollIntoView({block:'center'});
    if(t.local){
     t.session.delete('draft-'+t.id);t.session.set('done-'+t.id,free?'Eredua ikusita':right+'/'+total);t.remember();return;
    }
    if(t.follow){
     const ref=document.createElement('details');ref.className='hb-source-note';
     ref.innerHTML='<summary>Loturak aukeratu</summary><p>Beste arrazoi bat emateko, «gainera». Ondorioa ateratzeko, «beraz». Bi ikuspegi kontrastatzeko, «aldiz».</p><p>'+esc(current(t.level).example)+'</p>'+link('https://www.euskaltzaindia.eus/index.php?Itemid=1675&kodea=4212&lang=eu&option=com_liburuak&task=gramatika','Euskaltzaindia · Lokailuak, 42.12 ↗','back');
     result.append(ref);
    }
    const stat=db.stats[audio?'listening':'reading']??={right:0,total:0};
    stat.total+=total;stat.right+=right;
    if(canSave){
     const rows=[{title:t.title,url,day:today(),right,total,mistakes},...records()].slice(0,25);
     while(rows.length>1&&JSON.stringify(rows).length>225000)rows.pop();
     store.setItem(historyKey,JSON.stringify(rows));store.removeItem(draft);
    }
    finish(audio?'audio':'reading',t.title,{correct:right,total});cloud.flush?.();
   }catch(error){form.querySelectorAll('input,textarea').forEach(el=>el.disabled=false);foot.querySelector('button').disabled=false;foot.querySelector('p').textContent=error.message}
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
 return {texts,mediations,reading,audio,open,catalog,mediation,notebook,trail,nextTask,collection,transfer,card};
}
