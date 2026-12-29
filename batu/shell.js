/* Shared by the study desk, classroom and standalone modules.
   The view follows the user's role. Only the server grants classroom access. */
window.HBShell=(()=>{
 const home='M3 10 12 3l9 7v11h-7v-7h-4v7H3z';
 const search='M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0M16 16l6 6';
 const book='M2 5q5-2 10 1 5-3 10-1v15q-5-2-10 1-5-3-10-1zM12 6v15';
 const group='M15 21v-2a5 5 0 0 0-5-5H7a5 5 0 0 0-5 5v2M12 7a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0M16 4a3.5 3.5 0 0 1 0 7m2 3q4 1 4 6';
 const notes='M3 3h17v18H3zM7 3v18M10 8h6M10 12h5';
 const check='M6 4H4v17h16V4h-3M8 2h8v5H8zM8 14l3 3 5-6';
 const icon=d=>'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+d+'"/></svg>';
 const header=document.querySelector('header.site-header');
 const secondary=header?.querySelector('.site-nav');
 const isStaff=()=>{
  const profile=window.SustraiCloud?.profile?.();
  return !!(profile?.school||profile?.schoolTeacher||profile?.teacher);
 };
 function draw(active,count=0,staff=isStaff(),demo=false){
  const el=secondary||header?.querySelector('#tabs');
  if(!el)return;
  const tabs=staff?[
   [demo?'ikasgela/irakaslea':'home','Gaur',home],
   ['ikasgela/taldeak','Taldeak',group],['ikasgela/atazak','Atazak',check],
   [demo?'practice/materialak':'practice','Materialak',book]
  ]:[['home','Gaur',home],['practice','Landu',book],['ikasgela','Ikasgela',group],['notes','Koadernoa',notes]];
  const selected=staff?({home:0,groups:1,tasks:2}[active]??3):({home:0,ikasgela:2,notes:3}[active]??1);
  el.setAttribute('aria-label',staff?'Irakaslearen menua':'Ikaslearen menua');
  el.innerHTML=tabs.map(([id,label,d],i)=>{
    const url=(secondary?'/':'')+'#'+id;
    return '<a href="'+url+'" '+(selected===i?'aria-current="page"':'')+'>'+icon(d)+label+
     (id==='notes'&&count?'<b aria-label="'+Number(count)+' berrikusteko">'+(count>99?'99+':Number(count))+'</b>':'')+'</a>';
  }).join('');
 }
 if(header){
  header.classList.add('hb-top');
  if(secondary){
   const path=location.pathname.split('/')[1];
   const render=()=>draw(path==='mi-espacio'?'notes':path==='admin'?'groups':path==='idazlanak'&&location.search.includes('irakaslea')?'tasks':'practice');
   secondary.className=''; secondary.id='hbGlobalTabs';
   render();
   window.SustraiCloud?.ready?.then(render);
   document.querySelector('nav.tabbar')?.remove();
   const plan=header.querySelector('.hb-trigger');
   if(plan)plan.insertAdjacentHTML('beforebegin','<a class="hb-grammar" href="/#bilatu" aria-label="Bilatu">'+icon(search)+'<span>Bilatu</span></a>');
  }
 }
 return {draw,isStaff};
})();
