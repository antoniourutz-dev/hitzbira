'use strict';
// Each level offers a grammar drill, a change of audience and an independent production.
function HBClassBank(level){
 const read=HBZubiak.find(z=>z.level===level);
 const path=HBAhotsak.find(u=>u.level===level);
 const listen={kind:'custom',lesson:path.audio.id,title:'Entzun eta idatzi · '+path.audio.title,brief:'Entzun pasartea eta egin ulermen-galderak. Irakurri «'+path.reading.title+'». Itzuli hona eta idatzi zure erantzuna.\n\n'+path.prompt+'\n\n'+path.reading.source,goal:path.goal};
 const end={
  A1:['Lagun bati gonbita','Gonbidatu lagun bat igandean parkera. Esan zer ordutan, non eta zer eramango duzun. Galdetu ea etorriko den.','Ordua, lekua eta galdera bat idatzi ditut.'],
  A2:['Plan aldaketa','Euria dela eta, azoka lekuz aldatu dute. Azaldu lagunari lehengo plana, aldaketa eta nola joango zareten.','Lehen eta orain bereizi ditut. Arrazoia eta beste aukera bat eman ditut.'],
  B1:['Ibilaldia antolatu','Idatzi elkarteari mezu bat. Kontatu aurreko ibilaldian izandako arazo bat eta proposatu bi hobekuntza hurrengorako.','Gertakaria iraganean eman dut. Hobekuntza bakoitzaren zergatia azaldu dut.'],
  B2:['Herriko zerbitzuak','Idatzi udalari gutun formal bat zaintza zerbitzuaren ordutegia zabaltzeko. Kontatu kasu bat, azaldu ondorioa eta egin bi eskaera arrazoitu. 200 hitz inguruko praktika.','Agurra eta eskaerak formalak dira. Kausa, ondorioa eta proposamena ondo lotu ditut.'],
  C1:['Etxebizitza eta datuak','Idatzi herriko aldizkarirako iritzi artikulua. Nola erabili behar dira etxebizitzen datuak udal erabakiak hartzeko? Eman tesia, kontrako argudio bat eta erantzuna. 300 hitz inguruko praktika.','Datua eta iritzia bereizi ditut. Aurkako ikuspegia landu dut eta amaierak tesiari erantzuten dio.'],
  C2:['Artxiboaren etorkizuna','Ondare arloko aditu gisa, egin txosten bat udal batzordearentzat. Azaldu ahozko artxiboa zabaltzearen aukerak eta mugak. Alderatu bi bide eta proposatu ebaluazio irizpideak. 350 hitz inguruko praktika.','Termino zehatzak erabili ditut. Arriskuak, salbuespenak eta erabakiaren ondorioak bereizi ditut.']
 }[level];
 const drills=HBEsaldiak.filter(c=>c.level===level).map(c=>({
  kind:'exercise',title:c.title,lesson:c.lesson,goal:'Bi hutsuneak bete ditut eta forma bera beste egoera batean erabili dut.',
  brief:HBSceneBrief(c),
  items:c.recall.map(r=>({prompt:r.replace(/\[.*?\]/,'_____'),key:r.match(/\[(.+?)\]/)[1],why:c.why}))
 }));
 return [drills[0],{kind:'read',title:read.title,brief:read.source+'\n\n'+read.tasks[0].lead,goal:read.tasks[0].check},
  {kind:'write',title:end[0],brief:end[1],goal:end[2]},listen,...drills.slice(1)];
}
// Classroom and Gaur share the same order. Feedback is an independent notice.
function HBTaskOrder(list,staff,today,hasDraft=()=>false){
 const order=staff?['sent','revise','open','done']:['revise','open','sent','done'];
 const group=t=>staff?order.indexOf(t.state):
  t.state==='sent'?3:t.state==='done'?4:t.due<=today?0:hasDraft(t)?1:2;
 return list.map(t=>[group(t),t]).sort(([a,x],[b,y])=>
  a-b||x.due.localeCompare(y.due)||order.indexOf(x.state)-order.indexOf(y.state)||x.step-y.step
 ).map(([,t])=>t);
}
function HBGela({cloud,show,root,esc,I,say,go}){
 const {day,clean,transition,studentView,levels}=HBClassFlow;
 const now=()=>day(new Date()),plus=n=>new Date(Date.parse(now())+n*86400000).toISOString().slice(0,10);
 const guest=!cloud.user(),profile=cloud.profile?.()||{},teacher=!!(profile.school||profile.schoolTeacher||profile.teacher);
 const kinds={exercise:'Gramatika',read:'Irakurri eta moldatu',write:'Idazlana',custom:'Nire ataza'};
 const titles={open:'Egiteko',sent:'Bidalita',revise:'Berridazteko',done:'Zuzenduta'};
 const notices={same:'Sartu aldaketaren bat berriz bidali aurretik.',changed:'Lana aldatu egin da. Eguneratu azken bertsioa ikusteko.',invalid:'Berrikusi eremuak eta epeak.',denied:'Ez duzu sarbiderik. Egiaztatu kontua eta taldea.',offline:'Ezin izan da zerbitzariarekin konektatu. Saiatu berriro.'};
 const ndate=d=>{
  const [y,m,n]=day(new Date(d)).split('-');
  return (y!==now().slice(0,4)?y+' · ':'')+['urt.','ots.','mar.','api.','mai.','eka.','uzt.','abu.','ira.','urr.','aza.','abe.'][+m-1]+' '+Number(n);
 };
 const when=d=>ndate(d)+' · '+new Intl.DateTimeFormat('eu-ES',{hour:'2-digit',minute:'2-digit',hourCycle:'h23',timeZone:'Europe/Madrid'}).format(new Date(d));
 const a=(href,text,style='cl-link')=>'<a class="'+style+'" href="'+esc(href)+'">'+text+'</a>';
 const button=(act,text,style='cl-btn')=>'<button type="button" class="'+style+'" data-gela="'+esc(act)+'">'+text+'</button>';
 const opt=(id,t,selected=false)=>'<option value="'+esc(id)+'" '+(selected?'selected':'')+'>'+esc(t)+'</option>';
 const userRole=s=>s?'irakaslea':'ikaslea';
 const dest=(s,id='')=>'#ikasgela/'+userRole(s)+(id?'-'+id:'');
 const waiting=t=>['revise','open'].includes(t.state);
 const status=(t,staff)=>'<span class="cl-tag cl-'+t.state+'">'+(staff&&t.state==='sent'?'Zuzentzeko':titles[t.state])+'</span>';
 const date=t=>'<span class="'+(waiting(t)&&t.due<=now()?'cl-alert':'')+'">'+(waiting(t)&&t.due<now()?'Epez kanpo · ':t.due===now()?'Gaur · ':'')+ndate(t.due)+'</span>';
 const sorted=(list,staff)=>HBTaskOrder(list,staff,now(),hasDraft);
 const local=new Map(),sample=[],people=[{id:'demo1',group:null,name:'Ane',cohort:'Itsasoa',level:'B2'},{id:'demo2',group:null,name:'Iker',cohort:'Itsasoa',level:'B2'}];
 const tabs=new Map();
 let demoStudent='demo1',serial=0,summaryCache,observer;
 const remember=(staff,data)=>{if(!guest&&data.list)summaryCache={staff,data,at:Date.now(),uid:cloud.user()?.id}};
 const recent=staff=>!guest&&summaryCache?.staff===staff&&summaryCache.uid===cloud.user()?.id&&Date.now()-summaryCache.at<60000?summaryCache.data:null;
 const read=k=>{try{return JSON.parse((guest?local.get(k):cloud.storage.getItem(k))||'null')}catch{return null}};
 const save=(k,v)=>{if(guest){local.set(k,JSON.stringify(v));return true}
  if(!cloud.canSaveStories())return false;
  cloud.storage.setItem(k,JSON.stringify(v));return true};
 const clear=k=>guest?local.delete(k):cloud.storage.removeItem(k);
 function example(b,staff){
  if(b.op==='assign'){
   for(const p of b.targets)for(const [i,t] of b.tasks.entries()){
    if(sample.some(r=>r.batch===b.batch&&r.step===i+1&&r.student_id===p.id))continue;
    sample.push({...clean(t,now()),id:crypto.randomUUID(),student_id:p.id,author:'Maialen',state:'open',step:i+1,level:b.level,plan:b.plan,batch:b.batch,attempts:[],version:1});
   }
   demoStudent=b.targets[0].id;return {ok:true};
  }
  const list=sample.filter(t=>staff||t.student_id===demoStudent);
  if(b.op==='list')return {teacher:true,people:staff?people:[],list};
  const item=list.find(t=>t.id===b.id);if(!item)return {error:'denied'};
  if(b.op!=='open'){
   const patch=transition(item,b,staff);if(patch.error)return patch;
   Object.assign(item,patch);demoStudent=item.student_id;
  }
  return {row:staff?item:studentView(item)};
 }
 if(guest){
  example({op:'assign',targets:[people[0]],level:'B2',plan:'Aste honetan',batch:'demo',tasks:HBClassBank('B2').slice(0,3).map((t,i)=>({...t,due:plus(1+2*i)}))},true);
  example({op:'submit',id:sample[0].id,body:'Kaixo, Maddi! Denbora gehiago badut, zurekin entrenatuko nuke. Larunbatean paseo bat emango dugu?',answers:['banu','badut'],version:1},false);
 }
 async function request(b,staff){
  if(guest)return example(b,staff);
  try{
   const {data,error}=await cloud.student('schoolClassroom',{...b,side:staff?'teacher':'student'});
   if(error||!data)return {error:error?.context?.status===403?'denied':'offline'};
   return data;
  }catch{return {error:'offline'}}
 }
 const feedbackKey=t=>'sustrai-gela-feedback-'+t.id;
 const unread=t=>['revise','done'].includes(t.state)&&read(feedbackKey(t))!==t.version;
 const hasDraft=t=>{
  if(!waiting(t))return false;
  const key='sustrai-gela-ikaslea-'+t.id+'-';
  if(t.state==='revise')return !!read(key+'editing');
  return Object.values(read(key+'0-open')||{}).some(v=>typeof v==='string'&&v.trim());
 };
 function feedbackLinks(list,primary){
  const fresh=list.filter(t=>t!==primary&&unread(t));
  if(!fresh.length)return '';
  const links=fresh.map(t=>a(dest(false,t.id),'<span><b>'+titles[t.state]+'</b> · '+esc(t.title)+'</span><strong>Irakurri →</strong>','cl-new')).join('');
  return fresh.length===1?links:'<details class="cl-roster hb-feedback"><summary>Iritzi berriak · '+fresh.length+'</summary>'+links+'</details>';
 }
 async function refresh(){
  const target=document.getElementById('hbToday'),notice=document.getElementById('hbNotice');
  if(guest||teacher||!target||!notice||!cloud.student)return;
  const r=await request({op:'list'},false);
  if(!target.isConnected||!notice.isConnected)return;
  if(!r.list){
   if(r.error==='offline')notice.innerHTML=a('#ikasgela','Ezin izan dira atazak kargatu. Saiatu berriro →','back');
   return;
  }
  remember(false,r);
  const rows=sorted(r.list,false),next=rows.find(waiting);
  if(next){
   const action=hasDraft(next)?'Jarraitu':next.state==='revise'?'Berridatzi':'Hasi';
   const old=target.querySelector('.bz-copy a.primary');
   if(old)notice.innerHTML=a(old.getAttribute('href'),'Nire praktika · '+esc(target.querySelector('h1')?.textContent||'Jarraitu')+' →','back');
   target.innerHTML='<section class="bz-home"><div class="bz-art bz-p1" aria-hidden="true"></div><div class="bz-copy"><div class="eyebrow">IKASGELA · '+esc(next.level)+' · '+titles[next.state]+'</div><h1>'+esc(next.title)+'</h1><p>'+esc(next.author||'Irakaslea')+' · '+date(next)+'</p>'+a(dest(false,next.id),action+I('arrow',18),'primary')+'</div></section>';
  }
  notice.insertAdjacentHTML('afterbegin',feedbackLinks(rows,next));
 }
 // Display links to the existing workshop, keeping its revisions and drafts there.
 async function workshop(el,staff){
  const who=cloud.user();
  if(!who||cloud.internal?.()||!cloud.canSaveStories()||!cloud.client?.())return;
  try{
   const {data,error}=await cloud.client().from('sr_tailerra').select('id,title,status,owner_id,parent_id,created_at').order('created_at',{ascending:false}).limit(300);
   if(error||!el.isConnected||!Array.isArray(data)||cloud.user()?.id!==who.id)return;
   const pending=data.filter(t=>staff?t.owner_id!==who.id&&t.status!=='itzulita':
    t.owner_id===who.id&&t.status==='itzulita'&&!data.some(k=>k.parent_id===t.id));
   if(!pending.length)return;
   const url='/idazlanak/tailerra/';
   el.innerHTML='<details class="cl-roster"><summary>Idazlan Tailerra · '+(staff?'Zuzentzeko':'Zuzenketak')+' ('+pending.length+')</summary>'+
    pending.slice(0,5).map(t=>a(url+'?lana='+encodeURIComponent(t.id),esc(t.title)+' →','cl-pupil')).join('')+
    a(url+(staff?'?irakaslea=1':''),'Ireki tailerra →')+'</details>';
  }catch{/* The classroom stays available when the separate workshop is offline. */}
 }
 async function page(arg='',saved=null){
  observer?.abort();observer=new AbortController();
  const staff=['irakaslea','taldeak','atazak'].includes(arg)||arg.startsWith('irakaslea-')||arg.startsWith('plan')||(!arg&&teacher);
  const token=++serial;
  show('<section class="cl" id="clRoom" aria-busy="true"><p role="status">Ikasgela kargatzen…</p></section>');
  const room=document.getElementById('clRoom'),q=id=>room.querySelector('#cl'+id);
  const active=()=>room.isConnected&&token===serial;
  if(arg==='panela'){
   if(guest||!profile.school){room.setAttribute('aria-busy','false');room.innerHTML='<div class="cl-box"><h2>Administratzailearen kontua behar da.</h2>'+a('#ikasgela','Ikasgela')+'</div>';return}
   return HBDesk.settings({room,request,I,active,say:msg=>{tabs.clear();summaryCache=null;say(msg)}});
  }
  const id=arg.startsWith(userRole(staff)+'-')?arg.slice(userRole(staff).length+1).replace(/~atazak$/,''):'';
  const builder=arg.startsWith('plan');
  const fromTasks=staff&&arg.startsWith('irakaslea-')&&arg.endsWith('~atazak');
  // A fresh, owner-checked detail is always required. The summary is only navigation metadata.
  const reuse=id&&!builder?recent(staff):null;
  const [data,detail]=saved?[saved.data,saved.detail]:await Promise.all([
   reuse||request({op:'list'},staff),id&&!builder?request({op:'open',id},staff):null]);
  if(!active())return;
  room.setAttribute('aria-busy','false');
  if(!data.list||detail?.error){
   room.innerHTML='<div class="cl-box"><h2>Ikasgela</h2><p>'+esc(notices[data.error||detail?.error]||notices.offline)+'</p>'+a('#ikasgela','Itzuli ikasgelara')+' · '+a('#home','Hasiera')+'</div>';return;
  }
  if(!reuse&&!saved)remember(staff,data);
  const rows=sorted(data.list,staff),students=data.people||[],settings=HBDesk.config(data.panel);
  const label=t=>students.find(x=>x.id===t.student_id&&(!t.group_id||x.group===t.group_id))?.name||'Ikaslea';
  const switches=guest&&data.teacher?'<div class="cl-switch">'+[false,true].map(s=>a(dest(s),s?'Irakaslea':'Ikaslea',s===staff?'cl-active':'')).join('')+'</div>':data.teacher&&!data.manager?a(dest(!staff),staff?'Ikasle gisa':'Irakasle gisa'):'';
  const demo=guest?'<div class="cl-demo"><div><b>Proba gela</b> · Saio honetarako</div><button class="cl-link" data-act="login">Saioa hasi →</button></div>':'';
  const login=guest&&!staff&&!detail?'<select id="clDemo" aria-label="Probako ikaslea">'+people.map(x=>opt(x.id,x.name,demoStudent===x.id)).join('')+'</select>':'';
  room.innerHTML=demo+'<div class="cl-bar">'+a(fromTasks?'#ikasgela/atazak':detail||builder?dest(staff):teacher?'#eguna':'#home',I('back',16)+(fromTasks?'Atazak':detail||builder?'Ikasgela':teacher?'Nire ikasketa':'Gaur'))+'<div class="cl-line">'+login+switches+'</div></div><div id="clView"></div><p id="clMsg" role="alert" hidden></p>';
  if(q('Demo'))q('Demo').onchange=e=>{demoStudent=e.target.value;page('ikaslea')};
  const view=q('View'),warn=text=>{q('Msg').hidden=false;q('Msg').textContent=text;q('Msg').scrollIntoView({block:'nearest'})};
  let busy=false;
  async function send(b,success){
   if(busy)return;
   busy=true;q('Msg').hidden=true;
   const locks=[...view.querySelectorAll('button:not(:disabled),input:not(:disabled),textarea:not(:disabled),select:not(:disabled)')];
   locks.forEach(el=>el.disabled=true);view.setAttribute('aria-busy','true');
   const sendButton=view.querySelector('form button:not([type=button])');
   const original=sendButton?.textContent;
   if(sendButton)sendButton.textContent='Gordetzen…';
   const r=await request(b,staff);busy=false;
   if(sendButton)sendButton.textContent=original;
   if(!active())return;
   view.setAttribute('aria-busy','false');locks.forEach(el=>el.disabled=false);
   if(r.error){
    warn(notices[r.error]||notices.offline);
    if(r.error==='changed'){
     const retry=document.createElement('button');retry.type='button';retry.className='cl-alt';retry.textContent='Eguneratu';
     retry.onclick=()=>page(arg);q('Msg').append(' ',retry);
    }
    return;
   }
   success(r);
  }
  const linkTo=t=>dest(staff,t.id)+(fromTasks||arg==='atazak'?'~atazak':'');
  async function groupPanel(){
   const panel=q('Group'),db=cloud.client();
   if(panel.childElementCount)return;
   const message=(s)=>{const el=q('GroupMsg');if(el)el.textContent=s};
   if(!staff){
    panel.innerHTML='<h2>Sartu talde batean</h2><p>Idatzi irakaslearen kodea. Taldeko irakasleak zure izena, helbide elektronikoa, ikasketa jarduera eta entregatutako lanak ikusi ahal izango ditu. Zirriborroak pribatuak dira.</p>'+
      '<form class="cl-line" id="clJoin"><label>Taldearen kodea<input required name="code" maxlength="20" autocomplete="off" autocapitalize="characters"></label><button class="cl-btn">Sartu taldean</button></form><p id="clGroupMsg" role="status"></p>'+
      '<div id="clJoined"></div>'+a('/idazlanak/tailerra/?taldeak=1','Nire taldeak kudeatu ↗');
    const joined=async()=>{
     const {data:groups,error}=await db.rpc('sr_my_groups');
     if(active()&&!error&&Array.isArray(groups))q('Joined').innerHTML=groups.map(g=>'<div class="cl-cohort"><strong>'+esc(g.name)+'</strong><span>'+esc(g.teacher)+'</span></div>').join('');
    };
    joined().catch(()=>message(notices.offline));
    q('Join').onsubmit=async e=>{
     e.preventDefault();const form=e.currentTarget,submit=form.querySelector('button');
     const code=form.elements.code.value.trim();if(!code)return;
     submit.disabled=true;message('Kodea egiaztatzen…');
     try{
      const {data:g,error}=await db.rpc('sr_join_group',{p_code:code});
      if(!active())return;
      if(error||!g)return message('Egiaztatu kodea irakaslearekin.');
      form.reset();message('Taldean zaude · '+g.name+'. Eguneratu atazak irakasleak plana esleitzean.');joined().catch(()=>{});
     }catch{message(notices.offline)}finally{submit.disabled=false}
    };
    return;
   }
   panel.innerHTML='<h2>Nire taldeak</h2><p>Sortu taldea eta eman kodea ikasleei modu pribatuan. Ikasleak sartu ondoren, eguneratu zerrenda plana esleitu aurretik.</p><div id="clOwned"></div>'+
    '<form class="cl-line" id="clCreate"><label>Talde berriaren izena<input name="group" placeholder="B2 · Asteazkena" minlength="2" maxlength="80" required></label><button class="cl-btn">Sortu taldea</button></form><p id="clGroupMsg" role="status"></p>'+
    a('/idazlanak/tailerra/?irakaslea=1','Idazlanen panela ↗');
   async function load(){
    const {data:g,error}=await db.from('sr_groups').select('id,name,join_code').eq('teacher_id',cloud.user().id).eq('archived',false);
    if(!active())return;
    if(error)return message(notices.offline);
    q('Owned').innerHTML=g.map((v,i)=>'<div class="cl-cohort"><strong>'+esc(v.name)+'</strong><span>'+students.filter(p=>p.group===v.id).length+' ikasle</span><code>'+esc(v.join_code)+'</code>'+button('copy'+i,'Kodea kopiatu','cl-alt')+'</div>').join('');
    g.forEach((v,i)=>{q('Owned').querySelector('[data-gela=copy'+i+']').onclick=async()=>{
     try{await navigator.clipboard.writeText(v.join_code);message('Kodea kopiatuta.')}catch{message('Hautatu eta kopiatu kodea.')}
    }});
   }
   q('Create').onsubmit=async e=>{
    e.preventDefault();const form=e.currentTarget,submit=form.querySelector('button'),name=form.elements.group.value.trim();
    if(name.length<2)return message('Idatzi taldearen izena.');
    submit.disabled=true;message('Taldea sortzen…');
    try{
     const {error}=await db.from('sr_groups').insert({name});
     if(!active())return;
     if(error)return message('Ezin izan da taldea sortu. Egiaztatu izena.');
     form.reset();await load();message('Taldea sortuta. Partekatu kodea zure ikasleekin.');
    }catch{message(notices.offline)}finally{submit.disabled=false}
   };
   await load().catch(()=>message(notices.offline));
  }
  function dashboard(){
   const tabId=[cloud.user()?.id||demoStudent,userRole(staff)+(fromTasks||arg==='atazak'?'-atazak':'')].join('/');
   const lastTab=tabs.get(tabId)||{};
   const inline=!guest&&!(staff&&data.teaching&&!profile.teacher)&&!(data.manager&&staff)&&!cloud.internal?.()&&!!cloud.client?.();
   const manage=guest?'':data.manager&&staff?a('/admin/','Ikasleak')+a('#ikasgela/panela','Panela antolatu'):inline?button('group',staff?'Nire taldeak':'Sartu talde batean','cl-link'):'';
   const canPlan=staff&&students.length;
   const firstPlan=canPlan&&!rows.length;
   const pupils=staff&&data.teaching?students.filter(p=>!p.group&&p.cohort===data.teaching):[];
   const roster=pupils.length?'<details class="cl-roster" '+(!rows.length?'open':'')+'><summary>Nire ikasleak · '+pupils.length+'</summary>'+
    pupils.map(p=>a('#ikasgela/plan-'+p.id,'<span>'+esc(p.level||'—')+'</span><b>'+esc(p.name)+'</b><strong>Plana prestatu →</strong>','cl-pupil')).join('')+'</details>':'';
   const first=staff&&arg!=='atazak'&&settings.landing==='todo'&&rows.some(t=>t.state==='sent')?'todo':'all';
   let filter=lastTab.filter||first;
   const buckets=[['all','Denak'],['todo',staff?'Zuzentzeko':'Egiteko'],['pending',staff?'Zain':'Bidalita'],['done','Zuzenduta']];
   view.innerHTML='<div class="cl-heading desk-heading"><div><h1>'+(arg==='taldeak'?'Taldeak':arg==='atazak'?'Atazak':staff?'Nire ikasgela'+(data.teaching?' · '+esc(data.teaching):''):'Nire atazak')+'</h1></div><div class="cl-line">'+manage+(firstPlan&&!guest?button('reload',I('repeat',16)+' Eguneratu','cl-link'):canPlan?a('#ikasgela/plan',I('edit',17)+' Plana edo ataza','cl-btn'):'')+'</div></div>'+
    (inline?'<section class="cl-box" id="clGroup" hidden></section>':'')+'<div id="clOverview"></div>'+roster+
    '<section id="clQueue" '+(rows.length?'':'hidden')+'><div class="cl-bar"><h2>'+(staff?'Atazak':'Ikasketa plana')+'</h2>'+(!guest&&rows.length?button('reload',I('repeat',16)+' Eguneratu','cl-link'):'')+'</div>'+
    '<div class="cl-tools"><div id="clFilters" class="cl-line">'+buckets.map(([k,t])=>button(k,t,'cl-chip')).join('')+'</div>'+
    '<div class="desk-query">'+(new Set(rows.map(t=>t.level)).size>1?'<select aria-label="Iragazi mailaren arabera" id="clFilterLevel">'+opt('','Maila guztiak')+levels.filter(l=>rows.some(t=>t.level===l)).map(l=>opt(l,l)).join('')+'</select>':'')+
    (staff?'<input id="clSearch" type="search" aria-label="Bilatu ikaslea, taldea edo ataza" placeholder="Ikaslea, taldea edo ataza">':'')+'</div></div><div id="clRows"></div></section>';
   if(inline){
    const toggle=room.querySelector('[data-gela=group]');
    toggle.setAttribute('aria-controls','clGroup');toggle.setAttribute('aria-expanded','false');
    toggle.onclick=()=>{q('Group').hidden=!q('Group').hidden;toggle.setAttribute('aria-expanded',String(!q('Group').hidden));if(!q('Group').hidden)groupPanel()};
    if(!rows.length&&(!staff||!students.length))toggle.click();
   }
   if(arg==='taldeak'){
    q('Queue').remove();view.querySelector('.cl-roster')?.remove();
    const groups=new Map();
    for(const p of students){
     const key=p.group||p.cohort||'';
     if(!groups.has(key))groups.set(key,[]);
     groups.get(key).push(p);
    }
    q('Overview').innerHTML=[...groups].map(([key,members])=>{
     const head=members[0],name=head.cohort||'Talderik gabe';
     return '<section class="cl-box"><div class="cl-bar"><h2>'+esc(name)+' · '+members.length+'</h2>'+
      (key?a('#ikasgela/plan~taldea~'+students.indexOf(head)+'~'+head.id,'Taldeari esleitu →','cl-alt'):'')+'</div>'+
      members.map(p=>a('#ikasgela/plan-'+p.id,'<span>'+esc(p.level||'—')+'</span><b>'+esc(p.name)+'</b><strong>Plana prestatu →</strong>','cl-pupil')).join('')+'</section>';
    }).join('')||'<p>Oraindik ez dago ikaslerik.</p>';
    const reload=room.querySelector('[data-gela=reload]');if(reload)reload.onclick=()=>page(arg);
    return;
   }
   view.insertAdjacentHTML('afterbegin','<div id="clWorkshop"></div>');
   workshop(q('Workshop'),staff);
   if(q('FilterLevel')&&rows.some(t=>t.level===lastTab.level))q('FilterLevel').value=lastTab.level;
   if(q('Search'))q('Search').value=lastTab.term||'';
   const person=t=>staff?label(t):t.author;
   const type=t=>HBDesk.blocks[HBDesk.kind(t)]?.[0]||'Ataza';
   const time=t=>t.state==='sent'&&t.submitted_at?'Bidalita · '+ndate(t.submitted_at):t.state==='done'?'':date(t);
   function overview(all,todo,pending,done){
    if(!all.length&&rows.length){q('Overview').replaceChildren();return}
    if(firstPlan){
     q('Overview').innerHTML='<section class="cl-feature"><div><small>Irakaslea</small><h2>Prestatu lehen plana</h2><p>Aukeratu ikaslea edo taldea, egokitu ariketak eta zehaztu epeak.</p>'+
      a('#ikasgela/plan','Plana edo ataza '+I('arrow',18),'cl-bright')+'</div>'+HBDesk.illustration(true)+'</section>';
     return;
    }
    const next=todo[0]||(!staff&&all.find(unread));
    const action=staff?'Zuzendu':next?.state==='done'?'Irakurri':next&&hasDraft(next)?'Jarraitu':next?.state==='revise'?'Berridatzi':'Hasi';
    const caption=staff?'Zuzentzeko · '+todo.length:next?.state==='done'?'Iritzi berria':next?.state==='revise'?'Irakaslearen iritzia · Berridatzi':'Hurrengo ataza';
    const title=next?next.title:staff?!students.length?data.teaching?'Oraindik ez dago ikaslerik':'Hasi zure taldea':'Dena egunean':!rows.length?'Ongi etorri':pending.length?'Irakaslearen zain':'Dena eginda';
    const detail=next?esc([person(next),next.level,type(next)].filter(Boolean).join(' · '))+(time(next)?' · '+time(next):''):
     staff?!students.length?data.teaching?'Eskatu administratzaileari ikasleak talde honetan sartzeko.':'Gehitu ikasleak lehen plana esleitzeko.':pending.length?pending.length+' ataza ikasleen zain.':'Ez dago lanik zuzentzeko.':
     !rows.length?'Irakasleak esleitutako atazak hemen agertuko dira.':pending.length?'Lana bidalita dago. Hemen ikusiko duzu erantzuna.':'Jarraitu zure erritmoan.';
    const count=staff?done.length:done.length+pending.length;
    const meter=all.length?'<div class="cl-meter"><progress value="'+count+'" max="'+all.length+'" aria-label="'+(staff?'Zuzendutako atazak':'Bidalitako atazak')+'"></progress><span><strong>'+count+' / '+all.length+'</strong> '+(staff?'zuzenduta':'bidalita · '+pending.length+' zain · '+done.length+' zuzenduta')+'</span></div>':'';
    q('Overview').innerHTML='<section class="cl-feature"><div><small>'+esc(next?caption:staff?'Irakaslea':'Ikaslea')+'</small><h2>'+esc(title)+'</h2><p>'+detail+'</p>'+
      (next?a(linkTo(next),action+I('arrow',18),'cl-bright'):!staff?a('#practice','Landu ariketak '+I('arrow',17),'cl-bright'):!students.length&&data.manager?a('/admin/#berria','Gehitu ikaslea','cl-bright'):'')+
      '</div>'+HBDesk.illustration(staff)+meter+'</section>'+
      (staff?'':feedbackLinks(all,next));
   }
   if(!rows.length&&inline&&(!staff||!students.length))q('Overview').hidden=true;
   function paint(){
    const term=q('Search')?.value.trim().toLowerCase()||'';
    const lv=q('FilterLevel')?.value;
    const all=rows.filter(t=>!lv||lv===t.level).filter(t=>!term||[t.title,t.plan,t.level,label(t),students.find(p=>p.id===t.student_id&&(!t.group_id||t.group_id===p.group))?.cohort].join(' ').toLowerCase().includes(term));
    const todo=all.filter(t=>staff?t.state==='sent':waiting(t)),pending=all.filter(t=>staff?waiting(t):t.state==='sent'),done=all.filter(t=>t.state==='done');
    const groups={all,todo,pending,done};
    if(filter==='todo'&&!todo.length&&!term&&!lv)filter='all';
    tabs.set(tabId,{filter,level:lv,term:q('Search')?.value});
    overview(all,todo,pending,done);
    for(const [k,t] of buckets){
     const b=q('Filters').querySelector('[data-gela="'+k+'"]');
     b.setAttribute('aria-pressed',String(k===filter));b.disabled=!groups[k].length&&k!=='all'&&k!==filter;
     b.innerHTML=esc(t)+' <span>'+groups[k].length+'</span>';
    }
    const list=groups[filter];
    q('Rows').innerHTML=list.map(t=>{
     const icon=HBDesk.blocks[HBDesk.kind(t)]?.[1]||'edit';
     return a(linkTo(t),'<div class="cl-num desk-'+icon+'">'+I(icon,21)+'</div><div class="cl-main"><small>'+esc([person(t),t.level,t.plan,t.step+'. urratsa'].filter(Boolean).join(' · '))+'</small><b>'+esc(t.title)+'</b></div><div class="cl-info">'+(!staff&&unread(t)?'<b class="cl-alert">Berria</b>':!staff&&hasDraft(t)?'<b>Jarraitu</b>':'')+status(t,staff)+time(t)+'</div>'+I('arrow',17),'cl-row');
    }).join('')||'<div class="cl-box"><b>Ez dago emaitzarik.</b> '+button('reset','Erakutsi denak','cl-link')+'</div>';
    const reset=q('Rows').querySelector('button');
    if(reset)reset.onclick=()=>{filter='all';if(q('FilterLevel'))q('FilterLevel').value='';if(q('Search'))q('Search').value='';paint()};
   }
   q('Filters').onclick=e=>{const b=e.target.closest('button');if(b){filter=b.dataset.gela;paint()}};
   if(q('Search'))q('Search').oninput=paint;
   if(q('FilterLevel'))q('FilterLevel').onchange=paint;
   const reload=room.querySelector('[data-gela=reload]');if(reload)reload.onclick=()=>page(arg);paint();
   // Update on return from the other tab without wiping a search, a code or a form.
   if(!guest){
    const started=Date.now();
    document.addEventListener('visibilitychange',async()=>{
     if(!active()||document.hidden||Date.now()-started<3500||q('Search')?.value||q('FilterLevel')?.value||q('Group')?.hidden===false||filter!==first)return;
     const incoming=await request({op:'list'},staff);
     if(active()&&incoming.list&&!q('Search')?.value&&!q('FilterLevel')?.value&&q('Group')?.hidden!==false&&filter===first&&JSON.stringify(data)!==JSON.stringify(incoming)){
      remember(staff,incoming);page(arg,{data:incoming,detail:null});
     }
    },{signal:observer.signal});
   }
  }
  function planner(){
   if(!students.length){
    view.innerHTML='<div class="cl-box"><h2>Lehenik, gehitu ikasleak</h2><p>Ikasleak taldean daudenean esleitu ahal izango dituzu lanak.</p>'+a(data.manager?'/admin/#berria':'#ikasgela/irakaslea','Taldeak kudeatu →','cl-btn')+'</div>';return;
   }
   const groups=new Map();
   students.forEach(p=>{const key=p.group||p.cohort;if(key){if(!groups.has(key))groups.set(key,[]);groups.get(key).push(p)}});
   const options=[...students.map(p=>({name:[p.name,p.level,p.cohort].filter(Boolean).join(' · '),members:[p]})),
    ...[...groups.values()].map(g=>({name:'Taldea · '+g[0].cohort+' ('+g.length+')',members:g}))];
   const [,lv,index,personId]=arg.split('~');
   const group=lv==='taldea',direct=arg.startsWith('plan-')||group;
   const material=levels.includes(lv)&&/^\d+$/.test(index)?HBClassBank(lv)[+index]:null;
   const person=group?students[+index]:null;
   const start=group?options.findIndex((o,i)=>i>=students.length&&person?.id===personId&&o.members.includes(person)):
    direct?students.findIndex(p=>p.id===arg.slice(5)):-1;
   if((direct&&start<0)||(arg.startsWith('plan~')&&!group&&!material)){
    view.innerHTML='<div class="cl-box"><h2>'+(direct?'Ikaslea ez dago taldean':'Aukeratu berriro materiala')+'</h2>'+a('#ikasgela/irakaslea','Itzuli ikasgelara')+'</div>';return;
   }
   const key='sustrai-gela-planner-'+(arg.slice(5)||'new');
   const previous=read(key);
   const target=previous?options.findIndex(x=>JSON.stringify(x.members.map(m=>[m.id,m.group]))===JSON.stringify(previous.ids)):start;
   const resume=!!previous?.tasks?.length&&(!direct||target===start);
   const selected=resume?target:start;
   const recommended=m=>m.level||rows.filter(t=>t.student_id===m.id&&(!m.group||m.group===t.group_id))
    .sort((a,b)=>String(b.created_at).localeCompare(String(a.created_at)))[0]?.level||'';
   const suggested=i=>{const lv=options[i].members.map(recommended);return lv[0]&&lv.every(l=>l===lv[0])?lv[0]:''};
   let plan=resume&&previous?.tasks?previous:{batch:crypto.randomUUID(),level:material?lv:suggested(Math.max(0,selected)),tasks:[],plan:''};
   const task=(x,i)=>({...x,due:plus(2*(i+1))});
   function reset(level){
    const bank=level?HBClassBank(level):[];
    plan.level=level;plan.plan='Ikasketa plana';plan.tasks=level?settings.steps.map(k=>bank[HBDesk.blocks[k][2]]).map(task):[];
   }
   if(material&&!resume){plan.tasks=[task(material,0)];plan.plan=material.title}
   if(!plan.tasks.length)reset(plan.level);
   view.innerHTML='<div class="cl-heading"><div><small>IRAKASLEA · PLANGINTZA</small><h1>Plana edo ataza</h1></div></div>'+
    '<form id="clBuild"><section class="cl-box"><h2>1. Norentzat?</h2><div class="cl-fields"><label>Ikaslea edo taldea<select id="clTarget" required>'+options.map((o,i)=>opt(i,o.name,i===selected)).join('')+opt('','Aukeratu ikaslea edo taldea',selected<0)+'</select></label><label>Maila<select id="clLevel" required><option disabled value="">Aukeratu maila</option>'+levels.map(l=>opt(l,l,l===plan.level)).join('')+'</select></label></div>'+
    '<p id="clAudience"></p><div class="cl-line">'+button('preset','Mailako plana erabili','cl-alt')+button('empty','Nire ataza sortu','cl-alt')+'</div></section>'+
    '<section class="cl-box"><h2>2. Zer landuko dute?</h2><label>Planaren izena<input id="clName" maxlength="120" minlength="2" required></label>'+
    '<p>Ireki ataza bat edukia edo epea aldatzeko.</p><div id="clTasks"></div><details id="clLibrary" '+(settings.expanded?'open':'')+'><summary>＋ Gehitu beste ariketa bat</summary><div id="clKinds" class="desk-kinds"></div><div class="cl-line"><select id="clBank" aria-label="Ariketa aukeratu"></select>'+button('add','Gehitu','cl-alt')+'</div><p id="clPreview"></p></details></section>'+
    '<section class="cl-box"><h2>3. Egiaztatu eta esleitu</h2><p id="clSummary" role="status"></p>'+button('preview','Ikusi ikasle gisa','cl-alt')+'<p>Epeak Madrilgo orduan amaitzen dira, egunaren amaieran. Berandu bidalitako lanetan atzerapena adieraziko da.</p><button class="cl-btn" type="submit">Esleitu plana →</button></section></form><dialog aria-labelledby="clPreviewTitle" id="clStudentView"></dialog>';
   const members=()=>options[q('Target').value]?.members||[];
   function summary(){
    const m=members();
    q('Build').querySelector('[type=submit]').disabled=!m.length||!plan.level||!plan.tasks.length;
    if(!m.length){
     q('Audience').textContent='Esleitzeko, aukeratu ikaslea edo taldea.';
     q('Summary').textContent='Hartzailea aukeratu gabe · '+plan.tasks.length+' ataza';return;
    }
    if(!plan.level){q('Audience').textContent='Aukeratu maila ikasleari edo taldeari egokitutako plana ikusteko.';return}
    const source=m.every(p=>p.level===plan.level)?'Esleitutako maila':suggested(+q('Target').value)===plan.level?'Azken plana':'Aukeratutako maila';
    q('Audience').textContent=source+' · '+plan.level+' · '+m.map(p=>p.name).join(', ')+(m.some(p=>p.level&&p.level!==plan.level)?' · Beste maila bateko materiala esleituko duzu.':'');
    q('Summary').textContent=m.length+' ikasle · '+plan.level+' · '+plan.tasks.length+' ataza ikasle bakoitzeko · '+m.length*plan.tasks.length+' lan guztira · '+q('Target').selectedOptions[0].text+' · Epeak: '+[...new Set(plan.tasks.map(t=>t.due))].sort().join(', ');
    if(rows.some(t=>t.state!=='done'&&m.some(p=>p.id===t.student_id)&&plan.tasks.some(a=>a.title===t.title&&a.due===t.due)))q('Summary').textContent+=' · Kontuz, izen eta epe bereko ataza dago.';
   }
   const persist=()=>{plan.edited=edited;plan.ids=members().map(p=>[p.id,p.group]);save(key,plan);summary()};
   const blank=()=>({kind:'custom',brief:'',title:'',goal:''});
   const textarea=(t,f,n,label,rows=3)=>'<label>'+label+'<textarea rows="'+rows+'" required data-field="'+f+'" maxlength="'+n+'">'+esc(t[f])+'</textarea></label>';
   let edited=!!(material&&!resume)||!!previous?.edited||(!!previous?.tasks?.length&&previous.edited===undefined);
   let selectedKind='exercise';
   function library(){
    const bank=HBClassBank(plan.level),list=q('Bank');
    const all={...HBDesk.blocks,custom:['Neurea','grid']};
    q('Kinds').innerHTML=Object.entries(all).map(([id,[label,icon]])=>'<button type="button" aria-pressed="'+(selectedKind===id)+'" data-pick="'+id+'">'+I(icon,18)+label+'</button>').join('');
    list.innerHTML=selectedKind==='custom'?opt('custom','Nire ataza')+opt('gap','Nire hutsune ariketa'):bank.map((t,i)=>HBDesk.kind(t)===selectedKind?opt(i,t.title):'').join('');
    list.onchange=()=>{q('Preview').textContent=bank[+list.value]?.goal||''};
    list.onchange();list.hidden=list.options.length===1;
    if(list.hidden)q('Preview').textContent=list.options[0].text+' · '+q('Preview').textContent;
    q('Kinds').onclick=e=>{const pick=e.target.closest('button')?.dataset.pick;if(!pick)return;selectedKind=pick;library();q('Kinds').querySelector('[aria-pressed=true]').focus({preventScroll:true})};
   }
   function paint(open=-1){
    for(const box of q('Build').querySelectorAll('section:not(:first-child), #clAudience + div'))box.hidden=!plan.level;
    q('Name').required=!!plan.level;
    q('Level').value=plan.level;q('Name').value=plan.plan;
    if(!plan.level){q('Tasks').replaceChildren();summary();return}
    library();
    q('Tasks').innerHTML=plan.tasks.map((t,i)=>'<details data-index="'+i+'" '+(i===open?'open':'')+'><summary>'+I(HBDesk.blocks[HBDesk.kind(t)]?.[1]||'edit',19)+'<span>'+ (i+1)+'. '+esc(t.title||kinds[t.kind])+'</span><small>'+esc(t.due)+'</small></summary>'+
     '<div class="cl-fields"><label>Izenburua<input required minlength="2" maxlength="140" data-field="title" value="'+esc(t.title)+'"></label><label>Epea<input required type="date" min="'+now()+'" data-field="due" value="'+esc(t.due)+'"></label></div>'+
     textarea(t,'brief',6000,'Enuntziatua',5)+(t.items?t.items.map((x,j)=>'<div class="cl-hint" data-item="'+j+'"><b>'+(j+1)+'. ariketa</b>'+textarea(x,'prompt',500,'Esaldia · idatzi _____ hutsunean',2)+textarea(x,'key',180,'Erantzun onartuak · bereizi / ikurrarekin',1)+textarea(x,'why',600,'Zergatia edo adibidea',2)+'</div>').join('')+'<small>Gakoa bidali ondoren erakutsiko da.</small>':'')+
     textarea(t,'goal',600,'Ikasleak egiaztatu beharrekoa',2)+'<div class="cl-line">'+(i?button('up','↑ Aurreratu','cl-link'):'')+(plan.tasks.length>1?button('remove','Kendu','cl-link'):'')+'</div></details>').join('');
    q('Build').querySelector('[data-gela=add]').disabled=plan.tasks.length>=12;summary();
   }
   function replace(custom=false){
    if(edited&&!confirm('Prestatu duzun zirriborroa ordeztu?')){q('Level').value=plan.level;return}
    reset(q('Level').value);
    if(custom){plan.tasks=[task(blank(),0)];plan.plan='Nire ataza'}
    edited=false;paint(custom?0:-1);persist();
   }
   q('Build').oninput=e=>{
    const f=e.target.dataset.field,d=e.target.closest('details');
    if(f&&d){
     const t=plan.tasks[+d.dataset.index],item=e.target.closest('[data-item]');
     if(item)t.items[+item.dataset.item][f]=e.target.value;
     else t[f]=e.target.value;
     if(f==='due')d.querySelector('summary small').textContent=e.target.value;
     if(f==='title')d.querySelector('summary span').textContent=(+d.dataset.index+1)+'. '+e.target.value;
    }else if(e.target===q('Name'))plan.plan=e.target.value;
    else return;
    edited=true;persist();
   };
   q('Target').onchange=()=>{
    if(!edited&&members().length)reset(suggested(+q('Target').value));
    paint();persist();
   };
   q('Level').onchange=()=>{
    if(q('Level').value===plan.level)return;
    if(edited&&plan.tasks.length&&plan.tasks.every(t=>t.kind==='custom')){plan.level=q('Level').value;paint(0);persist();return}
    replace();
   };
   function preview(){
    const dialog=q('StudentView');
    dialog.innerHTML='<div class="cl-bar"><h2 id="clPreviewTitle">Ikaslearen ikuspegia</h2>'+button('close','Itxi','cl-alt')+'</div><p>Aurrebista · Erantzunak ez dira gordeko.</p>'+
      plan.tasks.map((t,i)=>{
       const recording=HBAhotsak.find(u=>u.audio.id===t.lesson)?.audio;
       return '<article class="cl-box"><small>'+esc(plan.level)+' · '+(i+1)+'. urratsa · '+esc(t.due)+'</small><h3>'+esc(t.title)+'</h3>'+
        (recording?'<audio controls preload="none" data-track="'+i+'" aria-label="Entzun pasartea"></audio>':'')+
        '<div class="cl-text">'+esc(t.brief)+'</div><div class="cl-hint">'+esc(t.goal)+'</div>'+
        (t.items||[]).map(x=>'<label>'+esc(x.prompt)+'<input autocomplete="off"></label>').join('')+
        '<label>Zure erantzuna<textarea rows="3"></textarea></label><label class="cl-check"><input type="checkbox"><span>'+esc(t.goal)+'</span></label></article>';
      }).join('');
    for(const audio of dialog.querySelectorAll('audio'))HBClips.mount(audio,HBAhotsak.find(u=>u.audio.id===plan.tasks[+audio.dataset.track].lesson).audio);
    dialog.onclose=()=>{dialog.querySelectorAll('audio').forEach(el=>el.pause());dialog.replaceChildren()};
    dialog.querySelector('button').onclick=()=>dialog.close();
    dialog.showModal();dialog.scrollTop=0;
   }
   q('Build').onclick=e=>{
    const act=e.target.closest('button')?.dataset.gela;
    if(!act)return;
    if(act==='preview')return preview();
    if(act==='preset'||act==='empty')return replace(act==='empty');
    let index=+e.target.closest('details')?.dataset.index;
    if(act==='add'){
     const choice=q('Bank').value;index=plan.tasks.length;
     const extra=choice==='gap'?{kind:'exercise',title:'Hutsunea bete',brief:'Osatu esaldia eta idatzi beste adibide bat.',goal:'Beste esaldi batean ere erabili dut.',items:[{prompt:'',key:'',why:''}]}:choice==='custom'?blank():HBClassBank(plan.level)[+choice];
     plan.tasks.push(task(extra,index));
    }else if(act==='remove'){plan.tasks.splice(index,1);index=Math.max(0,index-1)}
    else if(act==='up'){const [item]=plan.tasks.splice(index,1);plan.tasks.splice(--index,0,item)}
    else return;
    edited=true;paint(index);persist();q('Tasks').children[index].scrollIntoView({block:'nearest'});
   };
   q('Build').addEventListener('invalid',e=>{const d=e.target.closest('details');if(d)d.open=true},true);
   q('Build').onsubmit=e=>{
    e.preventDefault();
    if(!members().length)return warn('Aukeratu ikaslea edo taldea.');
    const bad=plan.tasks.findIndex(t=>!clean(t,now()));
    if(bad>=0){q('Tasks').children[bad].open=true;return warn((bad+1)+'. ataza · '+notices.invalid)}
    if(plan.plan.trim().length<2)return warn('Idatzi planaren izena.');
    if(members().length>100||members().length*plan.tasks.length>500)return warn('Gehienez 100 ikasle eta 500 lan aldi berean.');
    if(!plan.level||!plan.tasks.length)return warn('Aukeratu maila eta ataza bat.');
    if(!confirm('Esleitu «'+plan.plan+'»?\n'+q('Audience').textContent+'\n'+q('Summary').textContent))return;
    persist();
    send({op:'assign',batch:plan.batch,level:plan.level,plan:plan.plan,tasks:plan.tasks,targets:members().map(p=>({id:p.id,group:p.group}))},r=>{
     tabs.delete([cloud.user()?.id||demoStudent,userRole(true)].join('/'));clear(key);say(r.repeat?'Plana lehendik esleituta dago.':'Plana esleituta.');go('ikasgela/irakaslea');
    });
   };
   paint(plan.tasks.length===1?0:-1);
  }
  function work(t){
   const last=t.attempts.at(-1),review=staff&&t.state==='sent',writing=!staff&&waiting(t);
   if(!staff&&unread(t))save(feedbackKey(t),t.version);
   const person=staff?label(t):rows.find(x=>x.id===t.id)?.author;
   const key='sustrai-gela-'+userRole(staff)+'-'+t.id+'-'+t.attempts.length+'-'+t.state;
   const draft=read(key)||{};
   function history(attempt,i){
    const f=attempt.feedback;
    const answers=attempt.answers.map((x,j)=>'<div class="cl-hint"><b>'+esc(t.items[j].prompt)+'</b><p>'+esc(x.value)+' · '+(x.correct?'✓ Ongi':'Berrikusi → '+esc(x.key))+'</p>'+esc(x.why)+'</div>').join('');
    return '<details class="cl-attempt" '+(attempt===last?'open':'')+'><summary>'+ (i+1)+'. bertsioa · '+when(attempt.time)+(attempt.late?' · Epez kanpo':'')+'</summary>'+
     '<div class="cl-text" '+(attempt===last?'id="clOriginal"':'')+'>'+esc(attempt.body)+'</div>'+
     (f?'<div class="cl-feedback"><small>IRAKASLEAREN IRITZIA · '+when(f.time)+'</small><h3>'+ (f.verdict==='done'?'Lana osatuta':'Berrikusi eta bidali berriz')+'</h3><b>Ondo egina</b><p>'+esc(f.strength)+'</p>'+(f.quote?'<blockquote>'+esc(f.quote)+'</blockquote>':'')+'<b>Zuzenketa eta arrazoia</b><p>'+esc(f.note)+'</p><b>Hurrengo urratsa</b><p>'+esc(f.next)+'</p></div>':'')+answers+'</details>';
   }
   function teacherForm(){
    return '<form id="clFeedback" class="cl-box"><h2>Zuzendu eta itzuli</h2><p>Azaldu hurrengo bertsioan zer hobetu.</p>'+
     button('quote','Hautatutako zatia aipatu','cl-alt')+'<div id="clQuote" class="cl-text"></div>'+button('drop','Kendu aipua','cl-link')+
     '<label>Zer egin du ondo?<textarea name="strength" rows="2" required minlength="2" maxlength="900" placeholder="Aipatu adibide zehatz bat.">'+esc(draft.strength)+'</textarea></label>'+
     '<label>Zer zuzendu eta zergatik?<textarea name="note" rows="4" required minlength="3" maxlength="2600" placeholder="Azaldu irizpidea eta eman pista bat.">'+esc(draft.note)+'</textarea></label>'+
     '<label>Hurrengo urratsa<textarea name="next" rows="2" required minlength="3" maxlength="1000" placeholder="Zer egin behar du orain ikasleak?">'+esc(draft.next)+'</textarea></label>'+
     '<label>Erabakia<select name="verdict">'+(t.attempts.length<30?opt('revise','Berridazteko eskatu',draft.verdict!=='done'):'')+opt('done','Ontzat eman eta amaitu',draft.verdict==='done')+'</select></label>'+
     '<label id="clRedate">Epe berria<input type="date" name="due" min="'+now()+'" value="'+esc(draft.due>=now()?draft.due:plus(3))+'"></label><p class="cl-muted" id="clSave"></p><button class="cl-btn">Itzuli ikasleari →</button></form>';
   }
   function guidance(){
    if(staff)return '';
    const advice={
     A1:['Esan nor zaren eta zertarako idazten duzun.','Eman datu bat esaldi bakoitzean.','Egin galdera labur bat.','Kaixo, Miren! Bihar libre zaude?'],
     A2:['Azaldu aurreko plana.','Erabili «baina» aldaketa aurkezteko eta «horregatik» ondorioa emateko.','Proposatu beste aukera bat.','Euria ari du. Horregatik, barruan elkartuko gara.'],
     B1:['Azaldu gertatu zena denbora markatzaile batekin.','Lotu arazoa eta arrazoia. Gehitu adibide bat.','Egin eskaera zehatz bat.','Iaz berandu iritsi ginen, bidea itxita zegoelako.'],
     B2:['Egokitu agurra eta helburua hartzaileari.','Eman arrazoi bakoitzari adibide bat. Bereizi ondorioa eta kontrastea.','Eskatu ekintza zehatz bat eta eskertu arreta.','Ordutegia luzatu dute. Hala ere, askok ezin dute zerbitzua erabili.'],
     C1:['Kokatu eztabaida eta argitu zure jarrera.','Landu kontrako argudioa zuzen. Bereizi besteren iritzia eta zeurea.','Itzuli hasierako auzira ondorio berri batekin.','Neurriak baditu abantailak. Horrek ez du esan nahi, ordea, arazoa konpondu denik.'],
     C2:['Zehaztu aztergaiaren irismena eta hartzailearen beharrak.','Bereizi ebidentzia, interpretazioa eta muga. Erabili termino berak kontzeptu bererako.','Lotu gomendioa baldintza eta ebaluazio irizpide bati.','Datuok joera bat iradokitzen dute, baina ez dute kausa bakarra egiaztatzen.']
    }[t.level];
    const steps=t.kind==='read'?['Nori zuzentzen zaio testu berria? Zer jakin behar du?','Azpimarratu datu nagusiak eta baldintzak. Itxi iturria eta azaldu zeure hitzekin.','Egiaztatu zenbakiak eta salbuespenak jatorrizkoarekin.']:t.kind==='exercise'?['Irakurri esaldi osoa hutsunea bete aurretik.','Aldatu pertsona, denbora edo egoera. Zer aldatu behar duzu aditzean?','Idatzi beste adibide bat eta azaldu zure aukera.']:advice.slice(0,3);
    return '<details class="cl-instruction"><summary>Nola egin? · 3 urrats</summary><ol>'+steps.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ol>'+(t.kind==='write'?'<b>Adibidea</b><blockquote>'+esc(advice[3])+'</blockquote>':'')+'</details>';
   }
   function studentForm(){
    const items=t.items.map((x,i)=>'<label>'+esc(x.prompt)+'<input name="gap'+i+'" value="'+esc(draft['gap'+i]??last?.answers[i]?.value)+'" required maxlength="180" autocomplete="off"></label>').join('');
    return '<form id="clResponse" class="cl-box"><h2>'+(last?'Zure bertsio berria':'Zure erantzuna')+'</h2>'+
     (last?.feedback?.next?'<div class="cl-hint"><b>Hurrengo urratsa</b><p>'+esc(last.feedback.next)+'</p></div>':'')+items+
     '<label>'+(items?'Orain, erabili ikasitakoa zeure hitzekin':'Idatzi hemen')+'<textarea id="clText" rows="'+(t.kind==='write'?13:6)+'" name="body" required lang="eu" maxlength="16000">'+esc(draft.body??last?.body)+'</textarea></label>'+
     '<div class="cl-bar"><small id="clWords"></small><small id="clSave"></small></div>'+
     (t.kind==='write'?'<details><summary>Tailerreko testua ekarri</summary><p>Aukeratutako zirriborroaren kopia bakarrik ekarriko da. Jatorrizkoa tailerrean geratuko da.</p><select aria-label="Zirriborroa" id="clImport"></select>'+button('import','Kopiatu','cl-alt')+'</details>':'')+
     '<label class="cl-check"><input type="checkbox" required><span>'+esc(t.goal)+'</span></label>'+
     '<p class="cl-muted">Bidaltzean irakasleak bertsio hau irakurriko du. Berriro bidaltzeko, itxaron haren erantzunari.</p><button class="cl-btn">Bidali irakasleari →</button></form>';
   }
   const late=waiting(t)&&t.due<now();
   const recording=HBAhotsak.find(u=>u.audio.id===t.lesson)?.audio;
   const nextWork=rows.filter(v=>v.id!==t.id&&(staff?v.state==='sent':waiting(v)));
   const tab=tabs.get([cloud.user()?.id||demoStudent,userRole(staff)+(fromTasks||arg==='atazak'?'-atazak':'')].join('/'));
   const next=(!staff&&nextWork[0])||nextWork.find(v=>v.batch===t.batch&&v.student_id===t.student_id)||
    nextWork.find(v=>(!tab?.level||v.level===tab.level)&&(!tab?.term||v.student_id===t.student_id));
   const jump=review||writing?'<div class="cl-line cl-jump">'+button('jump',review?'Zuzendu ↓':last?'Berridatzi ↓':'Erantzun ↓','cl-alt')+'</div>':
    next?'<div class="cl-step">'+a(linkTo(next),(staff?'Hurrengoa zuzendu':'Hurrengo ataza')+' · '+esc(next.title)+' →','cl-alt')+'</div>':'';
   view.innerHTML='<div class="cl-heading"><div><small>'+esc([person,t.level,t.plan].filter(Boolean).join(' · '))+'</small><h1>'+esc(t.title)+'</h1></div>'+status(t,staff)+'</div>'+
    ((!guest&&!writing&&!review&&t.state!=='done')?'<div class="cl-line cl-step">'+button('check','Eguneratu ↻','cl-link')+'</div>':'')+
    jump+'<div class="cl-columns"><aside class="cl-box"><small>'+esc(HBDesk.blocks[HBDesk.kind(t)]?.[0]||'Ataza')+' · '+t.step+'. URRATSA</small><h2>Egitekoa</h2>'+
    (recording?'<audio id="clTrack" controls aria-label="Entzun pasartea" preload="metadata"></audio><small>'+esc(recording.by)+' · '+a('#proba/'+recording.id,'Entzun eta landu ↗','cl-practice')+'</small>':'')+'<div class="cl-text">'+esc(t.brief)+'</div>'+
    '<div class="cl-hint"><b>Ikasteko helburua</b><p>'+esc(t.goal)+'</p></div><p><strong>Epea · </strong>'+date(t)+' · 23:59</p>'+
    (late?'<p class="cl-alert">Epea pasatu da. Oraindik bidal daiteke.</p>':'')+
    (staff&&waiting(t)?'<details><summary>Luzatu epea</summary><form id="clExtend"><label>Data berria<input required type="date" min="'+(late?now():new Date(Date.parse(t.due)+86400000).toISOString().slice(0,10))+'" name="due"></label><button class="cl-alt">Epea gorde</button></form></details>':'')+
    guidance()+(recording?'':t.lesson?a('#esaldia/'+t.lesson,'Landu adibide batekin →'):'')+
    (t.kind==='write'?'<p><a class="cl-link" href="/idazlanak/tailerra/?tutorea='+t.level+'" target="_blank" rel="noopener">Idazketa tailerra ↗</a></p>':'')+
    (staff&&!last?t.items.map(x=>'<p>'+esc(x.prompt)+' · '+esc(x.key)+'</p>').join(''):'')+'</aside>'+
    '<div>'+ (last?'<section class="cl-box cl-return"><h2>Entregak eta iritzia</h2>'+t.attempts.map(history).reverse().join('')+'</section>':'')+
    (review?teacherForm():writing?studentForm():'<section class="cl-box"><h3>'+(staff&&waiting(t)?'Ikaslearen zain':t.state==='sent'?'Zure lana bidali da':'Lana amaituta')+'</h3><p>'+(staff&&waiting(t)?'Entregatutako bertsioak bakarrik ikus ditzakezu.':t.state==='sent'?'Irakasleak lana zuzendu ondoren, hemen agertuko da haren iritzia.':'Jarraitu ikasketa planarekin.')+'</p>'+a(dest(staff),'Itzuli ikasgelara →')+'</section>')+'</div></div>';
   if(recording){
    const player=q('Track'),practice=room.querySelector('.cl-practice');
    practice.target='_blank';practice.rel='noopener';practice.onclick=()=>player.pause();
    HBClips.mount(player,recording);
    player.ontimeupdate=()=>{if(!player.paused&&player.currentTime>=recording.end){player.pause();player.currentTime=recording.start}};
   }
   if(last&&(review||writing||!staff)){
    const col=view.querySelector('.cl-columns');
    col.classList.add('cl-return-first');
   }
   const check=room.querySelector('[data-gela=check]');
   if(check){
    check.onclick=()=>page(arg);
    const started=Date.now();
    document.addEventListener('visibilitychange',async()=>{
     if(!active()||document.hidden||Date.now()-started<3500||busy||q('Extend')?.elements.due.value)return;
     const incoming=await request({op:'open',id:t.id},staff);
     if(!active()||busy||q('Extend')?.elements.due.value)return;
     if(incoming.row&&incoming.row.version!==t.version)page(arg,{data,detail:incoming});
     else if(incoming.error==='denied')page(arg);
    },{signal:observer.signal});
   }
   if(staff&&t.state==='done'){
    const box=document.createElement('section');box.className='cl-box';
    box.innerHTML='<h3>Finkatu ikasitakoa</h3><p>Prestatu beste ataza bat azken gomendioa abiapuntu hartuta. Esleitu aurretik aldatu ahal izango duzu.</p>'+button('reinforce','Errefortzua prestatu →','cl-alt');
    view.querySelector('.cl-columns>div').append(box);
    box.querySelector('button').onclick=()=>{
     const k='sustrai-gela-planner-'+t.student_id;
     if(read(k)&&!confirm('Ikasle honentzako planaren zirriborroa ordeztu?'))return;
     const stored=save(k,{batch:crypto.randomUUID(),ids:[[t.student_id,t.group_id||null]],level:t.level,plan:'Errefortzua',tasks:[
      {kind:'custom',title:('Berriz saiatu · '+t.title).slice(0,140),brief:'Landu gomendio hau beste egoera batean.\n\n'+last.feedback.next,goal:'Aurreko iritzia kontuan hartu dut eta hobekuntza azaldu dut.',due:plus(3),lesson:t.lesson}
     ]});
     if(stored)go('ikasgela/plan-'+t.student_id);else warn('Ezin izan da zirriborroa gorde.');
    };
   }
   const update=(b,after)=>send({...b,id:t.id,version:t.version},r=>{
    if(after)after();
    if(!r.row)return page(arg);
    const current=data.list.find(v=>v.id===r.row.id);
    if(current)for(const k of ['version','due','state','submitted_at'])current[k]=r.row[k];
    page(arg,{data,detail:r});
   });
   if(q('Extend'))q('Extend').onsubmit=e=>{e.preventDefault();update({op:'extend',due:e.target.elements.due.value},()=>say('Epea luzatuta.'))};
   const form=q('Response')||q('Feedback');if(!form)return;
   if(review&&t.attempts.length>1){
    const previous=t.attempts.at(-2).feedback;
    if(previous){
     const reminder=document.createElement('div');reminder.className='cl-hint';
     reminder.innerHTML='<b>Aurrekoan eskatutakoa</b><p>'+esc(previous.next)+'</p>';
     form.querySelector('h2').after(reminder);
    }
   }
   const goForm=room.querySelector('[data-gela=jump]');
   if(goForm)goForm.onclick=()=>{form.scrollIntoView({block:'start'});form.querySelector('input:not([type=checkbox]),textarea')?.focus({preventScroll:true})};
   if(!guest&&!cloud.canSaveStories())q('Save').textContent='Gordetze automatikoa ez dago erabilgarri.';
   let quote=draft.quote||'';
   if(cloud.canSaveStories()&&Object.keys(draft).length)q('Save').textContent='Zirriborroa berreskuratuta';
   const capture=()=>Object.fromEntries(new FormData(form));
   function persist(){
    const ok=save(key,{...capture(),quote});
    if(ok&&writing&&t.state==='revise')save('sustrai-gela-ikaslea-'+t.id+'-editing',true);
    q('Save').textContent=ok?(guest?'Proba · Saio honetan':'Zirriborro pribatua'):'Ezin izan da gorde. Kopiatu testua irten aurretik.';
   }
   if(review){
    const paint=()=>{
     q('Quote').textContent=quote;room.querySelector('[data-gela=drop]').hidden=!quote;
     const revise=form.elements.verdict.value==='revise';
     q('Redate').hidden=!revise;form.elements.due.required=revise;form.elements.due.disabled=!revise;
    };
    let fragment='';
    const select=()=>{
     const s=window.getSelection();
     if(s.rangeCount&&q('Original').contains(s.anchorNode)&&q('Original').contains(s.focusNode))fragment=s.toString().trim();
    };
    q('Original').onpointerup=select;q('Original').onkeyup=select;
    room.querySelector('[data-gela=quote]').onclick=()=>{
     select();
     if(!fragment||fragment.length>400||!last.body.includes(fragment))return warn('Hautatu gehienez 400 karaktere azken bertsioan.');
     quote=fragment;paint();persist();
    };
    room.querySelector('[data-gela=drop]').onclick=()=>{quote='';paint();persist()};
    paint();form.oninput=()=>{paint();persist()};
    form.onsubmit=e=>{
     e.preventDefault();const d=capture();
     if(!confirm((d.verdict==='revise'?'Itzuli lana berridazteko?':'Amaitu zuzenketa?')+' · '+person))return;
     update({...d,quote,op:'review'},()=>{clear(key);say('Iritzia bidalita.')});
    };
   }else{
    const words=()=>{q('Words').textContent=(q('Text').value.trim().match(/\S+/g)||[]).length+' hitz'};
    words();form.oninput=e=>{
     if(e.target.type!=='checkbox')form.querySelector('[type=checkbox]').checked=false;
     words();persist();
    };
    if(q('Import')){
     const drafts=(cloud.studyKeys?.()||[]).filter(k=>k.startsWith('sustrai-tailerra-doc-')).map(read).filter(x=>x?.body&&!x.sent);
     q('Import').innerHTML=drafts.length?drafts.map((d,i)=>opt(i,d.title||d.body.slice(0,32))).join(''):opt('','Ez dago zirriborrorik');
     const take=room.querySelector('[data-gela=import]');take.disabled=!drafts.length;
     take.onclick=()=>{const text=drafts[+q('Import').value].body;if(text.length>16000)return warn('Testua luzeegia da. Gehienez 16.000 karaktere.');
      if(!q('Text').value||confirm('Hemen duzun testua ordeztu?')){q('Text').value=text;form.querySelector('[type=checkbox]').checked=false;words();persist()}};
    }
    form.onsubmit=e=>{
     e.preventDefault();const d=capture();
     if(!confirm('Bidali bertsio hau irakasleari?'))return;
     update({op:'submit',body:d.body,answers:t.items.map((_,i)=>d['gap'+i])},()=>{clear(key);if(t.state==='revise'||guest)clear('sustrai-gela-ikaslea-'+t.id+'-editing');say('Lana bidalita.')});
    };
   }
  }
  if(builder)planner();else if(detail)work(detail.row);else dashboard();
 }
 return {refresh,page};
}
