'use strict';
// Private to the current editor. No paid request on typing, changing tabs or opening a draft.
function HBTutor({cloud,esc,doc,level,persist}){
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
 '<details id="htAI"><summary>OpenAI · Gida eta zuzenketa</summary><p id="htState" role="status"></p><div id="htPanel" hidden>'+
 '<div class="hb-row">'+button('Ex','Ikusi azalpen bat')+button('Demo','Ikusi zuzenketa bat')+'</div><div id="htPersonal" hidden>'+
 '<div class="hb-row"><label>Helburua<select id="htPhase">'+opts(phases,box.value.trim()?'quick':'plan')+'</select></label><label>Azalpena<select id="htLang"><option value="eu">Euskara</option><option value="es">Castellano</option></select></label></div>'+
 '<p id="htInfo"></p><label id="htQLabel">Galdera<input id="htQ" maxlength="480" placeholder="'+question+'"></label>'+
 '<p>Hautatu testu zati bat editorean edo erabili testu osoa. Bidali aurretik, kendu izenak eta datu pertsonalak. Ez da nota ofiziala. Egiaztatu iradokizunak.</p>'+
 button('Preview','Ikusi zer bidaliko den')+'<div id="htConsent" hidden><pre></pre><small>Goiko edukia, maila, testu mota eta hizkuntza OpenAIra bidaliko dira. Segurtasunagatik 30 egunez gorde daitezke.</small>'+button('Send','Ados, bidali OpenAIra')+'</div></div></div>'+
 '<div id="htResult" role="status"></div></details>';
 let previous='',busy=false,version=0,preview='';
 const memory=new Map();
 const report=(target,html)=>{target.innerHTML=html;target.scrollIntoView({block:'nearest'})};
 const explain=(hint,model)=>'<p>'+esc(hint)+'</p><details><summary>Erakutsi eredua</summary><blockquote>'+esc(model)+'</blockquote></details>';
 const local=()=>{
  const text=box.value.trim(),g=HBIdazketa.genres[genre.value];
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
 const info=()=>{const p=get('Phase').value;get('QLabel').hidden=p!=='explain';
  get('Info').textContent=({quick:'Luna · Aukera ekonomikoa. Hautatu gehienez 650 karaktere. Enuntziatua ez da bidaliko.',plan:'Luna · Enuntziatua soilik, 750 karaktere gehienez.',review:'Terra · Testua (5.200 karaktere) eta enuntziatua (750).',retry:'Luna · Azken zuzenketako testua eta bertsio berria, 1.800 karaktere bakoitza.',explain:'Luna · Galdera soilik. Adibideak euskaraz.'})[p]};
 function reset(){version++;preview='';get('Consent').hidden=true;get('Result').replaceChildren();get('Help').replaceChildren();info()}
 for(const n of [box,el('tw-prompt'),get('Q')])n.addEventListener('input',reset);
 for(const n of [genre,get('Level'),get('Lang'),get('Phase')])n.addEventListener('change',reset);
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
  if(phase==='review'||phase==='retry'||phase==='quick')b.text=(box.value.slice(box.selectionStart,box.selectionEnd)||box.value).trim();
  if(phase==='retry')b.previous=previous;
  return b;
 }
 get('Preview').onclick=()=>{
  const b=payload();reset();
  if(b.phase==='retry'&&!previous)return state('Lehenik, eskatu testuaren zuzenketa.');
  if((b.prompt?.length||0)>750||b.phase==='plan'&&b.prompt.length<4||b.question!==undefined&&b.question.length<4||b.text!==undefined&&(b.text.length<4||b.text.length>(b.focus?650:b.previous?1800:5200))||b.previous&&(b.previous.length>1800||b.previous===b.text))return state(msgs.input);
  preview=JSON.stringify(b);get('Consent').hidden=false;
  get('Send').textContent=memory.has(preview)?'Berreskuratu · 0 USD':'Ados, bidali OpenAIra';
  get('Consent').querySelector('pre').textContent=[b.level+' · '+HBIdazketa.genres[b.genre][0]+' · '+b.lang,b.prompt,b.question,b.previous,b.text].filter(Boolean).join('\n\n');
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
   [...a.edits,...(a.local?[a.local]:[])].map(e=>'<article>'+(e===a.local?'<small>HitzBira · Komunztadura</small>':'')+'<blockquote>'+esc(e.quote)+'</blockquote><p>'+esc(e.hint)+'</p><details><summary>Proposamena eta zergatia</summary><b>'+esc(e.proposal)+'</b><p>'+esc(e.why)+'</p></details></article>').join('')+'<h4>Orain zure txanda</h4><p>'+esc(a.challenge)+'</p>');
 }
 get('Send').onclick=()=>{const b=payload();if(preview!==JSON.stringify(b))return reset();ask(b)};
 get('Ex').onclick=()=>ask({action:'sample',phase:'explain'});
 get('Demo').onclick=()=>ask({action:'sample',phase:'review'});
 info();
}
