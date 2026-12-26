'use strict';
// Private to the current editor. No paid request on typing, changing tabs or opening a draft.
function HBTutor({cloud,esc,doc,level,persist,startPractice}){
 const el=id=>document.getElementById(id),box=el('tw-body'),host=el('hbTutor'),genre=el('ikGenre');
 const levels=['A1','A2','B1','B2','C1','C2'];
 const current=[doc.tutorLevel,level,cloud.profile?.()?.level,'C1'].find(l=>levels.includes(l));
 const phases={plan:'Eskema gidatu',quick:'Zati laburra zuzendu',explain:'Zalantza argitu',review:'Testua zuzendu',retry:'Bi bertsioak alderatu'};
 const msgs={credit:'OpenAIren saldoa egiaztatu behar da. Erabili gailuko pistak.',provider_busy:'Zerbitzua lanpetuta dago. Saiatu geroago.',daily:'Gaurko sei kontsultak agortu dituzu.',reviews:'Gaurko bi zuzenketak agortu dituzu.',wait:'Itxaron 12 segundo kontsulten artean.',budget:'Hilabeteko aurrekontua agortu da.',private:'Kendu posta, zenbaki luzeak eta estekak.',input:'Egiaztatu luzera. Bi bertsioak desberdinak izan behar dira.',school:'Ikastetxeko kontu aktiboa behar da.',sample:'Adibidea ez dago prest. Saiatu geroago.',incomplete:'Ezin izan da erantzuna egiaztatu.'};
 const question='Zein da «hala ere» eta «aitzitik» lokailuen arteko aldea?';
 const offline='OpenAI ez dago erabilgarri une honetan. Gailuko laguntza erabil dezakezu.';
 const opts=(xs,v)=>Object.entries(xs).map(([k,t])=>'<option value="'+k+'" '+(v===k?'selected':'')+'>'+t+'</option>').join('');
 const button=(k,label)=>'<button type="button" id="ht'+k+'">'+label+'</button>';
 const get=k=>host.querySelector('#ht'+k);
 host.innerHTML='<header><div><small>HITZBIRA · A1 — C2</small><h3>Idazketa tutorea</h3></div><label>Maila<select id="htLevel">'+opts(Object.fromEntries(levels.map(v=>[v,v])),current)+'</select></label></header>'+
 '<p>Idatzi zure bertsioa. Jaso pista bat eta saiatu berriro eredua ikusi aurretik.</p>'+
 '<div class="hb-row">'+button('Local','Pista bat eskatu')+button('Drill','Nire mailako erronka')+'</div><div id="htHelp" aria-live="polite"></div>'+
 '<details id="htPractice"><summary>Bilatu akatsak · B2, C1 eta C2 · 0 USD</summary><div id="htCases"></div></details><div id="htGuide"></div>'+
 '<details id="htAI"><summary>OpenAI · Gida eta zuzenketa</summary><p id="htState" role="status"></p><div id="htPanel" hidden>'+
 '<div class="hb-row">'+button('Ex','Ikusi azalpen bat')+button('Demo','Ikusi zuzenketa bat')+'</div><div id="htPersonal" hidden>'+
 '<div class="hb-row"><label>Helburua<select id="htPhase">'+opts(phases,box.value.trim()?'quick':'plan')+'</select></label><label>Azalpena<select id="htLang"><option value="eu">Euskara</option><option value="es">Castellano</option></select></label></div>'+
 '<div class="hb-row"><label id="htReviewMode">Zuzenketa<select id="htMode"><option value="final">Terra · Azken berrikuspena</option><option value="economy">Luna · Zirriborroa</option></select></label>'+
 '<label id="htTask">C2 · Ariketa<select id="htKind">'+opts({writing:'Idazlan espezializatua',mediation:'Bitartekotza'},doc.tutorKind||(/^C2-\d+-\d+-0$/.test(doc.sim||'')?'mediation':'writing'))+'</select></label></div>'+
 '<p id="htInfo"></p><label id="htQLabel">Galdera<input id="htQ" maxlength="480" placeholder="'+question+'"></label>'+
 '<p>Zati laburra lantzeko, hautatu pasarte bat. Zuzenketa osoak testu guztia hartzen du. Bidali aurretik, kendu izenak eta datu pertsonalak. Ez da nota ofiziala. Egiaztatu iradokizunak.</p>'+
 button('Preview','Ikusi zer bidaliko den')+'<div id="htConsent" hidden><pre></pre><small>Goiko edukia, maila, testu mota eta hizkuntza OpenAIra bidaliko dira. Segurtasunagatik 30 egunez gorde daitezke.</small>'+button('Send','Ados, bidali OpenAIra')+'</div></div></div>'+
 '<div id="htResult" role="status"></div></details>';
 let previous='',busy=false,version=0,preview='';
 const memory=new Map();
 const report=(target,html)=>{target.innerHTML=html;target.scrollIntoView({block:'nearest'})};
 const explain=(hint,model)=>'<p>'+esc(hint)+'</p><details><summary>Erakutsi eredua</summary><blockquote>'+esc(model)+'</blockquote></details>';
 const names={fit:['Egokitasuna','Adecuación',13],logic:['Koherentzia','Coherencia',24],links:['Kohesioa','Cohesión',17],range:['Aberastasuna','Riqueza',20],accuracy:['Zuzentasuna','Corrección',26],
  information:['Informazioaren kudeaketa','Gestión de la información'],reformulation:['Testuaren birformulazioa','Reformulación'],register:['Erregistroaren aukeraketa','Registro'],usage:['Hizkuntzaren erabilera','Uso de la lengua']};
 const reference=(l,lang='eu')=>{
  if(!['B2','C1','C2'].includes(l)||/^(IVAP|EOI)-/.test(doc.sim||''))return '';
  return '<a href="https://www.habe.euskadi.eus/'+l.toLowerCase()+'-maila-deialdi-irekia/webhabe00-edukiak/eu/" target="_blank" rel="noopener">HABE '+l+' · '+(lang==='es'?'Criterios de la convocatoria abierta':'Deialdi irekiko irizpideak')+' ↗</a>';
 };
 const label=(k,l,lang='eu')=>{
  const [eu,es,w]=names[k],weight=reference(l)&&l!=='C2'&&w?' · '+w+'%':'';
  return eu+(lang==='es'?' / '+es:'')+weight;
 };
 // Compare word sequences on this device. A shared phrase is a cue to check, not a verdict.
 function sharedPhrase(source,text){
  const words=s=>Array.from(s.matchAll(/[\p{L}\p{N}]+/gu),m=>({key:m[0].toLowerCase(),start:m.index,end:m.index+m[0].length}));
  const from=words(source),to=words(text),n=10;
  const span=(arr,i)=>arr.slice(i,i+n).map(w=>w.key).join(' ');
  const phrases=new Set();
  for(let i=0;i+n<=from.length;i++)phrases.add(span(from,i));
  for(let i=0;i+n<=to.length;i++)if(phrases.has(span(to,i)))return text.slice(to[i].start,to[i+n-1].end);
  return '';
 }
 function sharedHint(b){
  if(b.kind!=='mediation')return '';
  const quote=sharedPhrase(b.prompt,b.text);
  if(!quote)return '';
  return '<article><small>HitzBira · Bitartekotza</small><blockquote>'+esc(quote)+'</blockquote><p>'+(b.lang==='es'?'Estas diez palabras también aparecen seguidas en la fuente o el enunciado. ¿Puedes transmitir la misma información con tus palabras? Conserva los datos y términos imprescindibles.':'Hamar hitz hauek jarraian ageri dira iturrian edo enuntziatuan ere. Nola emango zenuke informazio bera zeure hitzekin? Gorde ezinbesteko datuak eta terminoak.')+'</p></article>';
 }
 function assessment(criteria,b){
  if(!criteria)return '';
  const spanish=b.lang==='es',ref=reference(b.level,b.lang);
  const note=!ref?'':b.level!=='C2'?(spanish?'Los porcentajes indican el peso de cada criterio. Esta revisión es orientativa.':'Ehunekoek irizpideen pisua adierazten dute. Berrikuspena orientagarria da.'):
   b.kind==='mediation'?(spanish?'Compara el aviso con el original.':'Alderatu testua jatorrizkoarekin.'):
   (spanish?'En el segundo ejercicio de C2 hay que alcanzar el mínimo en cada criterio.':'C2ko bigarren ariketan irizpide guztietan lortu behar da gutxienekoa.');
  return '<section class="ht-criteria"><h4>'+b.level+' · '+(spanish?'Revisión orientativa':'Berrikuspen orientagarria')+'</h4>'+
   Object.entries(criteria).filter(([k])=>Object.hasOwn(names,k)).map(([k,v])=>'<div><b>'+label(k,b.level,b.lang)+'</b><p>'+esc(v)+'</p></div>').join('')+
   '<small>'+note+'</small> '+ref+'</section>';
 }
 // Opening an example creates a separate copy. Its key is never part of payload().
 const practice=Number.isInteger(doc.practice)?HBZuzenketak[doc.practice]:null;
 const choices=HBZuzenketak.map((c,i)=>'<button type="button" data-practice="'+i+'"><small>'+c.level+' · '+(c.kind?'Bitartekotza':HBIdazketa.genres[c.genre][0])+'</small><b>'+esc(c.title)+'</b></button>').join('');
 get('Cases').innerHTML='<p>Bilatu hobetu beharreko pasarteak. Aukeratu testu bat zirriborro berri batean lantzeko. Jatorrizko lana bere horretan gordeko da.</p><div class="ht-cases">'+choices+'</div>';
 get('Cases').onclick=e=>{
  const btn=e.target.closest('button[data-practice]');
  if(!btn)return;
  const i=Number(btn.dataset.practice),c=HBZuzenketak[i];
  startPractice({practice:i,tutorLevel:c.level,tutorKind:c.kind||'writing',genre:c.genre,title:c.title,prompt:c.prompt,body:c.text,min:c.kind?0:({B2:200,C1:300,C2:350})[c.level]});
 };
 if(practice&&typeof practice==='object'){
  const area=get('Guide');
  area.innerHTML='<small>'+practice.level+' · '+practice.key.length+' erronka · HitzBira</small><h4>'+esc(practice.title)+'</h4><p>Irakurri testua eta saiatu zeure kabuz. Pista bakoitzak konponbide posible bat du.</p>'+
   '<p id="htChanges" role="status"></p>'+practice.key.map(([k,q,h,m,w],i)=>'<details><summary>'+label(k,practice.level)+'</summary><p>'+esc(h)+'</p><button type="button" data-locate="'+i+'">Bilatu testuan</button><details><summary>Ikusi proposamena</summary><s>'+esc(q)+'</s><blockquote>'+esc(m)+'</blockquote><p>'+esc(w)+'</p></details></details>').join('')+reference(practice.level);
  const buttons=Array.from(area.querySelectorAll('[data-locate]'));
  function update(){
   let changed=0;
   buttons.forEach((b,i)=>{
    const start=box.value.indexOf(practice.key[i][1]);
    b.disabled=start===-1;b.textContent=b.disabled?'Pasartea aldatuta':'Bilatu testuan';if(b.disabled)changed++;
   });
   get('Changes').textContent=changed+' / '+buttons.length+' pasarte aldatuta · Konparatu zure aukera ereduarekin.';
  }
  buttons.forEach((b,i)=>b.onclick=()=>{
   const q=practice.key[i][1],start=box.value.indexOf(q);
   if(start>=0){box.focus();box.setSelectionRange(start,start+q.length);box.scrollIntoView({block:'center'})}
  });
  box.addEventListener('input',update);update();
 }
 const local=()=>{
  const text=box.value.trim(),g=HBIdazketa.genres[genre.value];
  if(get('Level').value==='C2'&&get('Kind').value==='mediation'){
   const tip=sharedHint({kind:'mediation',prompt:el('tw-prompt').value,text,lang:get('Lang').value});
   if(tip)return report(get('Help'),tip);
  }
  const checks=[
   [/agurgarriak,[^.!?]{0,135}\bdizut\b/i,'Hartzaile bat ala batzuk? Begiratu agurra eta aditzaren NORI marka.','Arduradun agurgarriak, eskaera bat egiteko idazten dizuet.'],
   [/\bbi (?:ordainagiriak|agiriak|argazkiak) erantsi dizuet\b/i,'Zenbat agiri erantsi dituzu? Objektu plurala aditzean ere markatu.','Bi ordainagiriak erantsi dizkizuet.'],
   [/\bez(?:dakit|dut|da|dago|dugu|gara)\b/i,'Bereizi ezezko partikula eta aditza.','Ez dakit. Ez dut ikusi.'],
   [/\bni (?:ikaslea|irakaslea) da\b/i,'Nor da subjektua? Lehen pertsona singularra behar duzu.','Ni ikaslea naiz.'],
   [/\b(?:sagarrak|liburuak) gustatzen zait\b/i,'Gauza bat ala gehiago gustatzen zaizkizu?','Liburuak gustatzen zaizkit.'],
   [/\b(?:hala ere|izan ere|beraz|aitzitik)\s+\p{L}+/iu,'Lokailua esaldi hasieran badago, begiratu komari.','Hala ere, aurrera egin dugu.']
  ];
  if(['formal','kexa'].includes(genre.value))checks.push([/^(?:Aupa|Epa)\b/i,'Nolako harremana duzu hartzailearekin? Probatu agur formal bat.',g[5]]);
  for(const [re,hint,model] of checks){
   const m=box.value.match(re);
   if(m){report(get('Help'),'<small>Berrikusteko proposamena</small><blockquote>'+esc(m[0])+'</blockquote>'+explain(hint,model)+button('Locate','Bilatu testuan'));
    get('Locate').onclick=()=>{box.focus();box.setSelectionRange(m.index,m.index+m[0].length)};return}
  }
  const i=!text?2:text.split(/\s+/).length<55?3:4;
  report(get('Help'),'<small>'+g[0]+' · '+['Sarrera','Garapena','Amaiera'][i-2]+'</small>'+explain(g[i],HBIdazketa.cases.find(c=>c.genre===genre.value)[['opening','first','end'][i-2]])+'<p>Gailuko gida orientagarria da. Ez ditu akats guztiak antzematen.</p>');
 };
 get('Local').onclick=local;
 let index=0;
 get('Drill').onclick=()=>{
  const list=HBEsaldiak.filter(c=>c.level===get('Level').value);
  const c=list[index%list.length],q=c.recall[Math.floor(index/list.length)%2],key=q.match(/\[(.+?)\]/)[1];
  report(get('Help'),'<small>'+c.level+' · '+esc(c.title)+'</small><label>'+esc(q.replace(/\[.+?\]/,'____'))+'<input autocomplete="off" id="htTry" maxlength="70"></label>'+button('Check','Egiaztatu')+'<div id="htWhy"></div>');
  get('Check').onclick=()=>{
   const a=get('Try').value.trim();if(!a)return;
   const ok=a.toLowerCase()===key.toLowerCase();
   if(ok){index++;get('Check').disabled=true;get('Try').readOnly=true}
   get('Why').innerHTML=(ok?'<b>Ongi egina!</b>':'<b>Saiatu berriro</b>')+explain(c.why,q.replace(/[\[\]]/g,''))+'<a href="/#esaldia/'+c.lesson+'">Landu egoeran →</a>';
  };
 };
 let manual=false;
 get('Phase').addEventListener('change',()=>{manual=true});
 box.addEventListener('input',()=>{
  if(!manual)get('Phase').value=box.value.trim()?'quick':'plan';
 });
 const info=()=>{
  const p=get('Phase').value,c2=get('Level').value==='C2',adapted=c2&&get('Kind').value==='mediation';
  get('QLabel').hidden=p!=='explain';
  get('ReviewMode').hidden=p!=='review';
  get('Task').hidden=p!=='review'||!c2;
  const mode=get('Mode').value==='economy'?'Luna · Zirriborroa, kostu txikiagoa.':'Terra · Azken berrikuspena.';
  const prompt=adapted?'Itsatsi iturria eta ataza enuntziatuan (4.200 karaktere gehienez).':'Enuntziatua (1.200 karaktere gehienez).';
  get('Info').textContent=({quick:'Luna · Aukera ekonomikoa. Hautatu gehienez 650 karaktere. Enuntziatua ez da bidaliko.',plan:'Luna · Enuntziatua soilik, 750 karaktere gehienez.',review:mode+' Testu osoa (5.200 karaktere gehienez). '+prompt+' Bi aukerek zuzenketa bana kontsumitzen dute.',retry:'Luna · Azken zuzenketako testua eta bertsio berria, 5.200 karaktere bakoitza.',explain:'Luna · Galdera soilik. Adibideak euskaraz.'})[p];
 };
 function reset(){version++;preview='';get('Consent').hidden=true;get('Result').replaceChildren();get('Help').replaceChildren();info()}
 for(const n of [box,el('tw-prompt'),get('Q')])n.addEventListener('input',reset);
 for(const n of [genre,get('Level'),get('Lang'),get('Phase'),get('Kind'),get('Mode')])n.addEventListener('change',reset);
 get('Kind').onchange=()=>{doc.tutorKind=get('Kind').value;persist()};
 get('Level').onchange=()=>{index=0;doc.tutorLevel=get('Level').value;persist()};
 const api=async body=>{
  try{const r=await cloud.client()?.functions.invoke('hb-irakasle',{body});return r?.data||{error:'off'}}catch{return {error:'off'}}
 };
 const state=s=>get('State').textContent=s;
 const quota=d=>{
  const m=d.month;
  state('Gaur geratzen zaizkizu · '+d.left+' kontsulta, horietatik '+d.deep+' zuzenketa gehienez.'+(m?' Administrazioa · '+m.calls+' eskaera · '+(m.charged/1e6).toFixed(4)+' USD gastatuta + '+(m.held/1e6).toFixed(4)+' USD erreserbatuta / 5 USD hilean.':''));
 };
 get('AI').ontoggle=async()=>{
  if(!get('AI').open||busy)return;
  state('Konexioa egiaztatzen…');get('Panel').hidden=true;
  const r=await api({action:'status'});
  if(!r.ready)return state(offline);
  get('Panel').hidden=false;
  if(!cloud.user()){state('Adibide partekatuak · Zure testua lantzeko, hasi saioa ikastetxeko kontuarekin.');return}
  const d=await api({action:'usage'});
  get('Personal').hidden=d.error||!Number.isInteger(d.left)?true:false;
  if(get('Personal').hidden)return state(msgs[d.error]||offline);
  quota(d);
 };
 function payload(){
  const phase=get('Phase').value,b={action:'coach',consent:true,phase,level:get('Level').value,genre:genre.value,lang:get('Lang').value};
  if(phase==='quick'){b.phase='explain';b.focus='sentence'}
  if(phase==='explain')b.question=get('Q').value.trim();
  if(phase==='plan'||phase==='review')b.prompt=el('tw-prompt').value.trim();
  if(phase==='review'){
   b.mode=get('Mode').value;b.text=box.value.trim();
   if(b.level==='C2')b.kind=get('Kind').value;
  }
  if(phase==='retry'||phase==='quick')b.text=(box.value.slice(box.selectionStart,box.selectionEnd)||box.value).trim();
  if(phase==='retry')b.previous=previous;
  return b;
 }
 get('Preview').onclick=()=>{
  const b=payload();reset();
  if(b.phase==='retry'&&!previous)return state('Lehenik, eskatu testuaren zuzenketa.');
  const maxPrompt=b.phase==='plan'?750:b.kind==='mediation'?4200:1200;
  if(b.kind==='mediation'&&b.prompt.length<4)return state('Gehitu iturria eta ataza enuntziatuan.');
  if((b.prompt?.length||0)>maxPrompt||((b.phase==='plan'||b.prompt)&&b.prompt.length<4)||
    (b.question!==undefined&&b.question.length<4)||(b.text!==undefined&&(b.text.length<4||b.text.length>(b.focus?650:5200)))||
    (b.previous&&b.previous===b.text))return state(msgs.input);
  preview=JSON.stringify(b);get('Consent').hidden=false;
  get('Send').textContent=memory.has(preview)?'Berreskuratu · 0 USD':'Ados, bidali OpenAIra';
  get('Consent').querySelector('pre').textContent=[b.level+' · '+HBIdazketa.genres[b.genre][0]+' · '+b.lang,b.mode&&((b.mode==='economy'?'Luna':'Terra')+(b.kind?' · '+get('Kind').selectedOptions[0].textContent:'')),b.prompt,b.question,b.previous,b.text].filter(Boolean).join('\n\n');
 };
 async function ask(b){
  if(busy)return;
  const token=++version,key=JSON.stringify(b);
  get('Consent').hidden=true;preview='';busy=true;
  const out=get('Result');out.textContent='Erantzuna prestatzen…';
  let d;
  const reused=memory.has(key);
  try{
   d=reused?memory.get(key):await api(b);
   if(!reused&&d.answer){
    if(memory.size>=8)memory.delete(memory.keys().next().value);
    memory.set(key,d);
   }
  }finally{busy=false}
  if(!host.isConnected||token!==version)return;
  if(!d.answer)return report(out,'<p>'+esc(msgs[d.error]||offline)+'</p>');

  if(b.action==='coach'){if(!reused)quota(d);if(b.phase==='review'||b.focus)previous=b.text}
  const a=d.answer;
  const cost=reused||d.cached?'Berriz erabilita · 0 USD':Number.isInteger(d.charge)?'Gutxi gorabehera '+(d.charge/1e6).toFixed(6)+' USD':'';
  const extra=b.action==='sample'&&b.phase==='explain'?'<article><b>HitzBira · Castellano</b><p>«Hala ere» introduce un resultado inesperado que no niega lo anterior. «Aitzitik» refuerza el contraste al afirmar lo contrario de la idea descartada.</p></article>':'';
  report(out,extra+'<small>OpenAI · '+esc(d.model)+' · '+cost+' · Egiaztatu proposamenak</small><h4>'+esc(a.strength)+'</h4><p>'+esc(a.advice)+'</p>'+
   assessment(a.criteria,b)+sharedHint(b)+[...a.edits,...(a.local?[a.local]:[])].map(e=>'<article>'+(e===a.local?'<small>HitzBira · Komunztadura</small>':'')+'<blockquote>'+esc(e.quote)+'</blockquote><p>'+esc(e.hint)+'</p><details><summary>Proposamena eta zergatia</summary><b>'+esc(e.proposal)+'</b><p>'+esc(e.why)+'</p></details></article>').join('')+'<h4>Orain zure txanda</h4><p>'+esc(a.challenge)+'</p>');
 }
 get('Send').onclick=()=>{const b=payload();if(preview!==JSON.stringify(b))return reset();ask(b)};
 get('Ex').onclick=()=>ask({action:'sample',phase:'explain'});
 get('Demo').onclick=()=>ask({action:'sample',phase:'review'});
 info();
}
