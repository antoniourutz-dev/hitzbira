import assert from 'node:assert/strict';
export async function checkWriting(ctx,origin){
 const p=await ctx.newPage(),errors=[];
 p.setDefaultTimeout(5000);
 p.on('pageerror',err=>errors.push(err.message));
 p.on('dialog',d=>d.accept());
 await p.route('**/*',r=>{
  const u=new URL(r.request().url());
  if(u.origin!==origin)return r.abort();
  if(u.pathname==='/auth.js')return r.fulfill({contentType:'application/javascript',body:
    'window.SustraiCloud={ready:Promise.resolve(),canSaveStories:()=>true,storage:sessionStorage,studyKeys:()=>Object.keys(sessionStorage),profile:()=>null,flush(){},user:()=>null,client:()=>null}'});
  return r.continue();
 });
 const q=x=>p.locator(x),click=async a=>q('[data-tw="'+a+'"]:visible').first().click(),pick=async n=>q('[data-answer="'+n+'"]').click();
 const desk=origin+'/idazlanak/tailerra/';
 const go=k=>p.goto(desk+'?'+k,{waitUntil:'domcontentloaded'});
 const sizes=async()=>{
  for(const w of [320,390,820,1280]){
   await p.setViewportSize({width:w,height:820});
   assert.deepEqual(await p.evaluate(()=>[...document.querySelectorAll('html,#twView,button,select,.ik-grid,.ik-lesson,.ik-work,.ik-clock,.ik-overview,.ik-pills,.ik-guide')].filter(e=>e.clientWidth&&e.scrollWidth>e.clientWidth+3).map(e=>[e.id||e.className,e.scrollWidth,e.clientWidth])),[],'width '+w);
  }
 };
 try{
  await p.goto(origin+'/#esaldiak/B2');
  await q('#bz-search').fill('Euripeko');
  assert.equal(await q('.bz-card:visible').count(),1);
  await q('.bz-card:visible').click();await q('#bz-pick0').click();
  await q('a[href="#fitxa/kontzesioa"]').waitFor();await q('#bz-next').click();await q('#bz-mix11').click();
  assert((await q('#bz-diff').innerText()).includes('jaia'));
  await p.goto(origin+'/#exam/IVAP');
  await q('a[href="/idazlanak/tailerra/?simulazioa=IVAP"]').click();
  await q('.ik-grid').waitFor();
  assert.equal(await q('.ik-grid article').count(),6);
  await click('eskola');assert.equal(await q('.ik-grid article').count(),24);
  await click('eskola:kexa');assert.equal(await q('.ik-grid article').count(),3);
  await click('ikas:c7');await pick(1);
  assert(await q('.ik-alternate').count());
  assert.match(await q('#ikResult').innerText(),/idazten dizuet/);
  assert((await q('#ikResult').innerText()).includes('«Arduradun agurgarriak» plurala da.'));
  await click('ikstep:c7-0');await pick(0);
  await click('ikstep:c7-1');await pick(2);await q('#ikUndo').click();
  for(const i of [0,1,2])await pick(i);
  await q('#ikCheck').click();
  await click('ikstep:c7-2');await pick(0);await click('ikstep:c7-3');await pick(0);
  assert((await q('#ikResult').innerText()).includes('Mesedez, bueltatu bigarren ordainketako dirua.'));
  await click('ikstep:c7-4');await q('#ikInput').fill('dizkizuet');await q('#ikCheck').click();
  await click('ikstep:c7-5');
  for(const i of [5,6]){
   const s='Eskerrik asko, idatziz erantzun mesedez. '+i;
   await q('#ikInput').fill(s);await p.reload();
   assert.equal(await q('#ikInput').inputValue(),s);
   await q('#ikCheck').click();await q('[data-selfik="1"]').click();
   await q('#ikResult [data-tw^="ik"]').first().click();
  }
  await q('.ik-model').waitFor();assert((await q('#twView').innerText()).includes('4 / 5'));
  await click('ikwrite:c7');assert((await q('#tw-notes').inputValue()).includes('Eskerrik'));
  assert.equal(await q('#ikGenre').inputValue(),'kexa');
  await q('#tw-body').fill('Aupa! Arazo bat. Hala ere, arazo bat. Izan ere, arazo bat. <img src=x>');
  await q('#ikScan').click();assert.equal(await q('#ikInsights img').count(),0);
  const text=await q('#ikInsights').innerText();assert(text.includes('arazo × 3')&&text.includes('Kontzesioa'));
  await sizes();
  await q('#ikGenre').selectOption('iritzi');await p.reload();assert.equal(await q('#ikGenre').inputValue(),'iritzi');
  await click('azproba');assert.equal(await q('.ik-grid article').count(),18);
  await click('azopen:C1-13');
  await q('#azText').fill('Idazlan bat.');await q('#azNotes').fill('Gorde eskema');
  await q('[data-tw="azpart:1"]').first().click();
  await q('#azText').fill('Beste idazlana.');await p.reload();assert.equal(await q('#azText').inputValue(),'Beste idazlana.');
  await sizes();await q('[data-tw="azpart:0"]').first().click();assert.equal(await q('#azText').inputValue(),'Idazlan bat.');
  assert.equal(await q('#azNotes').inputValue(),'Gorde eskema');
  await q('[data-tw="azpart:1"]').first().click();await click('azfinish');
  await q('[data-az="1-2"]').check();await p.reload();assert(await q('[data-az="1-2"]').isChecked());
  await click('azcopy:0');assert.equal(await q('#tw-body').inputValue(),'Idazlan bat.');
  await go('simulazioa=C2');await click('azopen:C2-1');
  const advance=async seconds=>p.evaluate(n=>{
    const key='sustrai-tailerra-sim-C2-1',item=JSON.parse(sessionStorage.getItem(key));
    item.until=Date.now()+n*1000;sessionStorage.setItem(key,JSON.stringify(item));
  },seconds);
  await q('#azText').fill('Laburpena');await advance(6580);await p.reload();await q('#azText').waitFor();
  assert.equal(await q('#azText').inputValue(),'');
  await q('#azText').fill('Txostena');await advance(-1);await p.reload();await q('.ik-copy').first().waitFor();
  assert.deepEqual(await q('.ik-copy').allTextContents(),['Laburpena','Txostena']);
  await go('tutorea=B2');
  await q('#tw-body').fill('Arduradun agurgarriak, idazten dizut.');
  await q('#htLocal').click();
  assert((await q('#htHelp').innerText()).includes('NORI'));
  await q('#htLocate').click();
  await q('#htDrill').click();await q('#htTry').fill('saiakera');await q('#htCheck').click();
  assert((await q('#htWhy').innerText()).includes('Saiatu'));
  await q('#htAI summary').first().click();await sizes();
  // Free practice and review must keep the original private draft intact.
  await q('#htPractice summary').first().click();await sizes();
  assert.equal(await q('[data-practice]').count(),4);
  const oldURL=p.url();
  await q('[data-practice="2"]').click();
  assert.notEqual(p.url(),oldURL);
  assert.equal(await q('#htLevel').inputValue(),'C2');
  assert.equal(await q('#htKind').inputValue(),'mediation');
  await q('#htLocal').click();assert.match(await q('#htHelp').innerText(),/irisgarritasun/);
  await q('#htGuide summary').first().click();
  await q('[data-locate="0"]').click();
  assert.match(await q('#tw-body').evaluate(e=>e.value.slice(e.selectionStart,e.selectionEnd)),/egunean bertan/);
  const original=await q('#tw-body').inputValue();
  await q('#tw-body').fill(original.replace('Nahikoa da bidaia egunean bertan eskatzea.','Laguntza bezperan eskatu.'));
  assert.match(await q('#htChanges').innerText(),/1 \/ 4/);
  await p.evaluate(()=>{
   window.testCalls=[];
   window.SustraiCloud.user=()=>true;
   window.SustraiCloud.client=()=>({functions:{invoke:async(n,{body})=>{
    window.testCalls.push(body);
    if(body.action==='status')return {data:{ready:true}};
    if(body.action==='usage')return {data:{left:6,deep:2}};
    return {data:{model:'test',charge:901,left:5,deep:1,answer:{strength:'Ongi',advice:'Begiratu',challenge:'Saiatu',edits:[],
     criteria:{information:'Epeak',reformulation:'<b>Proba</b>',register:'Agurra',usage:'Aditza'}}}};
   }}});
  });
  await q('#htAI summary').first().click();await q('#htPersonal').waitFor();
  await q('#htPhase').selectOption('review');
  await q('#htPreview').click();assert.match(await q('#htConsent').innerText(),/Terra/);
  await q('#htMode').selectOption('economy');assert(await q('#htConsent').isHidden());
  await q('#htPreview').click();await q('#htSend').click();
  await q('.ht-criteria').waitFor();
  assert.match(await q('.ht-criteria').innerText(),/<b>Proba<\/b>/);
  const sent=await p.evaluate(()=>testCalls.at(-1));
  assert.equal(sent.mode,'economy');assert.equal(sent.kind,'mediation');assert(!sent.key);
  assert.equal(sent.text,await q('#tw-body').inputValue());
  await q('#htPreview').click();await q('#htSend').click();
  assert.equal(await p.evaluate(()=>testCalls.length),3);await sizes();
  await p.goto(oldURL);assert.match(await q('#tw-body').inputValue(),/Arduradun agurgarriak/);
  // Entire journey stays in the guest sandbox. No external accounts or mutations.
  await p.goto(origin+'/#ikasgela/irakaslea');
  await q('.cl-bright').click();await q('#clFeedback').waitFor();
  await q('[name=strength]').fill('Proposamen ona.');
  await q('a[href="#esaldia/hipotesia"]').click();
  await q('.hb-return').click();await q('#clFeedback').waitFor();
  assert.equal(await q('[name=strength]').inputValue(),'Proposamen ona.');
  await q('[name=note]').fill('Begiratu baldintza.');
  await q('[name=next]').fill('Osatu beste adibide bat.');
  await q('#clFeedback .cl-btn').click();await q('.cl-feedback').waitFor();
  await q('.cl-switch a').first().click();await q('.cl-bright').click();
  await q('[name=gap1]').fill('banu');await q('#clText').fill('Denbora gehiago banu, zurekin entrenatuko nuke.');
  await q('.cl-check input').check();await q('#clResponse .cl-btn').click();await q('.cl-sent').waitFor();
  assert.equal(await q('.cl-attempt').count(),2);
  assert.match(await q('.cl-step').innerText(),/Hurrengo ataza/);
  await q('.cl-switch a').last().click();await q('.cl-bright').click();
  assert.match(await q('#clFeedback .cl-hint').innerText(),/Osatu beste adibide bat/);
  await q('[name=strength]').fill('Baldintza ondo erabili duzu.');
  await q('[name=note]').fill('Orain ondo dago.');
  await q('[name=next]').fill('Idatzi lagunari.');
  await q('[name=verdict]').selectOption('done');
  await q('#clFeedback .cl-btn').click();await q('.cl-done').waitFor();
  await q('[data-gela=reinforce]').click();await q('#clBuild').waitFor();
  assert.match(await q('textarea[data-field=brief]').inputValue(),/Idatzi lagunari/);
  await q('.cl-switch a').last().click();await q('a[href="#ikasgela/plan"]').click();
  assert.equal(await q('#clTarget').inputValue(),'');
  assert(await q('#clBuild [type=submit]').isDisabled());
  await q('#clTarget').selectOption('2');
  await q('[data-gela=preview]').click();await q('#clStudentView[open]').waitFor();
  assert.equal(await q('#clStudentView article').count(),3);
  assert.equal(await q('#clStudentView [data-field=key],#clStudentView [type=submit]').count(),0);
  await q('#clStudentView button').click();
  for(const [level,title] of Object.entries({A1:'Lagun bati gonbita',A2:'Plan aldaketa',B1:'Ibilaldia antolatu',B2:'Herriko zerbitzuak',C1:'Etxebizitza eta datuak',C2:'Artxiboaren etorkizuna'})){
   await q('#clLevel').selectOption(level);
   assert.equal(await q('#clTasks details').count(),3);
   assert.equal(await q('#clTasks [data-field=title]').last().inputValue(),title);
   assert.match(await q('#clSummary').innerText(),/6 lan/);
  }
  await sizes();
  await q('#clBuild [type=submit]').click();await q('#clRows').waitFor();
  assert.equal(await q('#clRows a').count(),9);
  await q('#clFilterLevel').selectOption('C2');
  assert.equal(await q('#clRows a').count(),6);
  assert.equal(await q('.cl-meter strong').innerText(),'0 / 6');
  await q('#clSearch').fill('Iker');
  assert.equal(await q('#clFilters [data-gela=all] span').innerText(),'3');
  await q('#clRows a').first().click();
  await q('.cl-bar a[href="#ikasgela/irakaslea"]').first().click();
  assert.equal(await q('#clFilterLevel').inputValue(),'C2');
  assert.equal(await q('#clRows a').count(),3);
  await q('.cl-switch a').first().click();await q('#clDemo').selectOption('demo2');
  await q('#clRows a').first().waitFor();
  assert.equal(await q('#clRows a').count(),3);
  assert.match(await q('#clRows').innerText(),/C2/);
  await q('#clRows a').first().click();await q('#clText').fill('Nire lehen zirriborroa');
  await q('.cl-bar a[href="#ikasgela/ikaslea"]').first().click();
  assert.match(await q('.cl-bright').innerText(),/Jarraitu/);
  await q('.cl-bright').click();
  assert.equal(await q('#clText').inputValue(),'Nire lehen zirriborroa');
  await p.goto(origin+'/#ikasgela/taldeak');await q('a[href^="#ikasgela/plan~taldea~"]').first().click();
  assert.match(await q('#clTarget option:checked').innerText(),/Itsasoa/);
  await p.goto(origin+'/#practice/materialak');await q('a[href^="#ikasgela/plan~"]').first().click();
  await q('#clBuild').waitFor();assert.equal(await q('#clTasks summary').count(),1);
  assert.equal(await q('#clTarget').inputValue(),'');
  await q('#clTarget').selectOption('2');assert.equal(await q('#clTasks summary').count(),1);
  await sizes();
  console.log('HB_CLASSROOM_UI review, correction, second delivery, approval, reinforcement and cohort OK');
  assert.deepEqual(errors,[]);
  console.log('HB_ESKOLA_UI meaning filters, 7 C1 steps, draft analysis, simulation, split clock, expiry, copy and 4 sizes OK');
 }finally{await p.close()}
}
