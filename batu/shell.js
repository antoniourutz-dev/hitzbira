/* One route map for the dashboard, the learning pages and the workshop. */
window.HBShell=(()=>{
 const tabs=[
  ['home','Gaur','M3 10 12 3l9 7v11h-7v-7h-4v7H3z'],
  ['practice','Landu','M2 5q5-2 10 1 5-3 10-1v15q-5-2-10 1-5-3-10-1zM12 6v15'],
  ['listen','Entzun','M3 14v-3a9 9 0 1 1 18 0v3M3 13h4v8H5a2 2 0 0 1-2-2zM21 13h-4v8h2a2 2 0 0 0 2-2z'],
  ['studio','Idatzi','M4 16 17 3l4 4L8 20l-5 1zM14 6l4 4M13 21h8'],
  ['exam','Azterketak','M9 5H5v16h14V5h-4M9 3h6v4H9zM8 14l3 3 5-6'],
  ['notes','Koadernoa','M6 3h13v18H6zM3 7h5M3 12h5M3 17h5M11 8h5M11 12h3']
 ];
 const icon=d=>'<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+d+'"/></svg>';
 const header=document.querySelector('header.site-header');
 const secondary=header?.querySelector('.site-nav');
 function draw(active,count=0){
   const el=secondary||header.querySelector('#tabs');
   el.innerHTML=tabs.map(([id,label,d])=>{
     const url=id==='studio'?'/idazlanak/tailerra/':(secondary?'/':'')+'#'+id;
     return '<a href="'+url+'" '+(active===id?'aria-current="page"':'')+'>'+icon(d)+label+(id==='notes'&&count?'<b>'+Number(count)+'</b>':'')+'</a>';
   }).join('');
 }
 if(header){
   header.classList.add('hb-top');
   if(secondary){
     const path=location.pathname.split('/')[1];
     const active=({idazlanak:'studio',ivap:'exam',habe:'exam',azterketak:'exam',irakurmena:'exam',ahozkoa:'exam','mi-espacio':'notes','irakurgaia.html':'home'})[path]||'practice';
     secondary.className=''; secondary.id='hbGlobalTabs';
     draw(active);
     const old=document.querySelector('nav.tabbar');
     if(old)old.remove();
     const plan=header.querySelector('.hb-trigger');
     if(plan)plan.insertAdjacentHTML('beforebegin','<a class="hb-grammar" href="/#lib" aria-label="Gramatika">'+icon(tabs[1][2])+'<span>Gramatika</span></a>');
   }
 }
 return {draw};
})();
