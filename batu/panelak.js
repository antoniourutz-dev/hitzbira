'use strict';
// A single set of names for the teacher's plan, exercise picker and centre defaults.
const HBDesk=(()=>{
 const blocks={exercise:['Gramatika','practice',0],read:['Irakurmena','book',1],write:['Idazmena','edit',2],listen:['Entzumena','ear',3]};
 const baseline={landing:'todo',steps:['exercise','read','write'],expanded:false};
 const valid=p=>p&&['todo','all'].includes(p.landing)&&Array.isArray(p.steps)&&p.steps.length&&p.steps.every(k=>Object.hasOwn(blocks,k))&&typeof p.expanded==='boolean';
 const kind=t=>t.kind==='custom'&&/^ahots-/.test(t.lesson||'')?'listen':t.kind;
 function illustration(staff){
  return '<svg class="desk-art" viewBox="0 0 220 160" aria-hidden="true" fill="none">'+
   '<path d="M22 133C-13 68 64 7 125 15c68 9 83 63 67 104-15 39-149 53-170 14Z" fill="#ffffff14"/>'+
   '<g transform="rotate(-10 110 80)"><rect x="48" y="23" width="104" height="128" rx="9" fill="#002b2c" opacity=".34"/><rect x="48" y="17" width="104" height="128" rx="9" fill="#a2dacc"/><rect x="54" y="12" width="104" height="128" rx="9" fill="#fffaf0"/>'+
   '<path stroke="#166359" stroke-width="5" stroke-linecap="round" d="M72 34h40"/><path stroke="#b8d5ca" stroke-width="4" stroke-linecap="round" d="M89 58h49M89 81h38M89 104h47M89 113h31"/>'+
   '<path stroke="#218472" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" d="m69 57 4 4 8-10m-12 30 4 4 8-10"/><rect x="69" y="99" rx="2" width="11" height="11" stroke="#81b5a5" stroke-width="2.5"/></g>'+
   '<g transform="rotate(32 154 84)"><rect x="145" y="25" width="18" height="99" fill="#ffbe58"/><path d="M156 25h7v99h-7z" fill="#e98749"/><path d="m145 124 9 19 9-19" fill="#f8d7a4"/><path d="m151 136 3 7 3-7" fill="#153e3b"/><rect x="145" y="14" width="18" height="16" rx="4" fill="#ff8f75"/><path d="M145 31h18" stroke="#fbf8de" stroke-width="7"/></g>'+
   (staff?'<circle cx="174" cy="116" r="23" fill="#ffdf92"/><path d="m163 116 8 8 15-17" stroke="#155c4b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>':'<path d="m34 34 4 12 12 4-12 4-4 12-4-12-12-4 12-4Z" fill="#ffda82"/>')+'</svg>';
 }
 function settings({room,request,I,active,say}){
  room.innerHTML='<div class="cl-bar"><a class="cl-link" href="#ikasgela/irakaslea">← Ikasgela</a><a class="cl-link" href="/admin/">Kudeaketa</a></div><div id="deskEdit" role="status">Kargatzen…</div>';
  const spot=room.querySelector('#deskEdit');
  async function load(){
   const {panel:p}=await request({op:'panelRead'},true);
   if(!active())return;
   room.setAttribute('aria-busy','false');
   if(!valid(p)||!p.version){
    spot.innerHTML='<p>Ezin dira ezarpenak ireki. Egiaztatu konexioa eta administratzailearen kontua.</p><button class="cl-alt">Saiatu berriro</button>';
    spot.querySelector('button').onclick=load;return;
   }
   spot.removeAttribute('role');
   const choices=[['todo','Zuzentzekoak lehenik'],['all','Ataza guztiak']];
   const select=(key,label,name,radio=false)=>'<label class="desk-option"><input type="'+(radio?'radio':'checkbox')+'" name="'+name+'" value="'+key+'">'+label+'</label>';
   spot.innerHTML='<div class="cl-heading"><div><small>KUDEAKETA</small><h1>Irakasleen panela</h1><p>Irakasle guztientzako hasierako aukerak. Ez dira aldatuko lehengo planak, zirriborroak edo sarbideak.</p></div></div>'+
   '<form class="desk-editor"><div class="cl-box"><fieldset><legend>Zer ikusiko dute sartzean?</legend>'+choices.map(([k,t])=>select(k,t,'landing',true)).join('')+'</fieldset>'+
   '<fieldset><legend>Zer sartu mailako planean?</legend><p>Gutxienez bat aukeratu. Irakasleak plana moldatu ahal izango du.</p><div class="desk-options">'+Object.entries(blocks).map(([k,[t,icon]])=>select(k,I(icon,19)+t,'steps')).join('')+'</div></fieldset>'+
   select('yes','Ireki ariketa-bankua hasieratik','expanded')+'</div><aside><section class="cl-box"><small>AURREBISTA · IRAKASLEA</small><h2 id="deskFirst"></h2><ol id="deskPlan"></ol><p id="deskBank"></p><button type="submit" class="cl-btn">Gorde aldaketak</button><p id="deskNote" role="status"></p></section></aside></form>';
   const form=spot.querySelector('form'),note=spot.querySelector('#deskNote'),save=form.querySelector('button');
   form.elements.landing.value=p.landing;
   for(const box of form.querySelectorAll('[name=steps]'))box.checked=p.steps.includes(box.value);
   form.elements.expanded.checked=p.expanded;
   function preview(){
    const landing=form.elements.landing.value,steps=new FormData(form).getAll('steps'),expanded=form.elements.expanded.checked;
    spot.querySelector('#deskFirst').textContent=choices.find(c=>c[0]===landing)[1];
    spot.querySelector('#deskPlan').innerHTML=steps.map(k=>'<li>'+blocks[k][0]+'</li>').join('');
    spot.querySelector('#deskBank').textContent=expanded?'Ariketa-bankua irekita':'Ariketa-bankua tolestuta';
    note.textContent=steps.length?'':'Hautatu jarduera bat gutxienez.';
    save.disabled=!steps.length;
    return {landing,steps,expanded,version:p.version};
   }
   preview();form.onchange=preview;
   form.onsubmit=async e=>{
    e.preventDefault();if(save.disabled)return;
    const value=preview();if(!value.steps.length)return;
    const controls=form.querySelectorAll('input,button');controls.forEach(b=>b.disabled=true);
    note.textContent='Gordetzen…';
    const result=await request({op:'panelSave',...value},true);
    if(!active())return;
    if(result.error==='changed'){
     note.textContent='Beste norbaitek aldatu du panela. ';
     const refresh=document.createElement('button');refresh.className='cl-alt';refresh.type='button';refresh.textContent='Kargatu azken bertsioa';refresh.onclick=load;note.append(refresh);return;
    }
    controls.forEach(b=>b.disabled=false);
    if(!result.panel){note.textContent='Ezin izan da gorde. Egiaztatu konexioa eta saiatu berriro.';return}
    say('Irakasleen panela eguneratu da.');location.hash='#ikasgela/irakaslea';
   };
  }
  load();
 }
 return {settings,illustration,blocks,kind,config:p=>valid(p)?p:baseline};
})();
