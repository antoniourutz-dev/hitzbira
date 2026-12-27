// Pure checks shared with the in-memory classroom demonstration.
const validId=s=>typeof s==='string'&&/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/.test(s);
const field=(s,max,min=1)=>typeof s==='string'&&!s.includes('\0')&&s.length<=max&&s.trim().length>=min;
const invalid={error:'invalid'},denied={error:'denied'},changed={error:'changed'};
const levels=['A1','A2','B1','B2','C1','C2'];
function day(now){
 const parts=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Madrid',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(now);
 return ['year','month','day'].map(k=>parts.find(p=>p.type===k).value).join('-');
}
const dueOK=(s,today)=>typeof s==='string'&&/^20\d\d-\d\d-\d\d$/.test(s)&&s>=today&&Number.isFinite(Date.parse(s))&&new Date(s).toISOString().slice(0,10)===s;
export function clean(t,today){
 if(!t||!['exercise','read','write','custom'].includes(t.kind)||!field(t.title,140,2)||!field(t.brief,6000,4)||!field(t.goal,600,2)||!dueOK(t.due,today))return null;
 const lesson=t.lesson||'';
 if(typeof lesson!=='string'||!/^[\w-]{0,100}$/.test(lesson))return null;
 const items=[];
 if(t.kind==='exercise'){
  if(!Array.isArray(t.items)||!t.items.length||t.items.length>5)return null;
  for(const q of t.items){
   if(!field(q?.prompt,500)||!field(q.key,180)||!field(q.why,600))return null;
   items.push({prompt:q.prompt.trim(),key:q.key.trim(),why:q.why.trim()});
  }
 }
 return {kind:t.kind,title:t.title.trim(),brief:t.brief.trim(),goal:t.goal.trim(),due:t.due,lesson,items};
}
export function studentView(row){
 const {teacher_id,items,...rest}=row;
 return {...rest,items:items.map(({prompt})=>({prompt}))};
}
const normalize=s=>s.normalize('NFC').trim().toLowerCase().replace(/\s+/g,' ');
export function transition(row,b,staff,now=new Date()){
 const today=day(now),time=now.toISOString(),attempts=[...row.attempts],last=attempts.at(-1);
 const version=row.version+1;
 if(row.version!==b.version)return changed;
 if(b.op==='extend'&&staff&&['open','revise'].includes(row.state)){
  return dueOK(b.due,today)&&b.due>row.due?{due:b.due,version}:invalid;
 }
 if(b.op==='submit'&&!staff&&['open','revise'].includes(row.state)){
  if(attempts.length>=30||!field(b.body,16000)||!Array.isArray(b.answers)||b.answers.length!==row.items.length||!b.answers.every(v=>field(v,180)))return invalid;
  const body=b.body.trim();
  if(last&&last.body===body&&last.answers.every((v,i)=>normalize(v.value)===normalize(b.answers[i])))return {error:'same'};
  const answers=row.items.map((q,i)=>({value:b.answers[i].trim(),key:q.key,why:q.why,correct:q.key.split('/').some(v=>normalize(v)===normalize(b.answers[i]))}));
  attempts.push({body,answers,time,due:row.due,late:today>row.due});
  return {version,attempts,submitted_at:time,state:'sent'};
 }
 if(b.op==='review'&&staff&&row.state==='sent'&&last&&!last.feedback){
  if(!['done','revise'].includes(b.verdict)||!field(b.strength,900,2)||!field(b.note,2600,3)||!field(b.next,1000,3))return invalid;
  if(b.verdict==='revise'&&(!dueOK(b.due,today)||attempts.length===30))return invalid;
  const quote=b.quote??'';
  if(typeof quote!=='string'||quote.length>400||!last.body.includes(quote))return invalid;
  const feedback={time,verdict:b.verdict,strength:b.strength.trim(),note:b.note.trim(),next:b.next.trim(),quote};
  if(b.verdict==='revise')feedback.due=b.due;
  attempts[attempts.length-1]={...last,feedback};
  return {version,attempts,state:b.verdict,due:feedback.due||row.due};
 }
 return denied;
}
export {day,field,levels,validId,invalid,denied,changed};
