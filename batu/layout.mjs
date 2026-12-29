import assert from 'node:assert/strict';

// Measure the built app in the existing isolated preview browser. Each page
// is resized in place, so this also exercises orientation and live resizing.
export async function layoutChecks(p,origin){
 const routes=[
  ['#ikasgela/ikaslea','#clRows a'],['#ikasgela/irakaslea','#clRows a'],['#ikasgela/taldeak','.cl-pupil'],
  ['#ikasgela/atazak','#clSearch'],['#ikasgela/plan','#clBuild'],['#practice/materialak','#hbMatches a'],
  ['#practice/q=baldintza','#hbDeep b'],['#bilatu/q=baldintza','#orHits .or-card'],
  ['#home','.hero'],['#esaldiak','.bz-cards'],['#esaldia/omen','.bz-stage'],['#aurkibidea','.eg-chapters'],['#aurkibidea/3','.eg-sections'],['#orrialdea/357','.eg-leaf'],['#orria/ego-A2-3-1','#orForm'],['#practice','#hbMatches'],['#lib','.g-open'],['#fitxa/kontzesioa-c1','.g-drill'],
  ['#koadernoak','.sk-cover'],['#ariketak','.h-band'],['#ariketak/17','.h-item'],['#irakaslea/14.34b','#yrPanel'],
  ['idazlanak/tailerra/?eskola=','.ik-grid'],['idazlanak/tailerra/?eskola=c7-1','#ikForm'],['idazlanak/tailerra/?simulazioa=C1','.ik-grid'],['#exam','.exams'],['#notes','.stat'],['#bidea','.wb-step'],['#lanak','.wb-covers'],
  ['#unitatea/aurkeztu','.wb-contrast'],['#sendotu/B1','.sr-row'],['#sendotu/aurkeztu','.sr-track'],
  ['#testua/B1','.wb-reading'],['#idatzi/B1','#wb-text'],['#write','.hb-compose #draft'],['#talk','.hb-compose #record'],['#lab','#sys'],['#listen','.hb-trail'],['#listen/C1','.hb-trail'],['#bilduma','.hb-import'],['#proba/ahots-b2','#hbPaper'],['#path','.tile'],['#city','[data-act=cityLevel]'],
  ...['irakurmena/','idazlanak/','ahozkoa/','idazlanak/tailerra/','gramatika/','gramatika/ibilbidea/',
   'ariketak/','baliabideak/','azterketak/','ivap/','habe/','mi-espacio/','jokoak/','jokoak/teusk/',
   'jokoak/mintzakats/','jokoak/zinok/','jokoak/gurutzegramak/','aditzak/','irakurgaia.html','admin/','admin/gurutzegramak/'].map(path=>[path,'.hb-top'])
 ];
 const sizes=[[320,568],[390,844],[667,320],[844,390],[768,1024],[1024,768],[1031,800],[1251,790],[1366,768],[1440,900],[1920,1080],[2560,1440],[3440,1440]];
 const failures=[],measures=[],warnings=[];
 function geometry(){
  const q=s=>document.querySelector(s),box=e=>e.getBoundingClientRect();
  const issues=[],warn=[],doc=document.documentElement;
  const header=q('.hb-top'),main=q('main'),nav=header.querySelector('nav');
  const style=getComputedStyle(header),x=parseFloat(style.paddingLeft);
  // scrollbar-gutter:stable can reserve space even without a scrollbar.
  const target=header.clientWidth-x-parseFloat(style.paddingRight);
  const exam=main.matches('.workspace');
  if(doc.scrollWidth>doc.clientWidth+1)issues.push('page+'+(doc.scrollWidth-doc.clientWidth));
  if(header.scrollWidth>header.clientWidth+1)issues.push('header+'+(header.scrollWidth-header.clientWidth));
  if(target>1482)issues.push('limit');
  if(!exam&&(Math.abs(box(main).left-x)>2||Math.abs(box(main).width-target)>2))issues.push('main='+Math.round(box(main).width)+'/'+Math.round(target));
  if(exam&&innerWidth>760&&Math.abs(parseFloat(getComputedStyle(main).paddingLeft)-x)>2)issues.push('exam');
  for(const a of document.querySelectorAll('main>.g-wrap,.hb-work,main>.wb:not(.focus),main>.hero,main>.hb-banner')){
   if(box(a).width&&Math.abs(box(a).width-target)>2)issues.push(a.className+'='+Math.round(box(a).width));
  }
  if(nav&&box(nav).width){
   if(nav.scrollWidth>nav.clientWidth+2)issues.push('nav+'+(nav.scrollWidth-nav.clientWidth));
   for(const a of nav.querySelectorAll('a'))if(a.scrollWidth>a.clientWidth+2)issues.push('label:'+a.textContent.slice(0,12));
  }
  const split=q('.hb-compose,.hb-question');
  if(split){
   const [prompt,answer]=[...split.children].map(box);
   if(innerWidth>=1100?answer.left<prompt.right-1:answer.top<prompt.bottom-1)issues.push('split');
  }
  for(const e of document.querySelectorAll('main,main > *,main :is(section,article,.row,.rail,button,.grid,.tw-grid,.hb-sheet,.hb-row,.wb-list,nav),.session,.menu')){
   if(e.clientWidth>0&&e.scrollWidth>e.clientWidth+3&&getComputedStyle(e).overflowX==='visible'){
    const name=e.tagName.toLowerCase()+'.'+(e.id||e.classList[0]||'')+'+'+(e.scrollWidth-e.clientWidth);
    if(!warn.includes(name))warn.push(name);
   }
  }
  return {issues:[...new Set(issues)],warn:warn.slice(-4),width:Math.round(box(main).width),x:Math.round(x)};
 }
 for(const [route,ready] of routes){
  await p.goto(origin+'/'+route,{waitUntil:'domcontentloaded'});
  await p.locator(ready).first().waitFor();
  await p.evaluate(()=>document.fonts.ready);
  for(const [width,height] of sizes){
   await p.setViewportSize({width,height});
   const r=await p.evaluate(geometry);
   if(r.issues.length)failures.push([route,width,...r.issues]);
   if(r.warn.length)warnings.push([route,width,...r.warn]);
   if(width===1920)measures.push([route,r.width,r.x]);
  }
 }
 console.log('HB_DESKTOP',JSON.stringify(measures));
 for(let i=0;i<warnings.length;i+=15)console.log('HB_INNER',JSON.stringify(warnings.slice(i,i+15)));
 for(let i=0;i<failures.length;i+=15)console.log('HB_GEOMETRY',JSON.stringify(failures.slice(i,i+15)));
 console.log('HB_LAYOUT',routes.length,'views',sizes.length,'sizes',failures.length,'failures',warnings.length,'inner warnings');
 assert.equal(failures.length,0,'Shell geometry failed');
 assert.equal(warnings.length,0,'Panel overflow');
}
