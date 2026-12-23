'use strict';
// HitzBira's level path and the subject index share lesson IDs. Page numbers
// are reference points in Zubiri & Zubiri, Euskal Gramatika Osoa (2012).
function HBIndex(env,g){
 const {db,show,link,back,btn,esc,go,I,save,D,root}=env;
 const groups=[
  ['Hotsak eta idazkera','Idazkera eta ahoskera','Azentua','Ortografia eta puntuazioa'],
  ['Perpausaren osagaiak','Sintagmak','Izena','Izenordaina','Determinatzaileak','Adjektiboa','Adberbioa','Maila eta konparazioa'],
  ['Deklinabidea','Mugatasuna eta erabilera','Kasuak banan-banan','Kasuak alderatu'],
  ['Aditza','Aspektua eta denbora','Laguntzaileak','Aditz trinkoak','Agintera','Baldintza','Lokuzioak','Aditzaren erregimena','Forma jokatugabeak','Arazleak','Partikulak','Hitanoa'],
  ['Perpausa','Esaldi motak','Hitzen ordena'],
  ['Perpaus elkartua','Lotura motak','Juntadura','Menderakuntza'],
  ['Testua','Kohesioa','Lokailuak','Testu-antolatzaileak'],
  ['Nozioak eta esapideak','Denbora','Ordua','Data','Eguraldia','Sentipenak','Gaitasuna','Kortesia','Kopuruak']
 ];
 const titles=new Map(groups.flatMap(([h,...list],i)=>list.map((title,j)=>[(i+1)+'.'+(j+1),title])));
 const family=r=>r.unit.split('.').slice(0,2).join('.');
 const codeSort=(a,b)=>a.page-b.page||a.unit.localeCompare(b.unit,'eu',{numeric:true});
 const rows=[...g.lab.rows,...g.sakon.rows].sort(codeSort),all=rows.concat(g.books).sort(codeSort);
 const format=n=>String(n).padStart(2,'0'),vis=r=>'#fitxa/'+r.id;
 const anchor=r=>'§ '+r.unit+' · '+r.page+'. or.';
 const pointer=new Map(),sets=[];
 // Each sheet stays inside a single chapter and level. Distribute the remainder evenly.
 for(const lv of D.levels)for(let ch=1;ch<=groups.length;ch++){
  const group=rows.filter(r=>r.subject===ch&&r.level===lv);
  const count=Math.ceil(group.length/6);
  for(let n=0;n<count;n++){
   const items=group.slice(Math.floor(group.length*n/count),Math.floor(group.length*(n+1)/count));
   const id='ego-'+lv+'-'+ch+'-'+(n+1),title=groups[ch-1][0]+' · '+(n+1);
   const p={id,title,lv,number:n+1,ego:ch,count:items.length*2,note:items.map(r=>r.title).join(' · '),
    tags:['Euskal Gramatika Osoa',...items.flatMap(t=>[t.unit,t.page,t.sample,t.pair,t.desc])],
    next:n+1<count?'ego-'+lv+'-'+ch+'-'+(n+2):'',
    make:()=>items.flatMap(r=>{
     const [a,b]=r.kind===4?[g.lab.question(r),g.lab.transfer(r)]:g.sakon.questions(r);
     const heading=r.title+' · '+anchor(r);
     return [{...a,heading,context:'Aukeratu forma testuinguruaren arabera.'},{...b,heading,context:r.kind===4?'Erabili beste egoera batean.':'Idatzi ereduko forma. Pistan duzu luzera.'}];
    })};
   sets.push(p);for(const r of items)pointer.set(r.id,p);
  }
 }
 const progress=db.gram;
 function current(lv){
  const pos=progress.bookmark;
  return pos&&pos.lv===lv&&all.find(r=>r.id===pos.id)||g.queue(lv);
 }
 function remember(r){
  if(![0,4,5].includes(r.kind))return;
  progress.bookmark={id:r.id,lv:r.level};
  if(env.canSave)save();
 }
 function jump(){
  return '<form class="eg-jump"><label>Euskal Gramatika Osoa · 2012<input type="text" name="page" autocomplete="off" maxlength="24" placeholder="357 edo § 3.2.2" required></label><button class="soft" type="submit">Ireki</button></form>';
 }
 root?.addEventListener?.('submit',e=>{
  if(!e.target.matches('.eg-jump'))return;
  e.preventDefault();const q=e.target.elements.page.value.trim().replace(/^§\s*/,'').replace(/\.$/,'');
  if(/^\d{1,4}$/.test(q))go('orrialdea/'+(+q));
  else if(/^[1-8](?:\.\d+){1,6}$/.test(q))go('aurkibidea/'+q);
  else env.say('Idatzi orrialdea edo atalaren zenbakia.');
 });
 const line=(r,selected=false)=>link(vis(r),'<span><small>'+esc(r.level+' · § '+r.unit)+(progress.done[r.id]?' · ✓':'')+'</small><strong>'+esc(r.title)+'</strong></span><i></i><b>'+r.page+'</b>','eg-line'+(selected?' eg-selected':''));
 function leaf(r){
  const sheet=pointer.get(r.id);
  return '<div class="eg-leaf">'+line(r)+(sheet?link('#orria/'+sheet.id,'Ariketak','back'):'')+'</div>';
 }
 function chapters(ch){
  return '<nav class="eg-chapters" aria-label="Liburuko zortzi kapituluak">'+groups.map(([t],i)=>link('#aurkibidea/'+(i+1),'<b>'+format(i+1)+'</b><strong>'+esc(t)+'</strong>'+I('arrow',16),'eg-ch'+(i+1===ch?' eg-selected':''))).join('')+'</nav>';
 }
 function home(){
  const lv=db.lv,r=current(lv),recent=progress.bookmark?.id===r.id;
  const count=g.track(lv).filter(t=>progress.done[t.id]).length;
  return '<section class="eg-home"><div class="eg-start"><div class="eyebrow">'+lv+' · '+(recent?'AZKEN IRAKURKETA':'NIRE LIBURUA')+'</div><h1>'+esc(r.title)+'</h1><p>'+esc(r.desc)+'</p><div class="rail">'+link(vis(r),(recent?'Jarraitu irakurtzen':'Ireki ikasgaia')+I('arrow',17),'primary')+link('#lib/'+lv,lv+' · 12 ikasgai','soft')+'</div><div class="eg-progress"><progress value="'+count+'" max="12"></progress>'+count+' / 12 landuta</div></div>'+
   '<div class="eg-home-index"><div class="eyebrow">GRAMATIKA</div><h2>'+link('#aurkibidea','Euskal Gramatika Osoa','eg-title')+'</h2>'+chapters(0)+jump()+'</div></section>'+
   '<nav class="eg-links" aria-label="Ikasteko tresnak">'+link('#orriak/'+lv,I('practice',18)+'Ariketa-orriak','back')+link('#bilatu',I('search',17)+'Bilatu materiala','back')+link('#bidea','Nire ibilbidea','back')+btn('levels','Maila aukeratu','plain tiny')+'</nav>';
 }
 function index(arg='',byPage=false){
  const u=/^[1-8](?:\.\d+){0,6}$/.test(arg)?arg:'',ch=byPage?0:Number(u.split('.')[0]);
  const page=Number(arg),sections=[...titles].filter(([k])=>Number(k.split('.')[0])===ch);
  let title='Euskal Gramatika Osoa',body='',crumb=back('lib/'+db.lv,'Gramatika · '+db.lv);
  if(byPage||u.includes('.')){
   const hits=all.filter(t=>byPage?t.page===page:t.unit===u||t.unit.startsWith(u+'.'));
   const near=byPage&&page>=1&&page<=1012?rows.filter(t=>t.page<page).at(-1):null;
   const after=byPage?rows.find(t=>t.page>page):null;
   title=byPage&&Number.isInteger(page)?page+'. orrialdea':'§ '+u+' · '+(titles.get(u)||'Atala');
   crumb=back(ch?'aurkibidea/'+ch:'aurkibidea',ch?groups[ch-1][0]:'Aurkibidea');
   body=hits.length?'<div class="eg-list">'+hits.map(leaf).join('')+'</div>':'<p>Ez dago fitxarik kokapen horretan. Hona hurbileneko erreferentziak.</p>'+
    (byPage?[near,after].filter(Boolean):rows.filter(r=>family(r)===u.split('.').slice(0,2).join('.')).slice(0,5)).map(leaf).join('');
   if(byPage)body+='<div class="rail">'+(near?link('#orrialdea/'+near.page,'← '+near.page+'. or.','soft'):'')+(after?link('#orrialdea/'+after.page,after.page+'. or. →','soft'):'')+'</div>';
  }else if(ch){
   title=format(ch)+' · '+groups[ch-1][0];crumb=back('aurkibidea','Aurkibidea');
   body='<div class="eg-sections">'+sections.map(([key,label])=>{
    const pool=all.filter(t=>family(t)===key);
    return '<section><h2>'+link('#aurkibidea/'+key,'§ '+key+' · '+esc(label),'eg-title')+'</h2>'+
     pool.filter(r=>r.kind===0).map(r=>line(r)).join('')+pool.filter(t=>t.kind===4).map(t=>{
      const sub=g.sakon.rows.filter(v=>v.parent===t.unit).sort(codeSort);
      return line(t)+(sub.length?'<details><summary>'+sub.length+' azpiatal · § '+t.unit+'</summary>'+sub.map(r=>line(r)).join('')+'</details>':'');
     }).join('')+'</section>';
   }).join('')+'</div>';
  }else body=chapters(0)+'<h2>Nire mailako ibilbidea</h2><div class="rail">'+D.levels.map(l=>link('#lib/'+l,l,l===db.lv?'primary':'soft')).join('')+'</div>';
  show('<section class="g-wrap eg-index">'+crumb+'<div class="eyebrow">ILARI ZUBIRI · ENTZI ZUBIRI　/　2012</div><h1>'+esc(title)+'</h1><p>Zenbakiek liburuko atala eta orrialdea adierazten dituzte. HitzBiraren azalpenak eta ariketak aurkituko dituzu hemen.</p>'+jump()+body+'</section>');
 }
 const volumes={'2.1':'2','2.2':'12','2.3':'13','2.4':'15–17','2.5':'14','2.6':'22','2.7':'32','3.1':'15–18','3.2':'18–21','3.3':'18–21','4.5':'34','5.1':'10','5.2':'41','6.1':'28–29','6.2':'28','6.3':'29–40','7.1':'42–43','7.2':'42–43','7.3':'42–43'};
 const specific=['','30','30','37','38','34','31','35–36','39','40','32','33'];
 function source(r){
  const key=family(r),chap=(key==='6.3'&&specific[+r.unit.split('.')[2]])||volumes[key]||(r.subject===4?'23–27':'');
  return '<small class="eg-cite">'+link('#orrialdea/'+r.page,'Euskal Gramatika Osoa · '+anchor(r),'back')+(chap?'<span>Euskaltzaindia · Euskararen Gramatika (2021) · '+chap+'. kap.</span>':'')+'</small>';
 }
 const lessonFor=r=>g.books.find(t=>t.unit===r.unit)||g.books.find(t=>r.unit.startsWith(t.unit+'.'));
 function deepen(r){
  const f=family(r),lesson=lessonFor(r),base=r.kind===5?g.lab.rows.find(t=>t.unit===r.parent):r;
  const pair=r.kind===5?r.a.match(/\[([^~\]]+)~([^\]]+)\]/):null;
  const ask=base?g.lab.question(base):null,correct=pair?.[1]||ask?.answer,other=pair?.[2]||base?.other;
  const reading=lesson&&Object.hasOwn(HBAzaldu,lesson.id)?HBAzaldu[lesson.id]:null;
  return '<div class="eg-depth"><div class="eyebrow">'+esc(titles.get(f))+'</div>'+
   (reading?'<h2>'+esc(reading[0])+'</h2><p>'+esc(reading[1])+'</p><p>'+esc(reading[4])+'</p>'+link(vis(lesson),'Ikasgaia irakurri · '+esc(lesson.title),'back'):
    '<h2>'+esc(HBAtalak.families.find(t=>t[0]===f)[1])+'</h2><p>'+esc(base.note)+'</p>')+
   '<h3>'+esc(correct)+' ala '+esc(other)+'?</h3><p class="eg-quote">'+esc(r.sample)+'</p><p>'+esc(r.desc)+'</p>'+
   '<p class="eg-quote">'+esc(r.pair)+'</p><p>'+esc(r.kind===5?base.sample+' — '+base.why:r.tip)+'</p>'+
   source(r)+'<div class="rail">'+link('#orria/'+pointer.get(r.id).id,'Landu koadernoan →','primary')+'</div></div>';
 }
 function reason(r){
  const c=HBKontrasteak.get(r.id),a=r.exercise.match(/\[([^\]]+)\]/)[1];
  return '<section class="eg-reason"><h2>Akatsa ulertu</h2><p class="eg-quote">'+esc(r.exercise.replace('['+a+']',a))+'</p>'+
   r.wrong.map((w,i)=>'<div><strong>«'+esc(w)+'» aukeratuz gero</strong><p>'+esc(c[i?'b':'a'])+'</p></div>').join('')+
   '<h2>Testuan ikusi</h2><p>'+esc(c.story)+'</p><details><summary>'+esc(c.question)+'</summary><p><strong>'+esc(c.answer)+'</strong> '+esc(c.why)+'</p><p>'+esc(c.oral)+'</p></details></section>';
 }
 function footer(r){
  if(![0,4,5].includes(r.kind))return '';
  const pool=r.kind?rows:g.track(r.level),j=pool.indexOf(r),next=pool[j+1],prev=pool[j-1],p=pointer.get(r.id);
  return '<section class="eg-end">'+source(r)+'<div class="rail">'+link('#orria/'+(p?p.id:'u-'+r.id),'Ariketak batera','primary')+link('#aurkibidea/'+family(r),'§ '+family(r)+' · Aurkibidea','soft')+'</div><nav>'+
   (prev?link(vis(prev),'← '+esc(prev.title),'back'):'')+
   (next?link(vis(next),esc(next.title)+' →','back'):link('#orriak/'+r.level,'Mailako koadernoa →','back'))+'</nav></section>';
 }
 function contents(r){
  if(![0,4,5].includes(r.kind))return '';
  const list=r.kind?rows.filter(t=>r.parent?t.unit===r.parent||t.parent===r.parent:family(t)===family(r)&&t.kind===4):g.track(r.level);
  return '<details class="eg-side" open><summary>'+(r.kind?'§ '+family(r):r.level)+' · Aurkibidea</summary>'+list.map(t=>line(t,t.id===r.id)).join('')+'</details>';
 }
 return {index,home,sets,pointer,remember,footer,contents,reason,deepen,source,current,groups,rows,chapters,jump,line};
}
