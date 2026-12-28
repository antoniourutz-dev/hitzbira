import {clean,studentView,transition,day,field,levels,validId,invalid,denied,changed} from './workflow.js';
// The gateway supplies the verified identity and roles. No client can choose its own role.
const meta='id,student_id,group_id,batch,step,plan,level,kind,lesson,title,due,state,version,submitted_at,created_at';
const table='/rest/v1/hb_classwork?';
export async function classroom({admin,params},b,actor){
 const id=actor.id;
 if(!validId(id))return denied;
 const staff=b.side==='teacher';
 if(staff&&!actor.manager&&!actor.teacher&&!actor.teaching)return denied;
 const get=(name,filters)=>admin('/rest/v1/'+name+'?'+params(filters));
 // Presentation defaults have no effect on access, assignment validation or submitted work.
 const panel=async()=> (await get('hb_classroom_panel',{id:'eq.1',select:'landing,steps,expanded,version'}))[0];
 if(b.op==='panelSave'||b.op==='panelRead'){
  if(!staff||actor.manager!==true)return denied;
  if(b.op==='panelRead')return {panel:await panel()};
  const {landing,steps,expanded,version}=b;
  if(!['todo','all'].includes(landing)||typeof expanded!=='boolean'||!Number.isSafeInteger(version)||version<1||version>=2147483647||
     !Array.isArray(steps)||!steps.length||steps.length>4||new Set(steps).size!==steps.length||
     !steps.every(k=>['exercise','read','write','listen'].includes(k)))return invalid;
  const path='/rest/v1/hb_classroom_panel?'+params({id:'eq.1',version:'eq.'+version});
  const [saved]=await admin(path,'PATCH',{landing,steps,expanded,version:version+1},'return=representation');
  return saved?{panel:saved}:changed;
 }
 async function all(name,select,order,filters={}){
  const rows=[];
  for(let offset=0;;offset+=500){
   const part=await get(name,{select,order,...filters,limit:500,offset});
   rows.push(...part);if(part.length<500)return rows;
  }
 }
 // School managers use the same enrolled set as the management panel.
 // Workshop teachers only see members of their own active groups.
 async function audience(){
  const result=[];
  if(actor.manager||actor.teaching){
   const [accounts,roles,profiles]=await Promise.all([
    all('hb_registered_accounts','user_id,username','user_id',{enabled:'eq.true'}),
    all('hb_school_roster','user_id,manager,legacy,cohort,level,teaching_cohort','user_id'),
    all('sr_app_profiles','user_id,display_name,active','user_id')
   ]);
   const byId=new Map(roles.map(v=>[v.user_id,v])),names=new Map(profiles.map(v=>[v.user_id,v]));
   const users=new Map(accounts.map(v=>[v.user_id,v.username]));
   for(const r of roles)if(r.legacy&&names.has(r.user_id))users.set(r.user_id,'');
   for(const [uid,name] of users){
    const r=byId.get(uid),p=names.get(uid);
    if(!actor.manager&&(r?.cohort!==actor.teaching||r.teaching_cohort))continue;
    if(uid!==id&&!r?.manager&&p?.active!==false)result.push({id:uid,name:p?.display_name||name||'Ikaslea',group:null,cohort:r?.cohort||'',level:r?.level||''});
   }
   if(!actor.teacher)return result;
  }
  const groups=await all('sr_groups','id,name','id',{teacher_id:'eq.'+id,archived:'eq.false'});
  for(const g of groups){
   const members=await all('sr_group_members','user_id','user_id',{group_id:'eq.'+g.id});
   for(let i=0;i<members.length;i+=75){
    const users=await get('sr_app_profiles',{user_id:'in.('+members.slice(i,i+75).map(m=>m.user_id).join(',')+')',active:'eq.true',select:'user_id,display_name'});
    for(const u of users)if(u.user_id!==id)result.push({id:u.user_id,name:u.display_name||'Ikaslea',group:g.id,cohort:g.name,level:''});
   }
  }
  return result;
 }
 const owner=staff?{teacher_id:'eq.'+id}:{student_id:'eq.'+id};
 const [people,defaults]=await Promise.all([staff?audience():[],staff&&b.op==='list'?panel().catch(()=>null):null]);
 const allowed=new Set(people.map(p=>p.id+':'+(p.group||'')));
 let memberships;
 if(!staff&&!actor.internal){
  const joined=await all('sr_group_members','group_id','group_id',{user_id:'eq.'+id});
  memberships=new Map();
  for(let i=0;i<joined.length;i+=75){
   const current=await get('sr_groups',{select:'id,teacher_id',archived:'eq.false',id:'in.('+joined.slice(i,i+75).map(m=>m.group_id).join(',')+')'});
   for(const g of current)memberships.set(g.id,g.teacher_id);
  }
 }
 const visible=row=>staff?allowed.has(row.student_id+':'+(row.group_id||'')):
  !row.group_id||memberships?.get(row.group_id)===row.teacher_id;
 if(b.op==='list'){
  const list=(await all('hb_classwork',meta+',teacher_id','due,step,id',owner)).filter(visible);
  if(!staff){
   const ids=[...new Set(list.map(r=>r.teacher_id))],names=new Map();
   for(let i=0;i<ids.length;i+=75){
    const labels=await get('sr_app_profiles',{user_id:'in.('+ids.slice(i,i+75).join(',')+')',select:'user_id,display_name'});
    for(const n of labels)names.set(n.user_id,n.display_name);
   }
   for(const r of list){r.author=names.get(r.teacher_id)||'Irakaslea';delete r.teacher_id}
  }
  return {list,people,teacher:!!(actor.teacher||actor.manager||actor.teaching),teaching:staff?actor.teaching:undefined,manager:!!actor.manager,...(defaults?{panel:defaults}:{})};
 }
 if(b.op==='assign'&&staff){
  const targets=b.targets;
  if(!validId(b.batch)||!field(b.plan,120,2)||!levels.includes(b.level)||!Array.isArray(targets)||!targets.length||targets.length>100||
     !Array.isArray(b.tasks)||!b.tasks.length||b.tasks.length>12||b.tasks.length*targets.length>500)return invalid;
  if(new Set(targets.map(p=>p?.id)).size!==targets.length)return invalid;
  const tasks=b.tasks.map(t=>clean(t,day(new Date())));
  if(tasks.some(t=>!t))return invalid;
  const rows=[];
  for(const target of targets){
   if(!validId(target?.id)||(target.group!==null&&!validId(target.group))||!allowed.has(target.id+':'+(target.group||'')))return denied;
   tasks.forEach((t,i)=>rows.push({...t,step:i+1,batch:b.batch,level:b.level,plan:b.plan.trim(),teacher_id:id,student_id:target.id,group_id:target.group}));
  }
  // One atomic multi-row insert. Repeating the same batch cannot duplicate the tasks.
  const existing=await get('hb_classwork',{...owner,batch:'eq.'+b.batch,select:'id',limit:1});
  if(existing.length)return {ok:true,repeat:true};
  await admin(table,'POST',rows,'return=minimal');
  return {ok:true,count:rows.length};
 }
 if(!validId(b.id))return invalid;
 const [row]=await get('hb_classwork',{...owner,id:'eq.'+b.id});
 if(!row||!visible(row))return denied;
 if(b.op==='open')return {row:staff?row:studentView(row)};
 const patch=transition(row,b,staff);
 if(patch.error)return patch;
 const rows=await admin(table+params({...owner,id:'eq.'+b.id,version:'eq.'+row.version,state:'eq.'+row.state}),'PATCH',patch,'return=representation');
 return rows?.[0]?{row:staff?rows[0]:studentView(rows[0])}:changed;
}
