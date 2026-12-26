'use strict';
// Reference formats. All prompts below are original practice, never past papers.
const HBExamDesk=(()=>{
 const habe='https://www.habe.euskadi.eus/';
 const ivap='https://www.ivap.euskadi.eus/contenidos/informacion/azterketa_ereduak_he/eu_def/adjuntos/C1C1_eus_disein-eta-deskrib.pdf';
 const heo='https://www.euskadi.eus/contenidos/informacion/dic6_modelos_de_examen/eu_def/adjuntos/descripcion_pruebas/C1_Azterk_deskribapena_v6_Orig.pdf';
 const basics=habe+'euskara-mailak-egiaztatzea/webhabe00-edukiak/eu/';
 const profiles={
  A1:['A1','A1 · Praktika','Euskaltegiko ebaluaziorako lagina. Idatzi ohar laburra eta gorde zure aurrerapenaren adibide gisa. Denbora eta luzera HitzBiraren proposamenak dira.',basics],
  A2:['A2','A2 · Praktika','Euskaltegiko ebaluaziorako lagina. Lotu gertakariak eta eman azalpen labur bat. Denbora eta luzera HitzBiraren proposamenak dira.',basics],
  B1:['B1','HABE B1','2026 · Deialdi irekia. Irakurmena 35 min inguru, idazmena 60 min, entzumena 25 min inguru, mintzamena 25 min inguru. Ahoz, aurkezpena, bakarrizketa (2 min gutxienez) eta elkarrizketa (5 min).'],
  B2:['B2','HABE B2','2026 · Deialdi irekia. Irakurmena 45 min, idazmena 75 min, entzumena 25 min inguru, mintzamena 25 min inguru. Ahoz, aurkezpena, bakarrizketa (2 min gutxienez) eta elkarrizketa (5 min).'],
  C1:['C1','HABE C1','2026 · Deialdi irekia. Irakurmena 60 min, idazmena 90 min, entzumena 30 min eta mintzamena 40 min inguru. Ahoz, 20 min prestatzeko, 5 min bakarka eta 10 min elkarrizketan.'],
  C2:['C2','HABE C2','2026 · Deialdi irekia. Irakurmena eta entzumena 40 min inguru bakoitza, 50–80 hitzeko laburpenak. Idazmena 50 + 110 min. Ahoz, 30 min prestatzeko eta 10 min azaltzeko.'],
  IVAP:['C1','IVAP C1C1','Idazmena · 90 min. Erregistro formala bi testuetan. Lehenik administrazio arloko idazkia, gero iritzi-artikulua, txostena edo iruzkina. Gutxienez 180 hitz bakoitzean.',ivap],
  EOI:['C1','HEO C1','Euskadiko hizkuntza eskola ofizialak · Euskara. Idatzizko ekoizpena, 100 min. Lehen zatiko idazlan aukera landuko duzu eta bigarreneko argudio testua. Bitartekotza aparte lantzen da.',heo]
 };
 for(const key of ['B1','B2','C1','C2'])profiles[key][3]=habe+key.toLowerCase()+'-maila-deialdi-irekia/webhabe00-edukiak/eu/';
 const sets=[];
 function add(key,n,minutes,limits,tasks,split=false){
  sets.push({key,id:key+'-'+n,minutes,split,tasks:tasks.map((t,i)=>{
   const [min,max]=String(limits[i]).split('-').map(Number);
   return {...t,min,max,goal:max?min+'–'+max:''+min};
  })});
 }
 const task=(genre,title,brief)=>({genre,title,brief});
 const easy={
 A1:[
  ['lagun','Geltokian','Idatzi lagunari. Esan non zauden, zer arropa duzun eta zer ordutan iritsiko den autobusa.'],
  ['lagun','Ospakizuna','Gonbidatu laguna zure urtebetetzera. Eman eguna, lekua eta ordua. Galdetu etorriko den.'],
  ['lagun','Galdutako zorroa','Idatzi ikaskideei. Azaldu zer galdu duzun, kolorea eta azken aldiz non ikusi duzun.'],
  ['lagun','Asteburuko plana','Esan lehengusuari zer gustatzen zaizun, nora joan nahi duzun eta norekin.']
 ],
 A2:[
  ['lagun','Bisita aldatu','Ostiralean ezin zara lagunarekin elkartu. Kontatu zer gertatu den, proposatu beste bi aukera eta eskatu erantzuna.'],
  ['formal','Bizikleta alokatu','Idatzi dendari. Aipatu zenbat lagun zareten, noiz behar dituzuen bizikletak eta galdetu prezioa eta ordutegia.'],
  ['lagun','Etxe berria','Deskribatu etxea lagun bati. Alderatu lehengoarekin, azaldu nola iritsi eta gonbidatu bazkaltzera.'],
  ['kexa','Motxila okerra','Motxila urdina eskatu duzu baina gorria jaso duzu. Idatzi dendari, eman eskaera eguna eta eskatu aldaketa.']
 ],
 B1:[
  ['lagun','Herriko jaietara','Lagun bat zure herrira dator asteburuan. Aurkeztu bi jarduera, azaldu zein aukeratuko zenukeen eta eman euriaren kontrako plana.'],
  ['kritika','Azken ikastaroa','Idatzi ikasleen blogean egin duzun ikastaroari buruz. Kontatu lehen eguneko pasadizo bat, azaldu zer ikasi duzun eta aholkatu datorren urteko ikasleei.'],
  ['formal','Ordutegia aldatu','Kiroldegian izena eman duzu. Laneko ordutegia aldatu dizute. Eskatu beste talde batera pasatzea eta eman bi aukera.'],
  ['lagun','Entrenatzeko laguna','Kontatu lagunari zer gertatu zaizun kiroldegian. Proposatu elkarrekin entrenatzeko bi egun eta adostu lekua.'],
  ['kexa','Maleta bustita','Idatzi autobus enpresari. Eman bidaiako datuak, azaldu nola jaso duzun maleta eta eskatu konponbidea.'],
  ['lagun','Bidaiaren kronika','Oporrei buruzko mezu bat idatzi. Kontatu maletaren gorabehera, nork lagundu dizun eta nola amaitu den bidaia.']
 ],
 B2:[
  ['iritzi','Herri txiki batean bizi','Idatzi eskualdeko aldizkarian. Alderatu lan aukerak eta bizi kalitatea, erantzun aurkako iritzi bati eta proposatu neurri bat.'],
  ['proposamen','Liburutegi ibiltaria','Aurkeztu proposamen bat udalari. Aukeratu bi auzo, justifikatu ordutegia, azaldu nola bilduko zenituzkeen eskaerak eta aurreikusi oztopo bat.'],
  ['kexa','Bertan behera geratu den ikuskizuna','Ikuskizuna hasi baino ordubete lehenago bertan behera geratu da. Idatzi antolatzaileei, azaldu gastuak eta eskatu itzulketa eta informazio zehatza.'],
  ['iritzi','Nola eman abisua?','Idatzi herriko blogean. Aztertu sare sozialen eta kartelen abantailak, eman adibide bat eta defendatu bi bideak uztartzea.'],
  ['formal','Aretoko giltza','Auzoko bi taldek gela bera behar dute. Idatzi arduradunari, azaldu arazoa, bi taldeen beharrak eta egin txandakako eskaera.'],
  ['proposamen','Txandak antolatu','Idatzi bi taldeei. Proposatu asteko ordutegia, azaldu salbuespenak nola eskatu eta deskribatu hilabeteko proba.']
 ]};
 for(const [key,rows] of Object.entries(easy)){
  const [minutes,long,short]=({A1:[12,'20-35'],A2:[25,'50-80'],B1:[60,140,100],B2:[75,200,150]})[key];
  const ts=rows.map(t=>task(...t));
  if(!short)ts.forEach((t,i)=>add(key,i+1,minutes,[long],[t]));
  else for(let i=0;i<2;i++){
   add(key,i+1,minutes,[long],[ts[i]]);
   add(key,i+3,minutes,[short,short],ts.slice(2+2*i,4+2*i));
  }
 }
 const c=n=>HBIdazketa.cases[n-1];
 [10,11,12,13,14,15,19,20,21,22,23,24].forEach((n,i)=>add('C1',i+1,90,[300],[c(n)]));
 [[1,6],[2,13],[3,4],[7,10],[8,11],[9,12]].forEach((pair,i)=>add('C1',i+13,90,[150,150],pair.map(c)));
 [[4,10],[7,16],[9,19],[5,11],[8,18],[6,12]].forEach((pair,i)=>add('IVAP',i+1,90,[180,180],pair.map(c)));
 [[7,11],[4,10],[6,12]].forEach((pair,i)=>add('EOI',i+1,100,['120-140','200-235'],pair.map(c)));
 const advanced=[
 ['Itzalaren mapa','Hiriko hogei puntutan neurtu da gainazalaren tenperatura, hiru egunez, 15:00etan. Batez beste, agerian zegoen zoladura itzalpekoa baino zazpi gradu beroago zegoen. Ez da airearen tenperatura neurtu. Bi auzotan ez zegoen itzalpeko punturik. Aurrekontuak sei gune egokitzeko aukera ematen du aurten.','Guraso talde batek datuak eskatu dizkizu. Azaldu zer neurtu den eta zer ez, eta eman lehentasunak proposatzeko irizpide bat.','Udal aldizkari teknikorako, proposatu sei guneen hautaketa justifikatua. Uztartu datuen mugak, ekitatea eta jarraipen sistema.'],
 ['Artxibo digitala','Museoak 1.200 argazki digitalizatu ditu. 700en baimena katalogoan erakusteko soilik da, 300 eskola jardueretan ere erabil daitezke eta gainerakoen egoera aztertzen ari dira. Gutxienez bi aste behar dira kopia eskaerak ebazteko. Erabilera guztietan egilea eta jatorria jaso behar dira.','Ikastetxeak erakusketa birtuala prestatu nahi du. Berridatzi informazioa arduradunarentzat, baimenak eta epeak nahas ez daitezen.','Museologiako aldizkarirako, alderatu ondarea zabaltzea eta egileen eskubideak zaintzea. Argudiatu katalogoa antolatzeko irizpideak eta eman salbuespen bat.'],
 ['Hizkuntzen erabilera','Enpresako 240 langiletik 96k erantzun diote inkestari. Horietatik 72k euskaraz jaso nahi dituzte oharrak. Behatutako hamar bileratik hirutan egin da bilera osoa euskaraz. Sailetako arduradunek diote dokumentu eredu elebidunak falta direla. Inkestan ez zaie galdetu langileei ahozko lehentasunez.','Langileen batzarrerako egokitu emaitzak. Bereizi erantzuleen lehentasunak eta behatutako erabilera. Aipatu erantzun gabe geratu den galdera.','Hizkuntza plangintzako jardunaldirako, idatzi artikulua. Azaldu neurketen mugak eta diseinatu urtebeteko esku hartzea, ebaluazio adierazleak zehaztuta.']
 ];
 advanced.forEach(([title,source,brief,full],i)=>add('C2',i+1,160,[150,350],[{...task('azalpen',title+' · Bitartekotza',brief),source},{...task('txosten',title+' · Idazlan espezializatua',full+' Landu gaia zure espezialitatearen ikuspegitik.'),source}],true));
 return {profiles,sets};
})();

// A single running proposal per set. Leave saves the attempt, never pauses
// the clock. Finished versions remain separate from editable workshop copies.
function HBExamSession({esc,btn,root,start,parse,set,status,openDraft,open,local,words,persist,criteria}){
 const {profiles,sets}=HBExamDesk;
 const get=id=>sets.find(t=>t.id===id);
 const $=id=>document.getElementById(id);
 const store=p=>'sustrai-tailerra-sim-'+p.id,load=p=>parse(store(p),null);
 const limit=t=>t.goal+' hitz';
 const remaining=s=>Math.max(0,Math.ceil((s.until-Date.now())/1000));
 const display=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
 const report=t=>t.tasks.map(limit).join(' + ');
 const empty=s=>!s.text.some(t=>words(t));
 let clock,active;
 const stop=()=>{clearInterval(clock);active=null};
 const save=(p,s)=>{
  if(!set(store(p),s)){
   if($('azSave'))$('azSave').textContent='Ezin da gorde. Kopiatu testua irten aurretik.';
   return false;
  }
  return true;
 };
 function render(id,html){
  start('azproba',html);
  history.replaceState(null,'','?simulazioa='+id);
 }
 function catalogue(key='C1'){
  if(!Object.hasOwn(profiles,key))key='C1';
  const [lv,title,desc,url]=profiles[key];
  const cards=sets.filter(p=>p.key===key).sort((a,b)=>a.id.localeCompare(b.id,'en',{numeric:true}));
  render(key,`<div class="ik-pills">${Object.entries(profiles).map(([k,v])=>btn('azproba:'+k,v[1],key===k?'is-on':'')).join('')}</div>
  <div class="ik-overview"><small class="ik-kicker">Idazmena · HitzBiraren simulazioak</small><h2>${title}</h2><p>${desc}</p><a href="${url}" target="_blank" rel="noopener">Erreferentzia ofiziala ↗</a>
  <p>Jatorrizko ariketak dira. Ez dira deialdiko azterketak. Hitz kopurua gutxi gorabeherakoa da. ${['B1','B2','C1'].includes(key)?'Benetako proban enuntziatuak finkatzen du testu bat ala bi egin behar diren. Bi testuko sortetan luzera orientagarria da.':''}${key==='C2'?'Bitartekotzan 150 hitz inguruko gomendioa erabili dugu. Lehen 50 minutuak igarotakoan bigarren testura pasatuko zara.':''}</p>
  <div class="hb-row"><a href="/#irakurri/${lv}">Irakurmena →</a><a href="/#listen/${lv}">Entzumena →</a><a href="/#esaldiak/${lv}">Ahozko praktika →</a>${key==='EOI'?'<a href="/#bitartekotza/C1">Bitartekotza →</a>':''}<a href="/#exam/${['IVAP','EOI'].includes(key)?key:'HABE'}">Azterketa atala →</a></div></div>
  <h3>${cards.length} sorta · Idatzi erlojuaren kontra</h3><p>Erlojua hastean jarriko da martxan eta ez da geldituko irtetean. Amaitutakoan, aztertu emaitza eta eraman testuak tailerrera.</p>
  <div class="ik-grid">${cards.map(p=>{
   const s=load(p);
   return `<article><small class="ik-kicker">${p.split?'50 + 110':p.minutes} min · ${report(p)}</small><h3>${p.tasks.map(t=>t.title).join(' + ')}</h3>
   <p>${p.tasks.map((t,i)=>p.split&&i===0?'Bitartekotza':HBIdazketa.genres[t.genre][0]).join(' · ')}</p>
   <div class="hb-row hb-apart"><small>${s?s.end||!remaining(s)?'Amaituta':'Abian · '+display(remaining(s)):'Sorta '+p.id.split('-')[1]}</small>
   ${btn('azopen:'+p.id,s?s.end||!remaining(s)?'Emaitza ikusi':'Jarraitu →':'Hasi →','hb-go')}</div></article>`;
  }).join('')}</div>`);
 }
 function tick(p,s){
  if(!remaining(s))return finish(p,s,true);
  if(p.split&&s.part===0&&remaining(s)<=110*60){
   s.part=1;save(p,s);return session(p,s);
  }
  $('azTime').textContent=display(remaining(s));
  if(p.split&&!s.part)$('azSplit').textContent=display(remaining(s)-110*60);
 }
 function session(p,s){
  if(s.end)return review(p,s);
  if(!remaining(s))return finish(p,s,true);
  const i=s.part,t=p.tasks[i];
  render(p.id,`<div class="ik-clock"><b>${profiles[p.key][1]} · ${i+1} / ${p.tasks.length}</b><strong id="azTime">${display(remaining(s))}</strong></div>
  <div class="ik-pills">${p.split?i?'Bigarren zatia · Lehen zatia itxita dago.':'Bitartekotza · <b id="azSplit"></b>':p.tasks.map((a,j)=>btn('azpart:'+j,(j+1)+'. testua · '+words(s.text[j])+' / '+a.goal,j===i?'is-on':'')).join('')}</div>
  <div class="ik-lesson"><section><h2>${esc(t.title)}</h2>${t.source?`<blockquote>${esc(t.source)}</blockquote>`:''}<p>${esc(t.brief)}</p>
  <label>${p.split&&!i?'Bitartekotza':HBIdazketa.genres[t.genre][0]} · ${limit(t)}<textarea id="azText" lang="eu" spellcheck="false" maxlength="16000" rows="14">${esc(s.text[i])}</textarea></label>
  <div class="hb-row hb-apart"><b id="azWords"></b><small id="azSave" role="status"></small></div>
  <div class="hb-row">${i<p.tasks.length-1?btn('azpart:1',p.split?'Itxi zatia eta aurrera':'Bigarren testua →','hb-go'):btn('azfinish','Amaitu eta berrikusi','hb-go')+(!p.split&&i?btn('azpart:0','Lehen testura'): '')}
   ${btn('azproba:'+p.key,'Irten · erlojuak aurrera egingo du')}</div></section>
  <aside class="ik-guide"><h3>Denboraren banaketa</h3><p>${p.split?'50 min bitartekotzarako · 110 min idazlanerako. Lehen zatiko denbora ez da pilatzen.':'Guztira '+p.minutes+' min · '+report(p)+'.'}</p><label>Eskema pribatua · ez da zenbatzen<textarea id="azNotes" rows="6" maxlength="3000">${esc(s.notes[i])}</textarea></label>
  <p>Ez da testurik bidaliko. Berrikusi bi aldiz, lehenik edukia eta gero hizkuntza.</p></aside></div>`);
  active={p,s};
  function metrics(){
   $('azWords').textContent=words(s.text[i])+' / '+limit(t)+' inguru';
   const b=root.querySelector('[data-tw="azpart:'+i+'"]');
   if(b)b.textContent=(i+1)+'. testua · '+words(s.text[i])+' / '+t.goal;
  }
  for(const [id,k] of [['azText','text'],['azNotes','notes']])$(id).oninput=e=>{
   if(!remaining(s)||(p.split&&!i&&remaining(s)<=6600))return tick(p,s);
   s[k][i]=e.target.value;metrics();
   if(save(p,s))$('azSave').textContent='Gordeta';
  };
  metrics();clock=setInterval(()=>tick(p,s),1000);tick(p,s);
 }
 function finish(p,s,expired){
  s.end=expired?s.until:Date.now();s.expired=expired;save(p,s);review(p,s);
 }
 function review(p,s){
  const flags=criteria.map((_,j)=>s.checks.every(row=>row[j]));
  const need=flags.findIndex(v=>!v);
  const minutes=Math.round((s.end-s.started)/60000);
  render(p.id,`<div class="hb-row hb-apart">${btn('azproba:'+p.key,'← Sortak')}<b>${profiles[p.key][1]} · ${minutes} min · ${s.expired?'Denbora agortu da':'Amaituta'}</b></div>
  <h2>Aztertu zure idazlana</h2><p>Hitz kopurua orientagarria da. Erantzunak zeuk baloratuko dituzu, kalifikazio ofizialik gabe.</p>
  ${p.tasks.map((t,i)=>{
   const n=words(s.text[i]);
   return `<div class="ik-lesson"><section><h3>${esc(t.title)}</h3><p>${esc(t.brief)}</p>
   <b>${n} / ${limit(t)} · ${n<t.min?t.min-n+' gutxiago':t.max&&n>t.max?n-t.max+' gehiago':'Luzera helburua beteta'}</b>
   <div class="ik-copy">${esc(s.text[i])||'Erantzun gabe'}</div>${btn('azcopy:'+i,'Hobetu tailerrean →','hb-go')}</section>
   <aside><fieldset class="tw-check"><legend>Autoebaluazioa · ${s.checks[i].filter(Boolean).length}/5</legend>${criteria.map((r,j)=>`<label><input type="checkbox" data-az="${i}-${j}" ${s.checks[i][j]?'checked':''}>${r[1]}</label>`).join('')}</fieldset></aside></div>`;
  }).join('')}
  <div class="ik-overview"><b>Hurrengo urratsa</b><p>${empty(s)?'Egin lehen zirriborroa tailerrean.':need<0?'Aldatu hartzailea eta idatzi beste bertsio bat.':criteria[need][0]+' · '+criteria[need][2]}</p>
  <div class="hb-row">${btn('eskola:'+p.tasks[0].genre,'Landu testu mota')+btn('aznew:'+p.id,'Berriro egin')}</div></div>`);
  active={p,s};
  root.querySelectorAll('[data-az]').forEach(box=>box.onchange=()=>{
   const [i,j]=box.dataset.az.split('-').map(Number);
   s.checks[i][j]=box.checked;save(p,s);review(p,s);
   root.querySelector('[data-az="'+i+'-'+j+'"]').focus({preventScroll:true});
  });
 }
 function begin(p){
  const started=Date.now();
  const s={started,until:started+p.minutes*60000,text:p.tasks.map(()=>''),notes:p.tasks.map(()=>''),part:0,checks:p.tasks.map(()=>Array(5).fill(false))};
  const saved=save(p,s);session(p,s);
  if(!saved)status('Ezin da gorde. Kopiatu zure lana irten aurretik.');
 }
 function route(id){
  const p=get(id),s=p&&load(p);
  return p&&s?session(p,s):catalogue(p?.key||id);
 }
 function action(act,id){
  if(act==='azproba')return catalogue(id);
  if(act==='azopen'){
   const p=get(id),s=load(p);
   return s?session(p,s):begin(p);
  }
  if(!active)return;
  const {p,s}=active,i=Number(id);
  if(act==='azcopy'){
   const task=p.tasks[i],sourceId=p.id+'-'+s.started+'-'+i;
   const last=local().find(d=>d.sim===sourceId&&!d.sent);
   if(last)return open(last);
   openDraft({sim:sourceId,genre:task.genre,title:task.title,prompt:[task.source,task.brief].filter(Boolean).join('\n\n'),min:task.min,notes:s.notes[i],body:s.text[i],base:words(s.text[i])});persist();return;
  }
  if(act==='aznew'){
   if(!confirm('Azken saiakera ordeztuko da. Nahi dituzun testuak tailerrean gorde dituzu?'))return;
   return begin(p);
  }
  if(act==='azfinish'&&confirm('Amaitu simulazioa? Testuak tailerrean landu ahal izango dituzu.'))return finish(p,s,!remaining(s));
  if(act==='azpart'&&i!==s.part){
   if(p.split){
    if(!confirm('Bitartekotza itxi eta bigarren zatiko 110 minutuak hasi?'))return;
    s.until=Math.min(s.until,Date.now()+110*60000);
   }
   s.part=i;save(p,s);session(p,s);
  }
 }
 return {action,stop,route};
}
