'use strict';
// Practice first, reveal afterwards. Free responses use self-review only.
function HBIdazEskola({esc,btn,root,start,parse,set,openDraft,open,local,status,words}){
 const {cases,genres,links}=HBIdazketa;
 const $=id=>document.getElementById(id);
 const store='sustrai-tailerra-eskola-v1',log=parse(store,{});
 const steps=['Sarrera','Garapena','Lokailuak','Sinonimia','Gramatika','Amaiera','Erregistroa'];
 const get=id=>cases.find(c=>c.id===id);
 const count=c=>steps.filter((_,i)=>log[c.id+i]?.pass).length;
 const gaps=()=>cases.flatMap(c=>steps.flatMap((_,i)=>log[c.id+i]?.pass===false?[[c,i]]:[]));
 const page=(key,content)=>{
  start('eskola',content);
  history.replaceState(null,'','?eskola='+key);
 };
 const shuffle=arr=>{
  const out=arr.slice();
  for(let i=out.length-1;i>0;i--){
   const j=Math.floor(Math.random()*(i+1));[out[i],out[j]]=[out[j],out[i]];
  }
  return out;
 };
 const nav=(act,label,selected=false)=>btn(act,label,selected?'is-on':'');
 const tag=t=>`<small class="ik-kicker">${esc(t)}</small>`;
 const call=(act,label)=>btn(act,label,'hb-go');
 const genreOptions=id=>Object.entries(genres).map(([k,g])=>`<option value="${k}" ${k===id?'selected':''}>${g[0]}</option>`).join('');
 const guide=(id,full=false)=>{
  const [name,who,intro,body,end,sample,avoid]=genres[id];
  return `<article class="ik-guide">${tag('Testu mota')}<h3>${name}</h3><p>${who}</p>
   <ol>${[intro,body,end].map((t,i)=>`<li><b>${['Sarrera','Garapena','Amaiera'][i]}</b><br>${t}</li>`).join('')}</ol>
   ${full?`<div class="ik-pair"><div>${tag('Desegokia hemen')}<p>${avoid}</p></div><div>${tag('Egokiagoa')}<p>${sample}</p></div></div>`:''}</article>`;
 };
 const bridge=c=>c.join+', '+c.effect;
 const passage=c=>[c.opening,c.first+' '+c.second+' '+bridge(c),c.end];
 const model=c=>`<section class="ik-model">${tag('Testu zatiak · Ez da idazlan osoa')}${passage(c).map((text,i)=>`<p><b>${['Sarrera','Garapena','Amaiera'][i]}</b><br>${esc(text)}</p>`).join('')}<p>${links[c.join][3]}</p></section>`;
 function whole(c){
  const blocks=HBIdazEreduak[c.id];
  if(!blocks)return '';
  const n=words(blocks.map(row=>row[1]).join(' '));
  return `<details class="hb-fold ik-annotated"><summary>${c.title} · ${n} hitz inguru</summary>
   <p>${c.brief}</p><label><input type="checkbox" class="ikShowNotes" checked> Erakutsi azalpenak</label>
   ${blocks.map(([label,paragraph,note],i)=>`<div><p>${esc(paragraph)}</p><aside><b>${i+1} · ${label}</b><p>${note}</p></aside></div>`).join('')}
   <div class="hb-row">${btn('ikas:'+c.id,'Landu zatika')+call('ikwrite:'+c.id,'Nire bertsioa →')}</div></details>`;
 }
 const gallery=()=>`<details class="hb-fold ik-gallery"><summary>4 idazlan oso · Paragrafoz paragrafo</summary><p>Irakurri azalpenekin. Ezkutatu oharrak gero eta identifikatu zati bakoitzaren zeregina.</p>${['c1','c4','c7','c10'].map(k=>whole(get(k))).join('')}</details>`;
 const notes=c=>HBIdazOharrak[cases.indexOf(c)];
 const lexicon=()=>`<div class="ik-lex">${Object.entries(links).map(([k,[f,alt,example,note]])=>`<details><summary>${k} · ${f}</summary><p>${note}</p><blockquote>${example}</blockquote><small>Beste aukera bat · ${alt}</small></details>`).join('')}</div>`;
 const vocab=()=>`<p>Testuinguruari erreparatu. Ez dira beti trukagarriak. Begiratu kasua eta aditzaren osagarriak ere.</p>${cases.map(c=>`<p><b>${c.word[0]} → ${c.word[1]}</b><br><small>${c.title} · ${notes(c)[0]}</small></p>`).join('')}`;
 function feature(){
  const done=cases.reduce((a,c)=>a+count(c),0);
  const next=cases.find(c=>c.id===log.last&&count(c)<steps.length)||cases.find(c=>count(c)>0&&count(c)<steps.length)||cases.find(c=>count(c)<steps.length)||cases[0];
  return `<section class="ik-feature"><div>${tag('Idazten ikasi · C1')}<h2>Lehen lerrotik azken hitzera</h2><p>24 egoera, 8 testu mota eta 168 ariketa. Landu paragrafo bat aldi bakoitzean, eta eraman ikasitakoa zure idazlanera.</p><div class="hb-row">${call('ikas:'+next.id,done?'Jarraitu ikasten →':'Lehen ariketa →')+btn('azproba:C1','Azterketa prestatu')}</div></div><div class="ik-tally"><strong>${done} / 168</strong><progress value="${done}" max="168"></progress><small>5 ariketa zuzenduta eta 2 autoebaluazio egoerako</small></div></section>`;
 }
 function dashboard(key=''){
  const filter=Object.hasOwn(genres,key)?key:'',pending=gaps();
  const shown=cases.filter(c=>!filter||c.genre===filter);
  page(filter,feature()+gallery()+`<div class="hb-row hb-apart"><h2>Idazketa ibilbideak</h2>${pending.length?call('ikretry','Berrikusi · '+pending.length):''}</div>
   <div class="ik-pills">${nav('eskola','Denak',!filter)+Object.entries(genres).map(([k,g])=>nav('eskola:'+k,g[0],k===filter)).join('')}</div>
   ${filter?guide(filter,true):''}
   <div class="ik-grid">${shown.map(c=>`<article>${tag(genres[c.genre][0])}<h3>${esc(c.title)}</h3><p>${esc(c.brief)}</p><div class="hb-row hb-apart"><b>${count(c)} / 7</b>${btn('ikas:'+c.id,count(c)===7?'Berrikusi':count(c)?'Jarraitu →':'Hasi →')}</div></article>`).join('')}</div>
   <details class="hb-fold"><summary>Lokailuak zereginaren arabera</summary>${lexicon()}</details>
   <details class="hb-fold"><summary>Sinonimoak testuinguruan</summary>${vocab()}</details>`);
 }
 function write(c){
  const found=local().find(d=>d.ik===c.id&&!d.sent&&!d.reviewed);
  if(found)return open(found);
  openDraft({ik:c.id,genre:c.genre,title:c.title,prompt:c.brief,min:300,notes:steps.slice(5).map((t,j)=>log[c.id+(j+5)]?.draft?t+' · '+log[c.id+(j+5)].draft:'').filter(Boolean).join('\n')});
 }
 const reason=(c,i)=>[genres[c.genre][2],genres[c.genre][3],links[c.join][3]+' Beste aukera bat · '+links[c.join][1]+'.',
  `«${c.word[1]}» hurbilago dago «${c.word[0]}» hitzetik testuinguru honetan. «${c.word[2]}» erabilita, esanahia aldatu egingo litzateke. ${notes(c)[0]}`,
  notes(c)[1],genres[c.genre][4],`Orain hartzailea aldatu da. Konparatu tratamendua eta lehen esaldian ematen duzun informazioa. Jatorrizko sarrera · ${c.opening}`][i];
 function exercise(c,i,retry=false){
  if(!c)return dashboard();
  if(i==null)i=steps.findIndex((_,j)=>!log[c.id+j]?.pass);
  if(i<0||i>6)i=0;
  const key=c.id+i,old=log[key],manual=i>=5;
  const info=genres[c.genre];
  const questions=['Aukeratu hasierarik egokiena hartzaile eta helburu honetarako.','Ordenatu hiru esaldiak ereduko hariari jarraituz. Lehenik testuingurua, ondoren xehetasuna eta azkenik bien arteko lotura.','Zein lokailuk egiten du eskatutako lana? · '+links[c.join][0],`Bilatu «${c.word[0]}» hitzaren ordainik hurbilena gai honetan.`,'Osatu esaldia · '+c.cue,'Idatzi amaiera. Eman azken ideia edo eskaera eta zaindu hartzailearekiko tonua.','Aldatu hartzailea eta idatzi hasiera berria · '+c.to];
  const target=[c.opening,[c.first,c.second,bridge(c)],c.join,c.word[1],c.frame.match(/\[(.*?)\]/)[1],c.end,c.shift][i];
  const options=[ [target,c.weak],target,[target,...shuffle(['Hala ere','Izan ere','Aitzitik','Gainera','Beraz','Adibidez'].filter(t=>t!==target)).slice(0,2)],[target,c.word[2]] ][i];
  const order=i===1?shuffle([0,1,2]):[];
  if(i===1&&order.join('')==='012')order.reverse();
  const choice=(n,t)=>`<button type="button" class="ik-answer" data-answer="${n}">${esc(t)}</button>`;
  const ui=i===1?`<div class="ik-stack" id="ikOrder" aria-live="polite"></div>${order.map(j=>choice(j,target[j])).join('')}<div class="hb-row"><button type="button" id="ikUndo">Desegin</button><button class="hb-go" disabled id="ikCheck">Egiaztatu</button></div>`:
    i<4?shuffle(options.map((s,j)=>choice(j,s))).join(''):
    `<label>${manual?'Zure bertsioa':esc(c.frame.replace(/\[.*?\]/,'_____'))}${manual?`<textarea id="ikInput" lang="eu" rows="4" maxlength="850">${esc(old?.draft||'')}</textarea>`:'<input id="ikInput" autocomplete="off" spellcheck="false" maxlength="60">'}</label><button class="hb-go" id="ikCheck">${manual?'Alderatu ereduarekin':'Egiaztatu'}</button>`;
  const extra=i===3?c.title+' · '+c.first:i===2?c.first+' '+c.second+' _____, '+c.effect:i===5?c.first+' '+c.second+' '+bridge(c):i===6?c.opening:'';
  page(c.id+'-'+i,`<div class="hb-row hb-apart">${btn('eskola:'+c.genre,'← Ibilbideak')+btn('ikwrite:'+c.id,'Idazlan osoa →')}</div>
   <div class="ik-lesson"><section>${tag('C1 · '+info[0])}<h2>${c.title}</h2><p>${c.brief}</p>
   <div class="ik-pills">${steps.map((t,j)=>nav('ikstep:'+c.id+'-'+j,(log[c.id+j]?.pass?'✓ ':j+1+' ')+t,j===i)).join('')}</div>
   <div class="ik-work"><h3>${questions[i]}</h3>${extra?`<blockquote>${esc(extra)}</blockquote>`:''}<form id="ikForm">${ui}</form><div id="ikResult" tabindex="-1" role="status"></div></div></section>
   <aside>${guide(c.genre)}<details class="hb-fold"><summary>Bi sarrera alderatu</summary><p>${info[6]}</p><b>Hobeto</b><p>${info[5]}</p></details></aside></div>`);
  const form=$('ikForm'),out=$('ikResult'),input=$('ikInput'),save=()=>{if(!set(store,log))status('Ezin izan da aurrerapena gorde.')};
  let done=false;
  const record=ok=>{
   log.last=c.id;
   const state=log[key]??={};
   if(state.first===undefined)state.first=ok;
   state.pass=ok;
   state.attempts=(Number(state.attempts)||0)+1;
   save();
   const next=retry&&gaps().some(([r,j])=>r.id+j!==key)?'ikretry:'+key:i===6?'ikfinish:'+c.id:'ikstep:'+c.id+'-'+(i+1);
   out.insertAdjacentHTML('beforeend',`<div class="hb-row">${call(next,next.startsWith('ikfinish')?'Emaitza ikusi →':'Hurrengoa →')+btn('ikstep:'+c.id+'-'+i,'Berriro saiatu')}</div>`);
  };
  const show=ok=>{
   if(done)return;
   done=true;
   form.querySelectorAll('button,input,textarea').forEach(b=>b.disabled=true);
   const answer=i===1?target.join(' '):i===4?c.frame.replace(/[\[\]]/g,''):target;
   out.className='ik-result'+(ok===false?' ik-alternate':'');
   out.innerHTML=`<b>${manual?'Eredu posible bat':ok?'Ongi egina!':i===1?'Hau da proposatutako ordena':'Aztertu aldea'}</b><blockquote>${esc(answer)}</blockquote><p>${esc(reason(c,i))}</p>`;
   if(manual){
    out.insertAdjacentHTML('beforeend','<small>Autoebaluazioa · Hartzailea eta asmoa zaindu ditut?</small><div class="hb-row"><button data-selfik="1">Bai, lortu dut</button><button data-selfik="0">Landu berriro</button></div>');
    out.querySelectorAll('[data-selfik]').forEach(b=>b.onclick=()=>{
     b.parentElement.textContent=b.dataset.selfik==='1'?'Lortuta':'Berrikusteko';
     record(b.dataset.selfik==='1');
    });
   }else record(ok);
   out.focus({preventScroll:true});out.scrollIntoView({block:'nearest'});
  };
  const selected=[];
  const reorder=()=>{
   $('ikOrder').innerHTML=selected.map((j,n)=>`<p>${n+1}. ${esc(target[j])}</p>`).join('');
   form.querySelectorAll('[data-answer]').forEach(b=>b.disabled=selected.includes(+b.dataset.answer));
   $('ikCheck').disabled=selected.length!==3;
   $('ikUndo').disabled=!selected.length;
  };
  if(i===1){$('ikUndo').onclick=()=>{selected.pop();reorder()};reorder()}
  form.querySelectorAll('[data-answer]').forEach(b=>b.onclick=()=>{
   if(i===1){selected.push(+b.dataset.answer);reorder()}
   else {b.classList.add('ik-selected');show(+b.dataset.answer===0)}
  });
  if(manual)input.oninput=()=>{(log[key]??={}).draft=input.value;save()};
  form.onsubmit=e=>{
   e.preventDefault();
   if(i===1){if(selected.length===3)show(selected.join('')==='012');return}
   if(!input)return;
   const val=input.value.trim();
   if(!val||(manual&&words(val)<3)){input.setCustomValidity(manual?'Idatzi gutxienez hiru hitz.':'Osatu hutsunea.');input.reportValidity();return}
   show(manual?null:val.toLowerCase().replace(/[.!?]+$/,'')===target.toLowerCase());
  };
  if(input)input.addEventListener('input',()=>input.setCustomValidity(''));
 }
 function summary(c){
  const results=steps.map((t,i)=>log[c.id+i]);
  page(c.id+'-7',`<div class="ik-lesson"><section>${tag('C1 · '+genres[c.genre][0])}<h2>${c.title}</h2>
   <p>Lehen saiakeran · ${results.slice(0,5).filter(s=>s?.first).length} / 5 zuzen<br>Autoebaluazioa · ${results.slice(5).filter(s=>s?.pass).length} / 2 lortuta</p>
   <div class="ik-pills">${steps.map((t,i)=>nav('ikstep:'+c.id+'-'+i,(results[i]?.pass?'✓ ':'↻ ')+t)).join('')}</div>
   <div class="hb-row">${call('ikwrite:'+c.id,'Idatzi testu osoa →')+btn('eskola','Beste egoera bat')}</div>${model(c)+whole(c)}</section><aside>${guide(c.genre)}</aside></div>`);
 }
 function route(key=''){
  const [id,step]=key.split('-'),c=get(id);
  if(!c)return dashboard(key);
  if(step==='7')return summary(c);
  exercise(c,/^[0-6]$/.test(step)?Number(step):null);
 }
 function action(act,id){
  if(act==='eskola'||act==='ikas'||act==='ikstep')return route(id);
  if(act==='ikretry'){
   const next=gaps().find(([c,j])=>c.id+j!==id);
   return next?exercise(...next,true):dashboard();
  }
  if(act==='ikfinish')return summary(get(id));
  if(act==='ikwrite')return write(get(id));
 }
 // Feedback highlights literal evidence only. No scoring by word frequency.
 const phrases=Object.entries(links).flatMap(([name,[label,alt]])=>[name,...(!alt.includes('…')?[alt]:[])].map(w=>[w.toLowerCase(),label]));
 const structures=[['nahiz eta','Kontzesioa'],['arren','Kontzesioa'],['ahala','Prozesua'],['baino lehen','Denbora'],['izan banu','Baldintza'],['baldin','Baldintza'],['dezan','Helburua'],['dezaten','Helburua'],['omen','Besteren hitzak'],['zenbat eta','Korrelazioa'],['orduan eta','Korrelazioa']];
 const suggestions=[
  ['arazo','zehaztu oztopoa','Arazo bat dago → Izen emateko epea laburregia da.'],
  ['egin','aukeratu aditz zehatza','Aldaketa bat egin → Ordutegia egokitu.'],
  ['gauza','izendatu erreferentea','Bi gauza falta dira → Bi ziurtagiri falta dira.'],
  ['oso','doitu intentsitatea','Oso garrantzitsua → Funtsezkoa (ezinbestekoa bada).'],
  ['esan','markatu hiztunaren asmoa','Esan zuen → ohartarazi zuen (arriskua) edo argitu zuen (zalantza).'],
  ['ona','azaldu zer neurtzen duzun','Emaitza ona → Itxaronaldia erdira laburtu da.']
 ];
 function inspect(text,id){
  const blocks=text.split(/\n+/).filter(p=>p.trim());
  const flat=text.toLowerCase().match(/[\p{L}-]+/gu)||[],normalized=' '+flat.join(' ')+' ';
  const found=list=>list.filter(([k])=>normalized.includes(' '+k+' '));
  const terms=found(phrases),forms=found(structures);
  const freq=new Map();
  flat.filter(w=>w.length>=5&&!['baina','horrek','horren','duten','dute','diren','egiten','dugu','guztiak'].includes(w)).forEach(w=>freq.set(w,(freq.get(w)||0)+1));
  const repeated=[...freq].filter(([,n])=>n>=3).sort((a,b)=>b[1]-a[1]).slice(0,4);
  const hits=suggestions.filter(([w])=>flat.some(t=>t===w||['arazo','gauza'].includes(w)&&['a','ak','rik','aren'].includes(t.slice(w.length))&&t.startsWith(w)));
  const genre=genres[id],formal=['formal','kexa'].includes(id);
  const tone=formal&&/^(aupa|epa|iepa)\b|musu (bat|handi)/iu.test(text.trim())?'Agur lagunkoia aurkitu dugu. Egokia al da erakunde honentzat?':id==='lagun'&&/agurgarri|begirunez/i.test(text)?'Oso agur formala da. Zer harreman duzu lagunarekin?':'';
  const display=list=>list.map(([w,f])=>`<span>${esc(w)} · ${f}</span>`).join('');
  return `<h3>Zure testuaren arrastoak</h3><small>Hitz eta esapide batzuk soilik bilatzen dira. Ez da zuzenketa automatikoa.</small>
   ${tone?`<p class="ik-warning">${tone}</p>`:''}
   <p><b>Lehen lerroa</b> · ${genre[2]}</p>
   ${blocks.length?`<blockquote>${esc(blocks[0].slice(0,160))}</blockquote>`:''}
   <b>Lokailuak</b><div class="tw-words">${display(terms)||'<small>Zer lotura dago bi ideien artean? Batzuetan ez da lokailurik behar.</small>'}</div>
   <b>Egiturak</b><div class="tw-words">${display(forms)||'<small>Begiratu nork egiten duen ekintza eta egiaztatu aditza.</small>'}</div>
   ${normalized.includes(' zenbat eta ')&&!normalized.includes(' orduan eta ')?'<p>«Zenbat eta» aurkitu dugu. Begiratu bigarren konparazioa eta «orduan eta» aukera.</p>':''}
   ${repeated.length?`<p><b>Errepikapenak</b> · ${repeated.map(([word,n])=>esc(word)+' × '+n).join(', ')}<br>Erreferentea argi badago, saiatu ordezten edo isiltzen. Termino teknikoari eutsi zehaztasuna galtzen bada.</p>`:''}
   ${hits.map(([w,f,s])=>`<p><b>${w}</b> · ${f}<br>${s}</p>`).join('')}
   <p><b>Azken lerroa</b> · ${genre[4]}</p>${blocks.length>1?`<blockquote>${esc(blocks.at(-1).slice(-160))}</blockquote>`:''}`;
 }
 const suggested=d=>{
  const label=HBWritingLessons.find(l=>l.id===d.task)?.genre;
  return Object.hasOwn(genres,d.genre)?d.genre:({'Iritzi-artikulua':'iritzi','Mezua':'lagun',Postala:'lagun',Erreklamazioa:'kexa',Zutabea:'iritzi'})[label]||'formal';
 };
 function tools(d){
  const id=suggested(d),c=get(d.ik);
  return `<section class="ik-aside"><label>Testu mota · hautatu gida<select id="ikGenre">${genreOptions(id)}</select></label>
   <div id="ikGenreGuide">${guide(id,true)}</div>
   <details class="hb-fold"><summary>Lokailuak · 12 erabilera</summary>${lexicon()}</details>
   <details class="hb-fold"><summary>Sinonimia eta zehaztasuna</summary>${vocab()}</details>
   <details class="hb-fold"><summary>Gramatika testuan</summary>${['kontzesioa-c1','zenbat-eta','baldintza-iragana','erlatibo-labur','aditz-erregimena','kohesioa'].map((unit,i)=>`<p><a target="_blank" rel="noopener" href="/#fitxa/${unit}">${['Nahiz eta …','Zenbat eta …','Jakin izan banu …','Bidalitako agiria','Lagundu diot','Erreferentziak'][i]} ↗</a></p>`).join('')}</details>
   ${c?`<details class="hb-fold"><summary>Ikusi testu zatiak</summary>${model(c)}</details>`:''}</section>`;
 }
 function bind(d,persist){
  const analyze=()=>{
   const out=$('ikInsights');
   out.innerHTML=inspect(d.body,suggested(d));
   out.hidden=false;out.focus({preventScroll:true});out.scrollIntoView({block:'nearest'});
  };
  $('ikScan').onclick=analyze;
  $('ikGenre').onchange=e=>{
   d.genre=e.target.value;
   $('ikGenreGuide').innerHTML=guide(d.genre,true);
   $('ikInsights').hidden=true;
   persist();
  };
  $('tw-body').addEventListener('input',()=>{$('ikInsights').hidden=true});
 }
 return {feature,route,action,tools,bind,inspect,model,guide};
}
