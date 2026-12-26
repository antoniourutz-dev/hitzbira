'use strict';
function HBStudio({esc,btn,field,db,get}){
 const levels=['A1','A2','B1','B2','C1','C2'];
 const lessons=HBWritingLessons, byId=id=>lessons.find(x=>x.id===id);
 const criteria=[
  ['Ataza eta koherentzia','Eman al ditut eskatutako datu guztiak? Argi dago helburua?','Zehaztu lehen lerroan zergatik idatzi duzun.','Ideia nagusiari eutsi eta adibide bat gehitu.','Helburua argi dago eta datuak ondo aukeratuta daude.','Puntu guztiak garatu dituzu, ñabardurak ere zainduta.'],
  ['Erregistroa','Hartzaileari egokitu dizkiot tonua eta agurra?','Erabaki nori ari zatzaizkion.','Bateratu tratamendua hasieratik amaierara.','Tonua egokia da testu osoan.','Tonua eta adeitasun maila zehaztasunez egokitu dituzu.'],
  ['Kohesioa','Paragrafo bakoitzak ba al du bere egitekoa?','Bereizi ideiak paragrafoetan.','Argitu bi paragraforen arteko lotura.','Ideiak erraz jarraitzen dira.','Lokailuek eta erreferentziek testua arintzen dute.'],
  ['Hiztegia eta zehaztasuna','Hitz orokorren bat zehaztu al dezaket?','Ordezkatu hitz lauso bat adibidearekin.','Saihestu alferrikako errepikapen bat.','Hitzen aukeraketa egokia da.','Esapide naturalak eta esanahi zehatzak uztartu dituzu.'],
  ['Zuzentasuna','Berrikusi ditut kasuak, aditzak eta puntuazioa?','Bilatu esaldi bakoitzaren aditza eta subjektua.','Berrikusi behin eta berriz agertzen den akatsa.','Akats bakanek ez dute ulermena oztopatzen.','Egitura konplexuetan ere ondo eutsi diozu zuzentasunari.']
 ];
 const labels=['Landu','Bidean','Lortuta','Bikain'];
 const options=(xs,current)=>xs.map(([v,t])=>'<option value="'+esc(v)+'" '+(current===v?'selected':'')+'>'+esc(t)+'</option>').join('');
 const standards=()=>'<details class="hb-fold"><summary>Zer baloratuko dugu?</summary>'+criteria.map(c=>'<p><b>'+c[0]+'</b> · '+c[1]+'</p>').join('')+'</details>';
 function rubric(d,editing=false){
   if(!editing&&!d.rubric?.length)return '';
   return '<div class="tw-rubric"><h3>Ebaluazio hezigarria</h3><small>5 irizpide · 4 maila · Ez da kalifikazio ofiziala</small>'+criteria.map((c,i)=>{
    const score=d.rubric?.[i];
    return editing?'<label>'+c[0]+'<select data-score="'+i+'">'+options([['','Aukeratu'],...labels.map((v,k)=>[k+1,(k+1)+' · '+v])],score)+'</select></label><small id="twDesc'+i+'">'+(c[score+1]||c[1])+'</small>':
      '<p><b>'+c[0]+' · '+esc(labels[score-1])+'</b><br>'+esc(c[score+1])+'</p>';
   }).join('')+'</div>';
 }
 function card(t){
  return '<article class="tw-brief"><small>'+esc([t.level,t.genre,t.pair?'C1 · '+t.pair+'. sorta':null].filter(Boolean).join(' · '))+'</small><h3>'+esc(t.title)+'</h3><p>'+esc(t.prompt)+'</p><div class="hb-row hb-apart"><b>'+t.min+' hitz</b>'+btn('task:'+t.id,'Prestatu →','hb-go')+'</div></article>';
 }
 function catalogue(lv){
   return '<div class="hb-row hb-apart"><h2>Idazteko gaiak</h2><label>Maila<select id="tw-level">'+options([['','Maila guztiak'],...levels.map(l=>[l,l])],lv)+'</select></label></div>'+
   '<p>Aukeratu testu bat eta egin lehen zirriborroa. C1eko sorta bakoitzean, landu gutuna eta artikulua 90 minutuan guztira. Praktika gidatua da.</p>'+
   '<div id="twLocal" class="tw-shelf">'+localCards(lv)+'</div><h2>Mezu laburrak eta azterketak</h2><p>Landu eguneroko egoera bat edo hautatu deialdi bat. <a href="/idazlanak/">Egin simulazioa erlojuarekin →</a></p><div id="twRemote" role="status">Atazak bilatzen…</div>';
 }
 const localCards=level=>lessons.filter(l=>!level||l.level===level).sort((a,b)=>levels.indexOf(a.level)-levels.indexOf(b.level)).map(card).join('');
 const scenes=typeof HBEsaldiak==='undefined'?[]:HBEsaldiak;
 const sceneById=id=>scenes.find(r=>'bizia-'+r.lesson===id);
 function sceneDraft(id){
   const r=sceneById(id);
   return r?{source:id,title:r.title,prompt:r.context+'\n\n'+r.task}:null;
 }
 let prompts=[];
 async function remote(node){
   prompts=[];
   node.innerHTML='<label>Bilatu gaia, herria edo deialdia<input id="tw-search" type="search" placeholder="Bilbo, HABE, IVAP…"></label><div id="twResults"></div>';
   const input=node.querySelector('input'),filter=document.getElementById('tw-level');
   let status='Azterketetako atazak bilatzen…';
   const render=()=>{
    const q=input.value.toLowerCase().trim(),lv=filter.value;
    const own=scenes.filter(r=>(!lv||r.level===lv)&&[r.title,r.level,r.where,r.task,r.why].join(' ').toLowerCase().includes(q));
    const found=prompts.filter(t=>(!lv||lv===t.level)&&[t.title_eu,t.org,t.level,t.exam_reference].join(' ').toLowerCase().includes(q));
    const local=own.map(r=>'<div class="tw-item"><div><small>'+esc(r.level+' · '+r.where)+'</small><b>'+esc(r.title)+'</b></div><div class="hb-row">'+btn('bizia:bizia-'+r.lesson,'Idatzi')+'<a href="/#esaldia/'+r.lesson+'">Egoera landu →</a></div></div>').join('');
    const exams=found.map(t=>'<div class="tw-item"><div><small>'+esc([t.org,t.level,t.exam_reference].join(' · '))+'</small><b>'+esc(t.title_eu)+'</b></div><div class="hb-row">'+btn('official:'+t.id,'Landu')+'<a href="/idazlanak/?ataza='+encodeURIComponent(t.slug)+'">Jatorria ↗</a></div></div>').join('');
    node.querySelector('#twResults').innerHTML='<h3>Esaldi bizia · '+own.length+'</h3><small>HitzBiraren praktika · Mezu laburrak</small>'+local+
      '<h3>Azterketetako atazak · '+found.length+'</h3><small>'+esc(status)+'</small>'+exams;
   };
   input.oninput=render;filter.addEventListener('change',render);render();
   try{
    const [rows,orgs]=await Promise.all([get(db.from('sr_writing_prompts').select('id,slug,title_eu,level,organism_id,exam_reference,min_words,context_eu,instruction_eu,audience_eu,official_material').eq('publication_status','published').order('title_eu')),
     get(db.from('sr_organisms').select('id,code'))]);
    if(!node.isConnected)return;
    prompts=rows.map(t=>({...t,org:orgs.find(o=>o.id===t.organism_id)?.code||''}));
    status='Eskura dituzun deialdiak · Mailaren arabera';
   }catch{status='Ezin izan dira azterketak ekarri. HitzBiraren egoerak erabil ditzakezu.'}
   if(node.isConnected)render();
 }
 async function official(id){
   const t=prompts.find(x=>x.id===id);
   if(!t)return null;
   const prompt=[t.audience_eu,t.context_eu,t.instruction_eu,...(t.official_material||[]).map(o=>o.text)].filter(Boolean).join('\n\n');
   if(prompt.length>6000||t.title_eu.length>150){location.assign('/idazlanak/?ataza='+encodeURIComponent(t.slug));return null;}
   return {title:t.title_eu,prompt,min:t.min_words,source:t.id};
 }
 async function aids(id,node){
   const scene=sceneById(id);
   if(scene){
    node.innerHTML='<details class="hb-fold"><summary>Esaldi bizia · '+esc(scene.where)+'</summary><p>'+esc(scene.why)+'</p><p>'+esc(scene.lines[0])+'<br>'+esc(scene.lines[1])+'</p><a href="/#fitxa/'+(scene.unit||scene.lesson)+'" target="_blank" rel="noopener">Ikusi ikasgaia ↗</a></details>';
    return;
   }
   try{
    const rows=await get(db.from('sr_writing_supports').select('support_kind,version,items,source_note').eq('prompt_id',id).eq('publication_status','published').eq('is_official',false).order('version',{ascending:false}));
    if(!node.isConnected)return;
    node.innerHTML=[['planning','Plangintza'],['lexicon','Hiztegia'],['structures','Egiturak']].map(([key,title])=>{
      const r=rows.find(x=>x.support_kind===key);
      if(!r?.items?.length)return '';
      return '<details class="hb-fold"><summary>'+title+'</summary>'+r.items.map(o=>'<p><b>'+esc(o.expression||o.function_eu||o.instruction)+'</b> '+esc(o.example)+'<br>'+esc(o.nuance_eu||o.usage_note_eu)+'</p>').join('')+'<small>Ikasteko laguntza · Ez da ofiziala</small></details>';
    }).join('');
   }catch{node.textContent='Ezin dira laguntzak kargatu.';}
 }
 function tools(d){
   const t=byId(d.task);
   return (d.focus?'<p class="hb-oat"><b>Irakaslearen helburua</b><br>'+esc(d.focus)+'</p>':'')+(t?
    '<section class="tw-guide"><small>'+t.level+' · '+esc(t.genre)+'</small><h3>Paragrafoz paragrafo</h3><ol>'+t.plan.map(p=>'<li>'+esc(p)+'</li>').join('')+'</ol><div class="tw-words">'+t.words.map(w=>'<span>'+esc(w)+'</span>').join('')+'</div></section>':'')+
    (d.source?'<div id="twAids"></div>':'')+standards();
 }
 function after(d){
   const scene=sceneById(d.source);
   if(scene)return '<details open class="hb-fold"><summary>Alderatu eredu batekin</summary><blockquote>'+esc(scene.model)+'</blockquote><p>'+esc(scene.why)+'</p><a href="/#esaldia/'+scene.lesson+'">Itzuli egoerara →</a></details>';
   const t=byId(d.task);
   if(!t)return '';
   const pair=t.pair&&lessons.find(l=>l.pair===t.pair&&l!==t);
   return '<details open class="hb-fold"><summary>Alderatu eredu batekin</summary><blockquote>'+esc(t.model)+'</blockquote><p>'+esc(t.why)+'</p><p><b>Beste egoera batean</b><br>'+esc(t.transfer)+'</p>'+btn('transfer:'+t.id,'Probatu beste egoera')+(pair?btn('task:'+pair.id,'Sortako beste ataza →'):'')+'</details>';
 }
 function briefs(rows,groups){
   return rows.map(a=>{
    const t=byId(a.task),g=groups.find(g=>g.id===a.group_id);
    return !t||!g?'':'<div class="hb-oat"><small>'+esc(g.name)+(a.due?' · Epea '+esc(a.due):'')+'</small><h3>'+esc(t.title)+'</h3><p>'+esc(a.focus)+'</p>'+btn('assignment:'+g.id,'Ireki taldeko lana','hb-go')+'</div>';
   }).join('');
 }
 function assign(groups,rows){
   return groups.map(g=>{
    const task=rows.find(a=>a.group_id===g.id);
    return '<details class="hb-fold"><summary>'+esc(g.name)+' · '+esc(byId(task?.task)?.title||'Ataza eman')+'</summary><p>Taldeak uneko ataza ikusiko du. Beste bat hautatuz gero, aurrekoa ordeztuko da. Bidalitako lanak gordeko dira.</p><label>Idazlana<select id="tw-task'+g.id+'">'+options(lessons.map(l=>[l.id,l.level+' · '+l.title]),task?.task)+'</select></label>'+field('focus'+g.id,'Zeri erreparatu?',task?.focus,320,2)+field('due'+g.id,'Epea (aukerakoa)',task?.due,10,0,'type="date"')+btn('assign:'+g.id,'Argitaratu taldean','hb-go')+(task?btn('unassign:'+g.id,'Kendu ataza'):'')+'</details>';
   }).join('');
 }
 return {byId,catalogue,localCards,remote,sceneDraft,official,aids,tools,after,criteria,rubric,briefs,assign,levels};
}
