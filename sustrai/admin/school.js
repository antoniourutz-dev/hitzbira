'use strict';
window.HBSchool=async function(root,cloud){
 const esc=t=>String(t??'').replace(/[<>"'&]/g,k=>({'<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;','&':'&amp;'})[k]);
 const date=t=>t?new Date(typeof t==='number'?t*86400000:t).toLocaleDateString('eu-ES'):'—';
 const levels=['A1','A2','B1','B2','C1','C2'];
 const options=(xs,v)=>xs.map(x=>'<option '+(x===v?'selected':'')+'>'+esc(x)+'</option>').join('');
 const messages={recovery:'Ezin izan da esteka bidali. Itxaron pixka bat eta saiatu berriro.',invalid:'Egiaztatu eremuak eta hiru aukerak. Aukerak desberdinak izan behar dira.',changed:'Beste aldaketa bat dago. Ireki proba berriro.',unavailable:'Izena ezin da erabili. Probatu beste bat.',partial:'Kontua sortu da, baina esleipena osatu gabe dago. Eguneratu zerrenda.',missing:'Proba ez dago eskuragarri.'};
 const api=async(action,body={})=>{
  const {data,error}=await cloud.student('school'+action,body);
  if(error||!data||data.error)throw Error(messages[data?.error]||'Ezin izan da eskaera osatu. Egiaztatu saioa eta saiatu berriro.');
  return data;
 };
 let people=[],bank=[],selected='',mode='',version=0,objectURL='',busy=false,dirty=false;
 const q=s=>root.querySelector(s),groups=()=>[...new Set(people.flatMap(p=>[p.cohort,p.teaching_cohort]).filter(Boolean))].sort();
 const say=(text,bad=false)=>{q('#hbNotice').textContent=text;q('#hbNotice').classList.toggle('alert',bad)};
 const control=(act,title,primary=false)=>'<button type="button" data-do="'+act+'" class="'+(primary?'primary':'soft')+'">'+title+'</button>';
 const submit=title=>'<button class="primary" type="submit">'+title+'</button>';
 const field=(title,body)=>'<label>'+title+body+'</label>';
 const levelField=l=>field('Maila','<select name="level">'+options(levels,l||'B1')+'</select>');
 const password=()=>field('Pasahitz berria','<input type="password" name="password" required autocomplete="new-password" minlength="8" maxlength="72" placeholder="8 karaktere gutxienez">')+
  field('Errepikatu pasahitza','<input type="password" name="repeat" required autocomplete="new-password" maxlength="72">');
 const who=()=>people.find(p=>p.id===selected);
 function clearURL(){if(objectURL)URL.revokeObjectURL(objectURL);objectURL=''}
 const canLeave=()=>!dirty||confirm('Gorde gabeko aldaketak galduko dira. Irten?');
 root.hidden=false;
 root.innerHTML='<div class="hb-tools"><nav aria-label="Administrazioa">'+control('students','Kontuak')+'<a href="/#ikasgela/irakaslea">Ikasgela →</a><a href="/#ikasgela/panela">Irakasleen panela</a>'+control('bank','Ulermen-probak')+'</nav>'+control('refresh','Eguneratu')+'</div><p id="hbNotice" role="status" aria-live="polite"></p><div id="hbClass"></div>';
 const body=q('#hbClass');
 async function reload(tab,id){
  const n=++version;
  mode=tab;dirty=false;clearURL();
  root.querySelectorAll('nav button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.do===tab)));
  body.innerHTML='<p>Kargatzen…</p>';
  const items=await api(tab==='bank'?'Bank':'List');
  if(n!==version)return;
  if(tab==='bank'){bank=items.list;renderBank();if(id)await edit(id);return}
  people=items.list.sort((a,b)=>a.username.localeCompare(b.username,'eu'));
  selected=id==='new'?'':people.find(p=>p.id===id)?.id||people[0]?.id||'';
  body.innerHTML='<div class="hb-tools"><h2>Ikasleak eta irakasleak <small>'+people.length+' · '+groups().length+' talde</small></h2>'+control('add','+ Kontua sortu',true)+'</div>'+
  '<div class="hb-class"><section class="card"><input id="hbSearch" type="search" aria-label="Bilatu kontua" placeholder="Izena edo erabiltzailea">'+
  '<div class="pair"><select id="hbGroup" aria-label="Taldea"><option value="">Talde guztiak</option>'+options(groups())+'</select><select id="hbLevel" aria-label="Maila"><option value="">Maila guztiak</option>'+options(levels)+'</select></div><div id="hbRoster"></div></section><div id="hbStudent"></div></div>';
  for(const s of ['#hbSearch','#hbLevel','#hbGroup'])q(s).oninput=list;
  list();await details();
 }
 function list(){
  const rows=people.filter(p=>(p.name+' '+p.username).toLowerCase().includes(q('#hbSearch').value.toLowerCase())&&(!q('#hbGroup').value||q('#hbGroup').value===(p.teaching_cohort||p.cohort))&&(!q('#hbLevel').value||q('#hbLevel').value===p.level));
  q('#hbRoster').innerHTML=rows.map(p=>'<button class="person" data-user="'+esc(p.id)+'" aria-pressed="'+(selected===p.id)+'"><span><strong>'+esc(p.name)+'</strong><small>@'+esc(p.username)+' · '+esc(p.teaching_cohort||p.cohort||'Talderik gabe')+'</small></span><b>'+esc(p.active?p.teaching_cohort?'Irakaslea':p.level||'Ikaslea':'Itxita')+'</b></button>').join('')||'<p>Ez dago ikaslerik.</p>';
 }
 async function details(){
  const n=++version,p=who(),area=q('#hbStudent');
  dirty=false;
  const assignment='<div class="pair">'+levelField(p?.level)+field('Taldea','<input name="cohort" list="hbGroups" maxlength="64" placeholder="Aukeratu edo sortu taldea" value="'+esc(p?.cohort)+'"><datalist id="hbGroups">'+options(groups())+'</datalist>')+'</div>';
  const teaching=p?.teaching_cohort;
  const teacherField=field('Irakaslearen taldea','<input required name="teaching" list="hbTeachingGroups" maxlength="64" placeholder="Aukeratu edo sortu taldea" value="'+esc(teaching||'')+'"><datalist id="hbTeachingGroups">'+options(groups())+'</datalist>');
  const roleBox=p&&(p.active||teaching)?'<section class="hb-teach"><strong>'+(teaching?'Irakaslea · '+esc(teaching):'Ikaslea')+'</strong><form data-op="Teacher">'+teacherField+
   '<p>Talde horretako ikasleei lanak esleitu eta bere entregak zuzendu ahal izango ditu. Ez da administratzaile izango.</p><div class="hb-tools">'+
   submit(teaching?'Aldatu taldea':'Egin irakasle')+(teaching?control('revoke','Kendu irakasle-rola'):'')+'</div><p class="feedback" role="status"></p></form></section>':'';
  if(!p){
   area.innerHTML='<form class="card" data-op="Create"><p class="eyebrow">KONTU BERRIA</p><h2>Kontua sortu</h2>'+field('Erabiltzaile-izena','<input required name="username" minlength="3" maxlength="24" autocapitalize="none" autocomplete="off" placeholder="ane23" pattern="[a-zA-Z0-9][a-zA-Z0-9._\\-]{2,23}">')+
   '<small>3–24 karaktere. Ez da posta elektronikorik behar.</small>'+field('Rola','<select name="role"><option value="student">Ikaslea</option><option value="teacher">Irakaslea</option></select>')+assignment+'<div class="pair">'+password()+'</div><p>Eman sarbide-datuak ikasleari modu pribatuan. Bere kontuan alda dezake pasahitza.</p>'+submit('Sortu kontua')+'</form>';
   const create=q('[data-op=Create]');
   create.elements.role.onchange=()=>{create.elements.cohort.required=create.elements.role.value==='teacher'};
   return;
  }
  area.innerHTML='<section class="card"><p class="eyebrow">KONTUAREN FITXA</p><h2>'+esc(p.name)+' <small>@'+esc(p.username)+'</small></h2>'+roleBox+
   (p.active?(teaching?'':'<a href="/#ikasgela/plan-'+esc(p.id)+'">Ikasketa plana esleitu →</a><form data-op="Assign">'+assignment+'<p>Esleitutako maila hurrengo sarreran aplikatuko da. Ikasleak beste maila bat ere landu dezake.</p>'+submit('Gorde esleipena')+'</form>')+
    (p.legacy?'<details><summary>Pasahitza berreskuratu</summary><form data-op="Recovery"><p>Kontu honek posta pertsonala erabiltzen du. Ikasleak esteka jasoko du pasahitz berria ezartzeko.</p>'+submit('Bidali esteka')+'</form></details>':
    '<details><summary>Pasahitza berrezarri</summary><form data-op="Reset"><p>Aurreko pasahitzak ez du balioko. Eman berria zuzenean ikasleari.</p><div class="pair">'+password()+'</div>'+submit('Aldatu pasahitza')+'</form></details>'):'<p>Kontua ez dago aktibo.</p>')+
   '</section><div id="hbReport" aria-live="polite"></div>';
  if(!p.active||teaching)return;
  const el=q('#hbReport');el.innerHTML='<p>Bilakaera kargatzen…</p>';
  const d=await api('Report',{id:p.id});if(n!==version)return;
  const skill={listening:'Entzumena',reading:'Irakurmena',grammar:'Gramatika',vocabulary:'Hiztegia',verb:'Aditzak',audio:'Entzumena',verbs:'Aditzak',lexicon:'Hiztegia',declension:'Deklinabidea'};
  const reasons={meaning:'Esanahia',form:'Forma',spacing:'Hitzen banaketa',ending:'Amaiera',help:'Pista',skip:'Erantzun gabe',reading:'Ulermena',a:'Lehen kontrastea',b:'Bigarren kontrastea'};
  const row=(t,v)=>'<div class="hb-line"><span>'+esc(t)+'</span><b>'+esc(v)+'</b></div>';
  const error=m=>'<article><b>'+esc(m.prompt||'Ariketa')+'</b><p>'+(m.picked?'Hautatutakoa · '+esc(m.picked)+'<br>':'')+(m.answer?'Zuzenketa · '+esc(m.answer):'')+'</p><p>'+esc(m.why)+'</p></article>';
  const panel=(t,html)=>'<section class="card"><h3>'+t+'</h3>'+(html||'<p>Oraindik ez dago daturik.</p>')+'</section>';
  el.innerHTML=panel('Bilakaera · '+date(d.updated),(d.stats||[]).map(s=>row(skill[s.skill]||s.skill,s.right+' / '+s.total+' zuzen')+'<progress max="'+Math.max(1,s.total)+'" value="'+s.right+'" aria-label="'+esc(s.skill)+'"></progress>').join(''))+
   (d.units?panel('Lan-koadernoa',row('Amaitutako unitateak',d.units.done+' / '+d.units.started+' hasita')+d.units.weak.map(x=>row(x.id,x.miss+' huts · '+x.tries+' saio')).join('')):'')+
   panel('Azken ulermen-probak',(d.tests||[]).map(t=>'<details><summary>'+date(t.day)+' · '+esc(t.title)+' · '+t.right+'/'+t.total+'</summary>'+(t.mistakes.map(error).join('')||'Dena zuzen')+'</details>').join('')+(d.readings||[]).map(r=>row(date(r.created_at)+' · Irakurmena',r.correct+'/'+r.total)).join(''))+
   panel('Berreskuratze-ibilbideak',d.repairs.map(r=>'<details><summary>'+esc(r.id)+' · '+r.errors+' huts · '+(r.completed?'Berreskuratuta':r.steps+'/6')+'</summary><p>'+esc(reasons[r.reason]||'Kontrastea')+' · '+r.support+' laguntza edo erantzun gabe</p><a href="/#sendotu/'+encodeURIComponent(r.id)+'">Ikusi ariketa zure saioan</a></details>').join(''))+
   panel('Berrikusteko fitxak',(d.errors||[]).map(m=>'<details><summary>'+m.errors+' huts · '+esc(m.prompt||'Ariketa')+' · '+(m.stage?'Berrikusita':'Zain')+'</summary>'+error(m)+'</details>').join(''))+
   panel('Azken jarduerak',(d.history||[]).map(h=>row(date(h.day)+' · '+h.title,h.total?h.right+'/'+h.total:'Eginda')).join(''));
 }
 function renderBank(){
  body.innerHTML='<div class="hb-tools"><h2>Ulermen-probak</h2><div>'+control('audio','+ Entzumena',true)+control('reading','+ Irakurmena',true)+'</div></div><p>Argitaratutako probak saioa hasi duten HitzBirako ikasleek ikusiko dituzte, dagokien atalean.</p><div id="hbEditor"></div><div id="hbBank"></div>';
  q('#hbBank').innerHTML=bank.map(t=>'<article class="card hb-tools"><div><p class="eyebrow">'+esc(t.level)+' · '+(t.kind==='audio'?'ENTZUMENA':'IRAKURMENA')+' · '+(t.published?'ARGITARATUTA':'ZIRRIBORROA')+'</p><h3>'+esc(t.title)+'</h3></div><div data-test="'+esc(t.id)+'">'+control('edit','Editatu')+control('toggle',t.published?'Ezkutatu':'Argitaratu')+'</div></article>').join('')||'<p>Sortu lehen proba audio edo testu batekin.</p>';
 }
 function question(v={}){
  return '<fieldset><legend>Galdera</legend>'+field('Enuntziatua','<textarea name="prompt" required maxlength="500" rows="2">'+esc(v.prompt)+'</textarea>')+
    ['A','B','C'].map((l,i)=>field(l,'<input name="option" required maxlength="400" value="'+esc(v.options?.[i])+'">')).join('')+
    field('Erantzun zuzena','<select name="answer" required><option value="">Aukeratu</option>'+options(['A','B','C'],'ABC'[v.answer])+'</select>')+
    field('Azalpena eta testuko edo audioko aztarna','<textarea rows="2" name="why" maxlength="900" required>'+esc(v.why)+'</textarea>')+control('remove','Kendu galdera')+'</fieldset>';
 }
 function renumber(){
  q('#hbEditor').querySelectorAll('legend').forEach((el,i)=>el.textContent=(i+1)+'. galdera');
 }
 async function edit(id,kind){
  const n=++version,t=id?await api('Edit',{id}):{kind,questions:[{},{}]};
  if(n!==version)return;
  clearURL();dirty=false;
  const audio=t.kind==='audio';
  q('#hbEditor').innerHTML='<form class="card" data-op="Save" data-kind="'+t.kind+'" data-id="'+esc(t.id)+'" data-rev="'+esc(t.revision)+'"><h3>'+(audio?'Entzumena':'Irakurmena')+'</h3><div class="pair">'+field('Izenburua','<input name="title" minlength="2" maxlength="120" required value="'+esc(t.title)+'">')+levelField(t.level)+'</div>'+
   (audio?(id?'':'<p>'+control('sample','Kargatu audio-adibidea')+' <small>A2 · Gorkaren mezua · Ahots sintetikoa · 19 s</small></p>')+field('MP3 fitxategia · 25 MB gehienez','<input type="file" accept=".mp3,audio/mpeg" name="file">')+field('Edo audioaren HTTPS helbidea','<input type="url" name="source" placeholder="https://…" value="'+esc(t.source?.startsWith('https:')?t.source:'')+'">')+'<audio controls preload="none" data-path="'+esc(t.source?.endsWith('.mp3')&&!t.source.includes('/')?t.source:'')+'" '+(t.url?'src="'+esc(t.url)+'"':'')+'></audio>':
   field('Irakurgaia','<textarea name="source" maxlength="20000" required rows="10">'+esc(t.source)+'</textarea>'))+
   '<div id="hbItems">'+t.questions.map(question).join('')+'</div>'+control('plus','+ Galdera gehitu')+'<div class="hb-tools">'+field('Egoera','<select name="published"><option value="no">Zirriborroa</option><option value="yes" '+(t.published?'selected':'')+'>Argitaratuta</option></select>')+submit('Gorde proba')+control('cancel','Utzi')+'</div><p role="status" class="feedback"></p></form>';
  renumber();q('#hbEditor').scrollIntoView({block:'start'});
 }
 async function collect(form,values){
  const audio=form.querySelector('audio'),file=values.file;
  const questions=[...form.querySelectorAll('fieldset')].map(set=>{
   const options=[...set.querySelectorAll('[name=option]')].map(el=>el.value.trim());
   if(new Set(options.map(s=>s.toLowerCase())).size!==3||options.includes(''))throw Error(messages.invalid);
   return {options,answer:'ABC'.indexOf(set.querySelector('select').value),prompt:set.querySelector('[name=prompt]').value.trim(),why:set.querySelector('[name=why]').value.trim()};
  });
  let source=values.source.trim()||audio?.dataset.path;
  if(file?.size){
   if(file.size>26214400||!/[.]mp3$/i.test(file.name))throw Error('Aukeratu 25 MB arteko MP3 fitxategi bat.');
   const {path,token}=await api('Upload');
   const {error}=await cloud.client().storage.from('hb-school-tracks').uploadToSignedUrl(path,token,file,{contentType:'audio/mpeg'});
   if(error)throw Error('Ezin izan da MP3 fitxategia igo.');
   source=path;audio.dataset.path=path;form.elements.file.value='';form.elements.source.value='';
  }
  if(!source)throw Error('Gehitu testua edo audioa.');
  return {source,kind:form.dataset.kind,id:form.dataset.id,revision:form.dataset.rev,title:values.title,level:values.level,published:values.published==='yes',questions};
 }
 root.oninput=e=>{
  if(!e.target.closest('form'))return;
  dirty=true;
  const audio=q('#hbEditor audio');if(!audio)return;
  if(e.target.name==='file'||e.target.name==='source'){
   clearURL();const form=e.target.form;
   if(e.target.name==='source')form.elements.file.value='';
   const f=form.elements.file.files[0],url=form.elements.source.value.trim();
   if(f)audio.src=objectURL=URL.createObjectURL(f);
   else if(url.startsWith('https://'))audio.src=url;
   else audio.removeAttribute('src');
  }
 };
 root.onsubmit=async e=>{
  e.preventDefault();if(busy)return;
  const form=e.target,v=Object.fromEntries(new FormData(form)),op=form.dataset.op;
  const button=form.querySelector('button[type=submit]'),err=form.querySelector('.feedback');
  if(v.password&&(v.password!==v.repeat||v.password.trim().length<8||new TextEncoder().encode(v.password).length>72)){
   say('Pasahitzek berdinak izan behar dute (8 karaktere gutxienez eta 72 byte gehienez).',true);return;
  }
  if(op==='Teacher'||op==='Create'&&v.role==='teacher'){
   const team=(op==='Teacher'?v.teaching:v.cohort).trim();
   if(!team)return say('Idatzi taldearen izena.',true);
   if(!confirm((op==='Teacher'?who().name:v.username)+' · Irakasle izendatu? Taldea: '+team+' · Taldeko ikasleen izenak, mailak eta berari bidalitako lanak ikusi ahal izango ditu.'))return;
  }
  if(op==='Recovery'&&!confirm(who().name+' · Bidali berreskuratze-esteka?'))return;
  if(op==='Reset'&&!confirm('@'+who().username+' · Pasahitza aldatu?'))return;
  button.disabled=busy=true;say('Gordetzen…');if(err)err.textContent='Gordetzen…';
  try{
   const data=op==='Teacher'?{id:selected,previous:who().teaching_cohort??null,teaching:v.teaching.trim()}:op==='Save'?await collect(form,v):{id:selected,username:(v.username||who()?.username||'').trim().toLowerCase(),level:v.level,cohort:v.cohort,password:v.password,...(op==='Create'?{teacher:v.role==='teacher'}:{})};
   const result=await api(op,data);
   await reload(mode,op==='Create'?result.id:mode==='students'?selected:null);
   say(({Teacher:'Irakasle-rola gordeta. Berritu saioa.',Recovery:'Berreskuratze-esteka eskatuta.',Reset:'Pasahitza aldatuta.',Assign:'Esleipena gordeta.',Create:'Kontua sortuta.',Save:'Proba gordeta.'})[op]);
  }catch(ex){say(ex.message,true);if(err)err.textContent=ex.message}
  finally{busy=button.disabled=false;if(v.password){form.elements.password.value='';form.elements.repeat.value=''}}
 };
 root.onclick=async e=>{
  const b=e.target.closest('button[data-do],button[data-user]');if(!b||busy)return;
  const action=b.dataset.do;
  try{
   if(action==='revoke'){
    const person=who();if(!person?.teaching_cohort||!confirm(person.name+' · Kendu irakasle-rola? Taldeko lanetarako sarbidea galduko du.'))return;
    busy=true;await api('Teacher',{id:person.id,teaching:null,previous:person.teaching_cohort});
    await reload('students',person.id);say('Irakasle-rola kenduta.');return;
   }
   if(action==='sample'){
    if(!canLeave())return;
    busy=true;
    const form=b.closest('form'),res=await fetch('/admin/gorka.b64');
    if(!res.ok)throw Error('Ezin izan da adibidea kargatu.');
    const bytes=Uint8Array.from(atob(await res.text()),c=>c.charCodeAt(0));
    const data=new DataTransfer();
    data.items.add(new File([bytes],'gorka-a2.mp3',{type:'audio/mpeg'}));
    form.elements.file.files=data.files;
    form.elements.source.value='';
    form.elements.file.dispatchEvent(new Event('input',{bubbles:true}));
    form.elements.title.value='Gorkaren mezua';
    form.elements.level.value='A2';
    form.elements.published.value='no';
    q('#hbItems').innerHTML=[
     ['Zergatik ez da gaur zinemara joango?','Lanean dagoelako','Sarrerarik ez duelako','Goiz jaiki behar duelako',0,'Lanean dago eta berandu iritsiko da etxera.'],
     ['Noiz elkartu nahi du?','Gaur seietan','Bihar zazpietan','Bihar seietan',2,'Gaurko arazoa azaldu ondoren, biharko plana proposatzen du.'],
     ['Non itxarongo dio Aneri?','Zinema barruan','Aneren etxe aurrean','Geltokian',1,'«Zure etxe aurrean» esatean, Aneren etxeaz ari da.']
    ].map(([prompt,a,b,c,answer,why])=>question({prompt,options:[a,b,c],answer,why})).join('');
    renumber();say('Adibidea prest. Entzun, moldatu eta gorde zirriborro gisa.');return;
   }
   if(action==='plus'||action==='remove'){
    const count=q('#hbItems').children.length;
    if(action==='plus'&&count<20)q('#hbItems').insertAdjacentHTML('beforeend',question());
    else if(action==='remove'&&count>2)b.closest('fieldset').remove();
    else return say('Proba bakoitzak 2–20 galdera izan behar ditu.',true);
    dirty=true;renumber();return;
   }
   if(!canLeave())return;
   say('');const id=b.closest('[data-test]')?.dataset.test;
   if(action==='toggle'){
    busy=true;const t=bank.find(x=>x.id===id);
    await api('Publish',{id,published:!t.published,revision:t.revision});await reload('bank');say('Egoera eguneratuta.');
   }else if(['audio','reading','edit'].includes(action))await edit(id,action);
   else if(action==='add'||b.dataset.user){selected=b.dataset.user||'';list();await details();q('#hbStudent').scrollIntoView({block:'start'})}
   else await reload(['bank','students'].includes(action)?action:mode,mode==='students'?selected:null);
  }catch(ex){say(ex.message,true)}finally{busy=false}
 };
 window.addEventListener('beforeunload',e=>{if(dirty){e.preventDefault();e.returnValue=true}});
 try{await reload(location.hash==='#probak'?'bank':'students',location.hash==='#berria'?'new':null)}catch(e){say(e.message,true)}
};
