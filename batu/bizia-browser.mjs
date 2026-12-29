import assert from 'node:assert/strict';

// New tab, synthetic guest, tab-scoped storage, no network beyond the local build.
export async function biziaChecks(ctx,origin){
 const p=await ctx.newPage();
 const errors=[];
 p.on('pageerror',e=>errors.push(e.message));
 p.setDefaultTimeout(5000);
 await p.route('**/*',r=>{
  const u=new URL(r.request().url());
  if(u.origin!==origin)return r.abort();
  if(u.pathname==='/auth.js')return r.fulfill({contentType:'application/javascript',body:
    'window.SustraiCloud={ready:Promise.resolve(),canSaveStories:()=>true,storage:sessionStorage,studyKeys:()=>Object.keys(sessionStorage),profile:()=>null,flush(){},user:()=>null,client:()=>null}'});
  return r.continue();
 });
 const q=x=>p.locator(x),click=async id=>q('#bz-'+id).click(),act=async a=>q('[data-act="'+a+'"]').click();
 const saved=()=>p.evaluate(()=>JSON.parse(sessionStorage.getItem('sustrai-batu-v1')));
 const sizes=async selector=>{
  await q(selector).first().waitFor();
  await p.evaluate(()=>document.fonts.ready);
  for(const w of [320,390,720,820,1024,1440,1920]){
   await p.setViewportSize({width:w,height:844});
   if(process.env.HB_VISUAL_DIR&&[390,1440,820].includes(w))await p.screenshot({path:process.env.HB_VISUAL_DIR+'/'+selector.slice(1)+'-'+w+'.png'});
   const overflow=await p.evaluate(()=>[...document.querySelectorAll('html,.bz-stage,.bz-home,.bz-cards,.bz-work,.bz-copy,.bz-steps,.bz-note,.bz-card,fieldset,button')].filter(e=>e.clientWidth&&e.scrollWidth>e.clientWidth+2).map(e=>[e.className,e.scrollWidth,e.clientWidth]));
   assert.deepEqual(overflow,[],selector+' at '+w+': '+JSON.stringify(overflow));
  }
  await p.setViewportSize({width:390,height:844});
 };
 try{
  await p.goto(origin+'/#home');await sizes('.bz-home');
  assert.match(await q('#settings .level').innerText(),/A1/);
  await q('#settings .level').click();await q('[data-act=level][data-val=C1]').click();
  await q('.bz-home a[href="#esaldia/omen"]').waitFor();
  await q('.bz-home .primary').click();await sizes('#bz-pick0');
  await click('pick1');
  assert.equal(await q('.bz-option:disabled').count(),2);
  assert((await q('#bz-feedback').innerText()).includes('Irati'));
  await p.reload();await q('#bz-next').waitFor();
  assert.equal((await saved()).stats.grammar.total,1);
  await click('next');await sizes('#bz-diff');
  await click('mix00');await click('mix11');
  assert.equal(await q('#bz-mix11').getAttribute('aria-pressed'),'true');
  assert((await q('#bz-diff>div').last().innerText()).includes('lekuz aldatu omen'));
  assert(await q('#bz-diff mark').count()>0);
  await click('next');await sizes('#bz-entry');
  await q('#bz-entry').fill(' Omen!');await q('#bz-entry').press('Enter');
  await q('#bz-feedback').waitFor();
  assert.equal((await saved()).stats.grammar.right,1);
  const review=(await saved()).reviews;
  assert.equal(review['bizia.omen.0'].stage,0);
  assert.equal(review['bizia.omen.1'].stage,1);
  await click('next');await click('write');
  await q('#draft').fill('Kontzertua lekuz aldatu omen dute.');
  await p.reload();await click('write');
  assert.equal(await q('#draft').inputValue(),'Kontzertua lekuz aldatu omen dute.');
  await act('compare');await q('#check .check input').first().check();await act('complete');
  await sizes('.bz-results');assert((await q('.bz-results').innerText()).includes('1 / 3'));
  assert.equal((await saved()).notes[0].text,'Kontzertua lekuz aldatu omen dute.');
  await p.goto(origin+'/#notes');await q('.bz-note').first().click();await q('.bz-results').waitFor();
  await act('studioCopy');await q('#twAids details').waitFor();
  assert.equal(await q('#tw-body').inputValue(),'Kontzertua lekuz aldatu omen dute.');
  assert((await q('#tw-prompt').inputValue()).includes('Iratik galdetu'));
  await p.goto(origin+'/idazlanak/tailerra/?gaiak=A2');
  await q('#twResults .tw-item').first().waitFor();
  assert.equal(await q('#twResults .tw-item').count(),24);
  await q('#tw-search').fill('Leireri');
  assert.equal(await q('#twResults .tw-item').count(),1);
  await q('#twResults button').click();
  assert((await q('#tw-prompt').inputValue()).includes('Leireri'));
  await q('#tw-body').fill('Leireri eman diot.');
  await q('[data-tw="review"]').click();await q('[data-tw="done"]').click();
  await q('a[href="/#esaldia/nori"]').waitFor();
  await p.goto(origin+'/#esaldiak/A1');await sizes('.bz-cards');
  assert.equal(await q('.bz-card').count(),24);
  await q('.bz-card').first().click();await click('pick0');await click('next');await click('next');
  await click('skip');await click('next');await click('talk');
  assert.doesNotMatch(await q('#content').innerText(),/ez non zauden/);
  assert.match(await q('#content').innerText(),/Esan zure izena eta non zauden/);
  await act('compare');await q('#notice.visible').waitFor();
  assert(await q('#check').isHidden());
  await act('before');await act('compare');await act('complete');await q('.bz-results').waitFor();
  assert.equal((await saved()).bizia.aurkeztu.oral,true);
  assert.equal((await saved()).notes.length,1);
  await p.goto(origin+'/#esaldia/__proto__');await q('.bz-cards').waitFor();
  await p.goto(origin+'/#fitxa/omen');await q('a[href="#esaldia/omen"]').click();
  await act('bzRestart');await click('pick0');await click('next');await click('next');
  assert((await q('#bz-form label').innerText()).includes('leihatila'));
  await q('#bz-entry').fill('<img src=x onerror=alert()>');await q('#bz-entry').press('Enter');
  await q('#bz-feedback').waitFor();assert.equal(await q('#bz-feedback img').count(),0);
  assert(!(await p.evaluate(()=>JSON.stringify(sessionStorage))).includes('onerror'));
  assert.deepEqual(errors,[]);
  console.log('HB_BIZIA_BROWSER 7 widths, first attempts, re-entry, live changes, recall, drafts, speech, review, escaping OK');
 }finally{await p.close()}
}
