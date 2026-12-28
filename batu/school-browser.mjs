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
 await open('listen/C1','.hb-trail');await size();
 await p.locator('.hb-trail a[href="#proba/ahots-c1"]').click();
 await p.locator('#hbSegment:enabled').waitFor();
 assert(await p.locator('#track').evaluate(el=>el.currentTime>=64&&el.duration>118));
 for(let i=0;i<4;i++)await p.check('[name=q'+i+'][value="0"]');
 await p.click('#hbSubmit button');await p.locator('#hbScore h2').waitFor();
 assert.equal(await p.locator('.hb-evidence').count(),4);
 await p.locator('#hbScore a[href="#proba/hari-c1"]').click();
 await p.locator('.hb-passage').waitFor();
 for(let i=0;i<4;i++)await p.check('[name=q'+i+'][value="1"]');
 await p.click('#hbSubmit button');await p.locator('#hbScore a[href="#lotu/C1"]').click();
 await p.fill('#draft','Emaitzek ez dute hori esan nahi.');await p.click('[data-act=compare]');await p.locator('#check').waitFor();
 await open('bilduma','.hb-import');
 await p.locator('#hbFile').setInputFiles({name:'invalid.zip',mimeType:'application/zip',buffer:Buffer.from('bad')});
 await p.locator('#hbFileStatus').filter({hasText:'Ezin'}).waitFor();
 console.log('HB_ENTZUN_UI audio bounds, evidence buttons, reading to writing and invalid file OK');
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
 await open('liburua/3','.lib-chapter');await size();
 await open('fitxa/ed-b2_datiboa_eta_nori_komunztadura','.g-article');await size();
 await open('sorta/A1-0','[data-act=sortaRun]');await size();
 await p.locator('[data-act=sortaRun]').first().click();await p.locator('.option').first().click();await p.locator('#response .response').waitFor();
 await p.locator('a[href="#sorta/A1-0"]').first().click();await p.locator('[data-act=sortaRun]').last().click();
 await p.fill('#typed','Miren');await p.locator('#fill button').click();await p.locator('#response .response').waitFor();
 assert.equal(await p.locator('#response .miss').count(),0);
 await open('sorta/C2-17','.lib-tabs');await size();
 await open('berbetan','#lvPick');await size();assert.equal(await p.locator('#lvStart').innerText(),'Saioa hasi');
 console.log('HB_LIBURU numeric index, editorial page, workbook choice, production and layouts OK');
 await open('home','.desk-more summary');await p.locator('.desk-more>details>summary').click();await p.locator('.eg-start').waitFor();
 await p.fill('.eg-jump input','357');await p.click('.eg-jump button');
 await p.locator('.eg-list a[href="#fitxa/partitiboa"]').waitFor();await size();
 await p.fill('.eg-jump input','§ 3.2.2');await p.click('.eg-jump button');
 await p.waitForURL('**/#aurkibidea/3.2.2');
 await p.click('.eg-list a[href="#fitxa/argi-3.2.2"]');
 await p.locator('.eg-depth').waitFor();await size();
 await p.locator('.ar-try button').filter({hasText:'daude ogiak'}).click();
 await p.locator('.ar-feedback.ar-miss').waitFor();
 await p.locator('.ar-try button').filter({hasText:'dago ogirik'}).click();
 assert.match(await p.locator('.ar-feedback').innerText(),/Ongi/);
 await p.locator('.ar-key summary').click();await size();
 await p.click('.eg-depth .primary');await p.locator('#orForm').waitFor();await size();
 assert(await p.locator('#orForm fieldset').count()>=8);
 await p.locator('.ar-target').waitFor();
 assert.match(await p.locator('.ar-target').innerText(),/partitiboa/i);
 await p.locator('#orForm input').first().check();await p.click('#orGrade');await p.locator('.or-note').waitFor();
 await open('fitxa/aurkeztu','.eg-reason');await size();
 await p.locator('.eg-end nav a[href="#fitxa/artikulua"]').click();await p.locator('.eg-side .eg-selected[href="#fitxa/artikulua"]').waitFor();
 await open('aurkibidea/6','.eg-sections');await size();
 console.log('HB_EGO page lookup, chapter, course, notebook and sequence OK');
 await open('fitxa/sakon-4.1.2.8','.eg-elkar');
 await p.click('.eg-elkar summary');await size();
 await p.locator('.eg-elkar a[href^="#orria/k13-"]').first().click();await p.locator('#orForm').waitFor();
 await open('aurkibidea','.eg-jump');
 await p.fill('.eg-jump input','partitivo');await p.click('.eg-jump button');
 await p.locator('#orSearch').waitFor();
 await p.locator('#orHits a[href="#fitxa/partitiboa"]').waitFor();await size();
 await p.click('#orHits a[href="#fitxa/partitiboa"]');
 assert.match(await p.locator('.or-explain').innerText(),/15. araua/);
 await p.click('.or-explain a[href="#orria/u-partitiboa"]');await p.locator('#orForm').waitFor();
 assert.equal(await p.locator('#orForm fieldset').count(),6);
 await open('bilatu/q=19.12','#orHits a.or-card');
 assert.match(await p.locator('#orHits a.or-card').first().getAttribute('href'),/#orria\/k19-/);
 await p.locator('#orHits a.or-card').first().click();await p.locator('#orForm').waitFor();await size();
 await open('orriak/C1','.or-chapter');await size();
 await p.click('.ar-list summary');await size();
 await p.locator('.ar-cover .primary').click();await p.locator('#orForm').waitFor();
 const compose=p.locator('#orForm textarea').last();
 await compose.fill('Nire azalpena eta adibidea.');await p.reload();
 await p.locator('#orGrade').waitFor();
 assert.equal(await compose.inputValue(),'Nire azalpena eta adibidea.');
 await p.click('#orGrade');await p.locator('.or-model [data-seen]').click();
 await p.locator('.or-seen .or-note a[href^="#fitxa/"]').click();
 await p.locator('.ar-learn').waitFor();await size();
 console.log('HB_ARGITU decisions, jump to exact exercise, saved draft, self assessment and return OK');
 await open('orria/A1','#orGrade');await size();
 assert.equal(await p.locator('#orForm fieldset').count(),12);
 await p.check('#or0 input[value="Miren"]');await p.check('#or1 input[value="Miren"]');
 await p.reload();await p.locator('#orGrade').waitFor();assert(await p.isChecked('#or0 input[value="Miren"]'));
 const attempts=()=>p.evaluate(()=>JSON.parse(window.SustraiCloud.storage.getItem('sustrai-batu-v1')).stats.grammar.total);
 const before=await attempts();await p.click('#orGrade');
 await p.locator('#or0.or-right').waitFor();await p.locator('#or1.or-miss').waitFor();
 assert.equal(await attempts(),before+2);assert(await p.isDisabled('#orGrade'));
 await p.reload();await p.locator('#or0.or-right').waitFor();assert.equal(await attempts(),before+2);
 await p.click('[data-act=orRetry]');await p.check('#or1 input[value="Mirenek"]');
 await p.click('#orGrade');await p.locator('#or1.or-right').waitFor();
 assert.equal(await attempts(),before+3);assert.equal(await p.locator('#orForm .or-right').count(),2);
 await open('orria/k14b-1','#orForm textarea');await p.locator('#orForm textarea').first().fill('Neure bertsioa.');
 await p.click('#orGrade');await p.locator('[data-seen]').first().click();
 await p.locator('.or-seen').first().waitFor();assert.equal(await attempts(),before+3);
 await open('orria/egoera-A2','.or-passage');await size();
 for(const [i,s] of ['joaten','ditugu','tomaterik','ditugu'].entries())await p.check('#or'+i+' input[value="'+s+'"]');
 await p.fill('#or4 textarea','ogirik');await p.fill('#or5 textarea','Ez dut ogirik aurkitu.');
 await p.click('#orGrade');await p.locator('#or5.or-model').waitFor();
 assert.equal(await p.locator('.or-right').count(),5);
 assert.equal(await attempts(),before+8);assert.match(await p.locator('#orSummary').innerText(),/5 \/ 5/);
 console.log('HB_ORRIA 6 contextual pages, mixed input and transfer OK');
 console.log('HB_ORRIA search, source, book number, drafts, correction, retry and self review OK');
 // Everything after this point runs with a local, in-memory school.
 function fixture(){
  const profile={id:'mock',active:true,school:true,admin:true,cohort:'Astelehena',level:'A2',assignedAt:'new'};
  const list=[],bank=[];
  window.hbMock={list,bank,frames:0};
  window.WebSocket=class FakeWS{
   static OPEN=1;
   constructor(){this.readyState=1;this.bufferedAmount=0;setTimeout(()=>this.onopen?.(),25)}
   send(value){
    const body=JSON.parse(value);
    const emit=o=>this.onmessage?.({data:JSON.stringify(o)});
    if(body.setup)emit({setupComplete:{}});
    if(body.realtimeInput?.audio&&++window.hbMock.frames===1){
     emit({serverContent:{inputTranscription:{text:'Kaixo'}}});
     emit({serverContent:{outputTranscription:{text:'Zer moduz?'},modelTurn:{parts:[{inlineData:{mimeType:'audio/pcm;rate=24000',data:'AAABAA=='}}]},turnComplete:true}});
    }
   }
   close(){window.hbMock.ended=true}
  };
  window.SustraiCloud={ready:Promise.resolve(),headers:async h=>h,canSaveStories:()=>true,storage:sessionStorage,flush(){},profile:()=>profile,user:()=>({id:'mock'}),client:()=>({}),internal:()=>true,isAdmin:()=>true,
   student:async(action,b)=>{
    if(action==='schoolClassroom'){
    const panel=JSON.parse(sessionStorage.getItem('mock-panel')||'null')||{version:1,landing:'todo',expanded:false,steps:['exercise','read','write']};
    if(b.op==='panelRead')return {data:{panel}};
    if(b.op==='panelSave'){
     const changed={...b,version:panel.version+1};
     sessionStorage.setItem('mock-panel',JSON.stringify(changed));return {data:{panel:changed}};
    }
    return {data:{teacher:true,manager:true,list:[],people:[{id:'one',group:null,level:'B1',name:'Ane'}],panel}};
   }
   if(action==='schoolList')return {data:{list}};
    if(action==='schoolBank')return {data:{list:bank}};
    if(action==='schoolCreate'){list.push({id:'synthetic',name:b.username,username:b.username,level:b.level,cohort:b.cohort,active:true});return {data:{id:'synthetic'}}}
    if(action==='schoolTeacher'){list[0].teaching_cohort=b.teaching;return {data:{ok:true}}}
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
 await p.fill('[name=teaching]','Gorria');
 p.once('dialog',d=>d.accept());await p.click('[data-op=Teacher] [type=submit]');
 await p.locator('[data-do=revoke]').waitFor();await size();
 assert.equal(await p.locator('#hbRoster b').innerText(),'Irakaslea');
 p.once('dialog',d=>d.accept());await p.click('[data-do=revoke]');
 await p.locator('[data-op=Assign]').waitFor();
 assert.equal(await p.locator('#hbRoster b').innerText(),'B2');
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
 await p.goto(origin+'/#home');await p.locator('#clRoom .desk-heading').waitFor();
 assert((await p.locator('#settings .level').innerText()).includes('A2'));
 await p.click('a[href="#ikasgela/panela"]');await p.locator('.desk-editor').waitFor();await size();
 for(const value of ['exercise','read','write'])await p.uncheck('.desk-editor input[value='+value+']');
 assert(await p.locator('.desk-editor button[type=submit]').isDisabled());
 await p.check('.desk-editor [value=listen]');await p.check('.desk-editor [value=all]');await p.check('.desk-editor [name=expanded]');
 await p.click('.desk-editor button[type=submit]');await p.click('a[href="#ikasgela/plan"]');
 await p.locator('#clBuild').waitFor();assert.equal(await p.locator('#clTasks summary').count(),1);
 assert.match(await p.locator('#clTasks summary').innerText(),/Entzun eta idatzi/);
 assert(await p.locator('#clLibrary[open]').isVisible());await size();
 await p.click('[data-pick=write]');await p.click('[data-gela=add]');
 assert.equal(await p.locator('#clTasks summary').count(),2);
 console.log('HB_DESK shared defaults, preview, empty selection, new plan and manual override OK');
 await open('eguna','.hero');
 await p.route('**/api/elkarrizketa',r=>r.fulfill({json:r.request().method()==='GET'?{ready:true}:{token:'synthetic',setup:{model:'mock'}}}));
 await open('berbetan','#lvPick');await p.click('#lvStart');
 await p.locator('#lvText').getByText('Zer moduz?').waitFor({timeout:8000});
 await p.click('#lvMute');await p.click('#lvEnd');await p.waitForFunction(()=>window.hbMock.ended);
 assert.equal(await p.locator('#lvMute').isVisible(),false);
 console.log('HB_LIVE synthetic microphone, PCM streaming, caption, playback, mute and end OK');
 console.log('HB_SCHOOL_UI mock create, group, level, password, report, editor and placement OK');
 await firstClassChecks(p,origin,size);
}

export async function firstClassChecks(p,origin,size){
 function teacherFixture(){
  const profile={active:true,schoolTeacher:true,teacher:false,school:false};
  const people=['B1','C1'].map((level,i)=>({id:'stu'+i,level,group:null,cohort:'Taldea',name:['Ane','Iker'][i]}));
  window.SustraiCloud={ready:Promise.resolve(),canSaveStories:()=>true,user:()=>({id:'teach'}),profile:()=>profile,studyKeys:()=>[],storage:sessionStorage,flush(){},internal:()=>true,client:()=>({}),isAdmin:()=>false,
   student:async(action,b)=>{
    if(action==='schoolClassroom'&&b.side==='teacher'&&b.op==='list')return {data:{teacher:true,teaching:'Taldea',manager:false,list:[],people}};
    throw Error('Unexpected request');
   }};
 }
 await p.route('**/auth.js*',r=>r.fulfill({contentType:'application/javascript',body:'('+teacherFixture.toString()+')()'}));
 await p.goto(origin+'/admin/',{waitUntil:'domcontentloaded'});
 await p.locator('.cl-roster[open]').waitFor();
 assert.equal(new URL(p.url()).hash,'#ikasgela/irakaslea');
 assert.equal(await p.locator('.cl-pupil').count(),2);
 assert.equal(await p.locator('#clRoom a[href^="/admin"]').count(),0);
 await size();
 await p.locator('.cl-pupil').last().click();
 await p.locator('#clBuild').waitFor();
 assert.match(await p.locator('#clTarget option:checked').innerText(),/Iker/);
 assert.equal(await p.locator('#clLevel').inputValue(),'C1');
 await p.goto(origin+'/#ikasgela/plan-unknown');
 await p.getByText('Ikaslea ez dago taldean').waitFor();
 assert.equal(await p.locator('#clBuild').count(),0);
 await p.goto(origin+'/#home');
 await p.locator('#clOverview a[href="#ikasgela/plan"]').click();
 await p.locator('#clTarget').selectOption({index:2});
 assert.match(await p.locator('#clTarget option:checked').innerText(),/Taldea/);
 console.log('HB_FIRST_CLASS redirect, roster, personal plan, stale link, group plan OK');
}
