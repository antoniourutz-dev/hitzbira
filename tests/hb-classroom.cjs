const assert=require('node:assert/strict');
const fs=require('node:fs');
const dir='../supabase/functions/hb-student-session/';
const code=['esaldiak','zubiak','entzunbidea','ikasgela'].map(f=>fs.readFileSync('batu/'+f+'.js','utf8')).join('\n');
const bank=Function(code+';return HBClassBank;')();
(async()=>{
 const {classroom}=await import(dir+'classroom.js');
 const {clean,day,levels}=await import(dir+'workflow.js');
 const id=()=>crypto.randomUUID(),staff={id:id(),manager:true},p={id:id()},other={id:id()},teacher={id:id(),teacher:true},group=id();
 assert.equal(day(new Date('2027-01-02T23:15:00Z')),'2027-01-03');
 assert.equal(day(new Date('2027-07-02T22:15:00Z')),'2027-07-03');
 for(const level of levels){
  const blocks=bank(level);assert.equal(blocks.length,27);
  for(const t of blocks)assert(clean({...t,due:'2099-12-26'},'2026-12-26'),t.title);
 }
 const rows=[],tables={hb_classroom_panel:[{id:1,landing:"todo",steps:["exercise","read","write"],expanded:false,version:1}],hb_classwork:rows,hb_school_roster:[{user_id:staff.id,manager:true},{user_id:other.id,legacy:true}],hb_registered_accounts:[{user_id:p.id,enabled:true,username:'Ane'}],sr_groups:[{id:group,name:'B2',teacher_id:teacher.id,archived:false}],sr_group_members:[{user_id:p.id,group_id:group}],sr_app_profiles:[p,other,staff,teacher].map((a,i)=>({display_name:'profile'+i,user_id:a.id,active:true}))};
 const admin=async(path,method,body)=>{
  const u=new URL(path,'https://example.test'),table=u.pathname.split('/').pop();
  let selected=tables[table];assert(selected);
  for(const [k,v] of u.searchParams){
   if(v.startsWith('eq.'))selected=selected.filter(r=>String(r[k])===v.slice(3));
   if(v.startsWith('in.'))selected=selected.filter(r=>v.slice(4,-1).split(',').includes(r[k]));
  }
  if(method==='POST'){
   assert.equal(table,'hb_classwork');
   for(const t of body)rows.push({...structuredClone(t),id:id(),state:'open',version:1,attempts:[]});return;
  }
  if(method==='PATCH')selected.forEach(t=>Object.assign(t,body));
  const select=u.searchParams.get('select');
  return structuredClone(select?selected.map(t=>Object.fromEntries(select.split(',').map(key=>[key,t[key]]))):selected);
 };
 const api=(user,data,side='student')=>classroom({admin,params:o=>new URLSearchParams(o).toString()}, {...data,side},user);
 const teach=(b,user=staff)=>api(user,b,'teacher');
 const tutor={id:id(),teaching:'Itsasoa'};
 tables.hb_school_roster.push({user_id:p.id,cohort:'Itsasoa',level:'C1'});
 assert.deepEqual((await teach({op:'list'},tutor)).people.map(x=>x.id),[p.id]);
 assert.equal((await teach({op:'list'},{...tutor,teaching:'Other'})).people.length,0);
 assert.equal((await teach({op:'list',teaching:'Itsasoa'},{id:tutor.id})).error,'denied');
 assert.equal((await teach({op:'panelRead'},tutor)).error,'denied');
 const panel={op:'panelSave',steps:['listen','write'],landing:'all',expanded:true,version:1};
 for(const actor of [p,teacher]){
  assert.equal((await teach({...panel,manager:true},actor)).error,'denied');
  assert.equal((await teach({op:'panelRead'},actor)).error,'denied');
 }
 assert.equal((await api(staff,panel)).error,'denied');
 assert.equal((await teach({op:'panelRead'})).panel.version,1);
 for(const args of [{steps:[]},{steps:['read','read']},{steps:['unknown']},{landing:'hidden'},{expanded:1},{version:0}])
  assert.equal((await teach({...panel,...args})).error,'invalid');
 assert.equal((await teach(panel)).panel.version,2);
 assert.equal((await teach(panel)).error,'changed');
 assert.deepEqual((await teach({op:'list'},teacher)).panel.steps,panel.steps);
 assert(!('panel' in await api(p,{op:'list'})));
 const plan={op:'assign',batch:id(),level:'C1',plan:'Proba',targets:[{id:p.id,group:null},{id:other.id,group:null}],tasks:bank('C1').slice(0,3).map(t=>({...t,due:'2099-12-25'}))};
 assert.equal((await teach(plan,tutor)).error,'denied');
 assert.equal((await teach(plan,p)).error,'denied');
 assert.equal((await teach(plan,teacher)).error,'denied');
 assert.equal((await teach({...plan,targets:[{id:staff.id,group:null}]})).error,'denied');
 assert.equal((await teach({...plan,tasks:[{...plan.tasks[0],due:'2099-02-29'}]})).error,'invalid');
 assert.equal(rows.length,0);
 assert.equal((await teach(plan)).count,6);assert((await teach(plan)).repeat);assert.equal(rows.length,6);
 const list=(await api(p,{op:'list'})).list;assert.equal(list.length,3);assert(!list[0].teacher_id&&!list[0].items);
 const open={op:'open',id:rows[0].id};
 assert.equal((await api(other,open)).error,'denied');
 assert.equal((await teach(open,teacher)).error,'denied');
 const first=(await api(p,open)).row;
 assert(!first.items[0].key&&!first.items[0].why);
 const submit={...open,op:'submit',body:'Han omen dago.',answers:['ei','ote'],version:1};
 assert.equal((await teach(submit)).error,'denied');
 assert.equal((await api(other,submit)).error,'denied');
 rows[0].due='2020-02-03';
 const sent=(await api(p,submit)).row;
 assert(sent.attempts[0].late&&sent.attempts[0].answers[0].correct&&!sent.attempts[0].answers[1].correct);
 assert.equal((await api(p,submit)).error,'changed');
 const review={...open,op:'review',strength:'Ongi',note:'Bigarrena begiratu.',quote:'omen',next:'Hobetu.',verdict:'revise',due:'2099-12-26',version:2};
 assert.equal((await api(p,review)).error,'denied');
 assert.equal((await teach({...review,quote:'asmatua'})).error,'invalid');
 assert.equal((await teach(review)).row.state,'revise');
 assert.equal((await teach(review)).error,'changed');
 assert.equal((await api(p,{...submit,version:3})).error,'same');
 assert.equal((await teach({...open,op:'extend',due:'2099-12-29',version:3})).row.version,4);
 assert.equal((await api(p,{...submit,answers:['omen','ei'],version:4})).row.state,'sent');
 const final=(await teach({...review,verdict:'done',version:5})).row;
 assert.equal(final.state,'done');assert.equal(final.attempts.length,2);
 assert.equal(final.attempts[0].feedback.verdict,'revise');
 assert.equal((await api(p,{...submit,version:6})).error,'denied');
 const small={...plan,batch:id(),targets:[{id:p.id,group}]};
 assert.equal((await teach(small,teacher)).count,3);
 assert.equal((await api(p,{op:'list'})).list.length,6);
 tables.sr_groups[0].archived=true;
 assert.equal((await api(p,{op:'list'})).list.length,3);
 assert.equal((await teach({op:'open',id:rows.at(-1).id},teacher)).error,'denied');
 console.log('HB_CLASSROOM 6 levels, 162 activities, targeted plans, ownership, deadlines, drafts, conflicts, revision, archive OK');
})().catch(err=>{console.error(err);process.exit(1)});
