import assert from 'node:assert/strict';
export async function schoolChecks(p,origin){
 const open=async(hash,selector)=>{
  await p.goto(origin+'/#'+hash,{waitUntil:'domcontentloaded'});
  await p.locator(selector).first().waitFor();
 };
 const size=async()=>{
  for(const width of [320,390,768,1024,1440,1920]){
   await p.setViewportSize({width,height:820});
   const info=await p.evaluate(()=>[location.pathname+location.hash,innerWidth,document.documentElement.scrollWidth]);
   assert(info[1]>=info[2]-1,'HB overflow '+info.join(' '));
  }
 };
 await p.click('#sustrai-auth-close');
 await open('audio/0','#track');await size();
 await p.click('#hbSubmit button');assert.equal(await p.locator('#hbScore h2').count(),0);
 await p.check('[name=q0][value="1"]');await p.reload();await p.locator('#track').waitFor();
 assert(await p.isChecked('[name=q0][value="1"]'));
 const count=await p.locator('#hbPaper fieldset').count();
 for(let i=1;i<count;i++)await p.check('[name=q'+i+'][value="0"]');
 await p.click('#hbSubmit button');await p.locator('#hbScore h2').waitFor();
 assert.equal(await p.locator('#hbPaper .correct').count(),count);
 await open('notes','.stat');assert(await p.locator('a[href="#audio/0"]').count());await open('proba/read1','.hb-passage');await size();
 await open('bitartekotza/0','#draft');assert(await p.locator('#record').isHidden());
 await p.fill('#draft','Mezu bat bidali dut.');await p.click('[data-act=compare]');await p.locator('#check').waitFor();
 await open('bitartekotza/5','.hb-prep button');await p.click('.hb-prep button');await p.click('[data-act=before]');await p.click('[data-act=compare]');await p.locator('#check').waitFor();
 console.log('HB_EXAMS draft, choices, grade, review, reading and both mediation modes OK');
 await open('irakurri/A1','a[href="#proba/zubi0"]');await p.click('a[href="#proba/zubi0"]');
 await p.locator('#hbPaper').waitFor();
 for(const [i,n] of [1,2,0].entries())await p.check('[name=q'+i+'][value="'+n+'"]');
 await p.click('#hbSubmit button');await p.click('a[href="#bitartekotza/7"]');await p.locator('.hb-prep button').waitFor();
 await open('proba/ir10','.hb-passage');assert.equal(await p.locator('#hbPaper fieldset').count(),6);
 await open('proba/irr0','#track');await p.locator('.hb-source a[href*="eitb"]').waitFor();await size();
 await open('bitartekotza/C2','a[href="#bitartekotza/17"]');
 console.log('HB_EXAMS A1–C2 filters, reading to mediation, radio and editorial tests OK');
 // Everything after this point runs with a local, in-memory school.
 function fixture(){
  const profile={id:'mock',active:true,school:true,admin:true,cohort:'Astelehena',level:'A2',assignedAt:'new'};
  const list=[],bank=[];
  window.hbMock={list,bank};
  window.SustraiCloud={ready:Promise.resolve(),canSaveStories:()=>true,storage:sessionStorage,flush(){},profile:()=>profile,user:()=>({id:'mock'}),client:()=>({}),internal:()=>true,isAdmin:()=>true,
   student:async(action,b)=>{
    if(action==='schoolList')return {data:{list}};
    if(action==='schoolBank')return {data:{list:bank}};
    if(action==='schoolCreate'){list.push({id:'synthetic',name:b.username,username:b.username,level:b.level,cohort:b.cohort,active:true});return {data:{id:'synthetic'}}}
    if(action==='schoolAssign'){list[0].level=b.level;return {data:{ok:true}}}
    if(action==='schoolReset'){window.hbMock.reset=true;return {data:{ok:true}}}
    if(action==='schoolReport')return {data:{stats:[{skill:'reading',right:1,total:2}],repairs:[],errors:[],history:[]}};
    if(action==='schoolSave'){bank.push({...b,id:'proba'});return {data:{id:'proba'}}}
    return {data:{list:[]}};
   }};
 }
 await p.route('**/auth.js*',r=>r.fulfill({contentType:'application/javascript',body:'('+fixture.toString()+')()'}));
 await p.goto(origin+'/admin/');await p.locator('[data-op=Create]').waitFor();await size();
 await p.fill('[name=username]','ikasle1');await p.fill('[name=cohort]','Gorria');
 for(const k of ['password','repeat'])await p.fill('[data-op=Create] [name='+k+']','synthetic-only');
 await p.click('[data-op=Create] [type=submit]');await p.locator('#hbReport progress').waitFor();
 await size();await p.selectOption('[name=level]','B2');await p.click('[data-op=Assign] [type=submit]');
 await p.waitForFunction(()=>window.hbMock.list[0].level==='B2');
 await p.click('#hbStudent summary');
 for(const k of ['password','repeat'])await p.fill('[data-op=Reset] [name='+k+']','synthetic-new');
 p.once('dialog',d=>d.accept());await p.click('[data-op=Reset] [type=submit]');
 await p.waitForFunction(()=>window.hbMock.reset);
 await p.click('[data-do=bank]');await p.click('[data-do=reading]');await size();
 await p.fill('#hbEditor [name=title]','Irakurgaia');await p.fill('#hbEditor [name=source]','Gaur etxean nago.');
 for(const set of await p.locator('#hbItems fieldset').all()){
  await set.locator('textarea').first().fill('Non?');
  for(let i=0;i<3;i++)await set.locator('input').nth(i).fill('aukera '+i);
  await set.locator('select').selectOption({label:'B'});await set.locator('textarea').last().fill('Etxean');
 }
 await p.click('#hbEditor [type=submit]');await p.locator('#hbBank article').waitFor();
 await p.click('[data-do=audio]');await p.locator('#hbEditor audio').waitFor();await size();
 await p.click('[data-do=sample]');
 await p.locator('#hbItems fieldset').nth(2).waitFor();
 assert(await p.locator('input[type=file]').evaluate(el=>el.files[0]?.size>50000));
 assert.equal(await p.inputValue('[name=published]'),'no');
 await p.goto(origin+'/#home');await p.locator('.hero').waitFor();
 assert((await p.locator('#settings .level').innerText()).includes('A2'));
 console.log('HB_SCHOOL_UI mock create, group, level, password, report, editor and placement OK');
}
