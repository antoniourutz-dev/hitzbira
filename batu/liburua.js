'use strict';
function HBLiburua({env,subjects,notes,books,all,byId,done,row,own}){
 const {D,B,db,show,back,esc,link,btn,quiz}=env;
 const parts=[
  [],['Letra eta hotsa','Azentua','Ortografia eta puntuazioa'],
  ['Perpauseko osagaiak','Izenak','Izenordainak','Determinatzaileak','Izenondoak eta izenlagunak','Adberbioak','Maila eta konparazioa'],
  ['Mugatasuna','Kasuak banan-banan','Kasuak batera'],
  ['Aspektua eta denbora','Laguntzaileak','Trinkoak','Aginduak','Baldintza','Lokuzioak','Aditza eta osagarria','Forma jokatugabeak','Arazleak','Partikulak','Hitanoa'],
  ['Esaldi motak','Hitzen ordena'],
  ['Perpaus elkartua','Juntadura','Menderakuntza'],
  ['Lotura eta kohesioa','Lokailuak','Diskurtsoaren antolaketa'],
  ['Denbora','Orduak','Datak','Eguraldia','Sentipenak','Gaitasuna','Kortesia','Kopuruak']
 ];
 const lessonSets=HBKoadernoSortak.map(([id,title,model,rule,qs],n)=>{
  const lesson=books.find(t=>t.id===id);
  return {id,title,model,rule,n,qs,lesson,lv:lesson.level,subject:lesson.subject};
 });
 const order=(a,b)=>(a.unit||'99').localeCompare(b.unit||'99','eu',{numeric:true})||a.kind-b.kind||a.title.localeCompare(b.title,'eu');
 const group=(lv,selected)=>lessonSets.filter(t=>(!lv||t.lv===lv)&&(!selected||t.subject===selected));
 function make(t,recall){
  return t.qs.map(([sentence,x,y,why],i)=>{
   const [target,answer]=sentence.match(/\[([^\]]+)\]/);
   const id='atal.'+t.id+'.'+(recall?'fill':'pick')+'.'+i,prompt=sentence.replace(target,'_____');
   const meta={type:'grammar',lesson:t.id,name:t.title,help:t.rule,context:recall?'Berreraiki aurreko eredua. Aukeren ordez, idatzi dagokion forma.':'Aukeratu adibideari dagokion forma.'};
   const feedback=sentence.replace(target,answer)+'\n'+why;
   if(!recall)return B.choice(id,prompt,answer,[x,y],feedback,meta);
   return {...meta,id,prompt,answer,why:feedback,help:t.rule+'\nEreduko lehen letra · '+answer[0]+' · '+answer.split(' ').length+' hitz'};
  });
 }
 const count=(t,mode)=>t.qs.filter((_,i)=>db.gram.drills?.['atal.'+t.id+'.'+mode+'.'+i]).length;
 const pageLink=t=>'#sorta/'+t.lv+'-'+t.n;
 const countLabel=t=>count(t,'pick')+count(t,'fill')+' / '+(2*t.qs.length);
 const index=lv=>'<nav class="lib-index" aria-label="Gramatikaren kapituluak"><div><strong>Liburuko aurkibidea</strong>'+link('#sorta/'+lv,'Ariketa-koadernoa · '+lv,'back')+'</div><div class="lib-toc">'+subjects.slice(1).map((title,i)=>link('#liburua/'+(i+1),'<b>0'+(i+1)+'</b><span>'+esc(title)+'</span>','lib-line')).join('')+'</div></nav>';
 function chapter(arg){
  const [ch,filter]=String(arg||'1').split('-'),n=/^[1-8]$/.test(ch)?Number(ch):1,lv=D.levels.includes(filter)?filter:'';
  const pool=all().filter(t=>t.subject===n);
  const items=pool.filter(t=>!lv||t.level===lv).sort(order);
  const folders=new Map();
  for(const item of items){
   const code=item.unit?.split('.').slice(0,2).join('.')||'';
   const list=folders.get(code)||[];list.push(item);folders.set(code,list);
  }
  const drills=group(lv,n),active=lv||db.lv;
  const sectionName=code=>code?'§ '+code+' · '+(parts[n][Number(code.split('.')[1])-1]||subjects[n]):'Sakondu · erreferentziak';
  const route=i=>'#liburua/'+i+(lv?'-'+lv:'');
  show('<section class="g-wrap lib-layout"><div class="lib-side">'+back('lib','Gramatika')+index(active)+'</div><div class="lib-main"><div class="eyebrow">GRAMATIKA　/　0'+n+'</div><h1>'+esc(subjects[n])+'</h1><p>'+esc(notes[n])+'</p>'+
   '<nav class="rail" aria-label="Mailak">'+['',...D.levels].filter(l=>!l||pool.some(t=>t.level===l)).map(l=>link('#liburua/'+n+(l?'-'+l:''),l||'Denak',lv===l?'primary tiny':'soft tiny')).join('')+'</nav>'+
   (drills.length?'<div class="lib-band"><strong>Ariketak</strong><div class="rail">'+drills.map(t=>link(pageLink(t),esc(t.lv+' · '+t.title),'soft tiny')).join('')+'</div></div>':'')+
   [...folders].map(([code,rows],i)=>'<details class="lib-chapter" '+(!i&&rows.length<=28?'open':'')+'><summary>'+esc(sectionName(code))+' <small>'+rows.length+' fitxa</small></summary>'+
    rows.map(t=>row(t,t.unit||t.level)).join('')+'</details>').join('')+
   (!items.length?'<p>Maila honetako fitxarik ez dago. '+link('#liburua/'+n,'Ikusi maila guztiak','back')+'</p>':'')+
   '<div class="rail">'+(n>1?link(route(n-1),'← '+subjects[n-1],'soft'):'')+(n<8?link(route(n+1),subjects[n+1]+' →','primary'):'')+'</div></div></section>');
 }
 const shelves=lv=>'<nav class="lib-toc" aria-label="Ariketa-koadernoak">'+D.levels.map(l=>link('#sorta/'+l,'<b>'+l+'</b><span>'+esc(group(l)[0].title)+'<small>'+group(l).reduce((sum,t)=>sum+count(t,'pick')+count(t,'fill'),0)+' / 24</small></span>','lib-line'+(l===lv?' current':''))).join('')+'</nav>';
 function portal(lv){
  return '<section class="lib-index"><div><strong>Ariketa-koadernoak · A1 – C2</strong>'+link('#orriak/'+lv,'Ariketa-orriak','primary tiny')+link('#sorta/'+lv,'Ireki '+lv,'back')+'</div>'+shelves(lv)+'</section>';
 }
 function workbook(arg){
  const [level,idx]=String(arg||'').split('-'),lv=D.levels.includes(level)?level:db.lv;
  const set=group(lv);
  const t=set.find(x=>String(x.n)===idx)||set.find(x=>count(x,'fill')<4||count(x,'pick')<4)||set[0];
  const next= set[set.indexOf(t)+1];
  const outstanding=set.flatMap(a=>[...make(a,false),...make(a,true)]).filter(q=>db.reviews[q.id]?.stage===0);
  show('<section class="g-wrap lib-layout"><div class="lib-side">'+back('koadernoak','Koaderno guztiak')+'<div class="lib-index"><strong>Maila aukeratu</strong>'+shelves(lv)+'</div></div>'+
   '<div class="lib-main"><div class="eyebrow">ARIKETA-KOADERNOA　/　'+lv+'</div><h1>'+esc(t.title)+'</h1><nav class="lib-tabs" aria-label="Unitateak">'+set.map((a,i)=>link(pageLink(a),'<small>0'+(i+1)+' · '+countLabel(a)+'</small><strong>'+esc(a.title)+'</strong>','lib-tab'+(a===t?' current':''))).join('')+'</nav>'+
   '<div class="lib-band"><strong>12 ariketa · 3 gai</strong><div class="rail">'+link('#orria/'+lv,'Orri osoa egin','primary')+link('#orria/'+lv+'-idatzi','Aukerarik gabe','soft')+link('#orriak/'+lv,'Orri guztiak','back')+'</div></div>'+
   '<article class="paper"><div class="eyebrow">01　/　BEHATU</div><blockquote>'+esc(t.model)+'</blockquote><p>'+esc(t.rule)+'</p><div class="rail">'+link('#fitxa/'+t.id,'Azalpena · § '+t.lesson.unit,'back')+link('#liburua/'+t.subject,subjects[t.subject],'back')+'</div></article>'+
   '<div class="lib-practice">'+[['pick','02 · Aukeratu','Ikusi formak eta arrazoitu aukera.'],['fill','03 · Osatu','Berridatzi eredua, aukerarik gabe.']].map(([mode,name,help])=>'<article><h3>'+name+'</h3><p>'+help+'</p><progress value="'+count(t,mode)+'" max="4"></progress>'+btn('sortaRun','Hasi · '+count(t,mode)+' / 4','primary',t.n+':'+mode)+'</article>').join('')+'</div>'+
   (outstanding.length?'<div class="lib-band">'+btn('sortaFix','Berrikusi hutsak · '+outstanding.length,'soft',lv)+'</div>':'')+
   '<h2>04 · Erabili zeure hitzekin</h2><p>'+esc(t.lesson.task)+'</p><div class="rail">'+btn('gOwn','Nire esaldia','soft',t.id)+link('#unitatea/'+t.id,'Lan-koadernoko unitatea','soft')+link('#berbetan','Ahoz landu','soft')+'</div>'+
   '<div class="lib-band"><b>'+lv+' · Ulertu eta azaldu</b><div class="rail">'+link('#proba/irr'+(2*D.levels.indexOf(lv)),'Entzumena','soft')+link('#irakurri/'+lv,'Irakurmena','soft')+link('#bitartekotza/'+lv,'Bitartekotza','soft')+'</div></div>'+
   (next?link(pageLink(next),'Hurrengoa · '+esc(next.title)+' →','primary'):link('#lanak/'+lv,'Jarraitu · '+lv+' lan-koadernoa','primary'))+'</div></section>');
 }
 const actions={
  sortaRun:v=>{const [n,mode]=v.split(':'),t=lessonSets[n];if(t)quiz(make(t,mode==='fill'),t.lv+' · '+t.title,{task:'grammar',return:pageLink(t).slice(1),continue:()=>own(t.id)})},
  sortaFix:lv=>{
   const due=group(lv).flatMap(a=>[...make(a,false),...make(a,true)]).filter(q=>db.reviews[q.id]?.stage===0);
   if(due.length)quiz(due,lv+' · Zure hutsak',{task:'grammar',return:'sorta/'+lv});
  }
 };
 return {index,portal,chapter,workbook,actions,lessonSets,make};
}
