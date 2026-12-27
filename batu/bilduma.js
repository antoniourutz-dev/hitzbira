'use strict';
// HitzBira's own uncompressed ZIP format. No extraction, network requests or persisted file handles.
async function HBReadCollection(file){
 const check=ok=>{if(!ok)throw Error('format')};
 const str=(s,max=600)=>typeof s==='string'&&s.trim().length>0&&s.length<=max;
 const text=new TextDecoder('utf-8',{fatal:true});
 let pos=0;
 async function take(name,max,type){
  const block=await file.slice(pos,pos+128).arrayBuffer(),h=new DataView(block);
  check(block.byteLength>=30&&h.getUint32(0,true)===0x04034b50&&h.getUint16(8,true)===0&&!(h.getUint16(6,true)&9));
  const size=h.getUint32(18,true),len=h.getUint16(26,true);
  check(size>0&&size<=max&&size===h.getUint32(22,true)&&len===name.length&&text.decode(new Uint8Array(block,30,len))===name);
  pos+=30+len+h.getUint16(28,true);
  check(pos+size<=file.size);
  const piece=file.slice(pos,pos+size,type);pos+=size;return piece;
 }
 const meta=JSON.parse(text.decode(await (await take('hitzbira.json',4000000,'application/json')).arrayBuffer()));
 check(meta.format==='HB-ulermena-1'&&Array.isArray(meta.tracks)&&meta.tracks.length&&meta.tracks.length<=500);
 const ids=new Set();
 for(const t of meta.tracks){
  check(str(t.id,40)&&/^[a-z0-9-]+$/.test(t.id)&&!ids.has(t.id));ids.add(t.id);
  check(str(t.title,200)&&str(t.day,30)&&str(t.type,60)&&Number.isFinite(t.duration)&&t.duration>0&&t.duration<7200);
  check(Array.isArray(t.qs)&&t.qs.length&&t.qs.length<=15&&Array.isArray(t.cues)&&t.cues.length<600);
  // Two voices can share the same second. Give both lines one playback interval.
  const grouped=[];
  for(const [stamp,line] of t.cues){
   const prev=grouped.at(-1);
   check(Number.isFinite(stamp)&&stamp>=(prev?.[0]??0)&&stamp<t.duration&&str(line,2000));
   if(prev?.[0]===stamp)prev[1]+=' — '+line;
   else grouped.push([stamp,line]);
  }
  t.cues=grouped;
  const open=t.qs[0][2]===-1;
  t.questions=t.qs.map(([prompt,options,answer,why,start,stop])=>{
   check(str(prompt)&&str(why,1500)&&Array.isArray(options)&&options.every(x=>str(x))&&(open?answer===-1&&!options.length:options.length===3&&[0,1,2].includes(answer)));
   check(Number.isFinite(start)&&Number.isFinite(stop)&&start>=0&&start<stop&&stop<=t.duration);
   return {prompt,options,answer,why,start,stop};
  });
  // Only the local media blob is ever used for playback. Ignore any embedded links.
  t.search=[t.title,t.day,...t.cues.map(c=>c[1]),...t.questions.map(q=>q.prompt)].join(' ').toLowerCase();
  t.file=await take(t.id+'.mp3',48000000,'audio/mpeg');
 }
 return meta.tracks;
}
// This optional local flag is deliberately outside the synchronised study namespace.
// One bit per track. Neither text, marks, file paths nor titles are stored.
async function HBCompletion(tracks,owner,storage){
 const tag=JSON.stringify([owner||null,tracks.map(t=>[t.id,t.day,t.title,t.qs])]);
 const bytes=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(tag));
 const key='hb-listened-1-'+Array.from(new Uint8Array(bytes),b=>b.toString(16).padStart(2,'0')).join('');
 function read(){
  const value=storage.getItem(key);
  return value?.length===tracks.length&&/^[01]+$/.test(value)?value:null;
 }
 function save(session,optIn=false){
  const old=read();
  if(old===null&&!optIn)return;
  const bits=tracks.map((t,i)=>session.has('done-'+t.id)||old?.[i]==='1'?'1':'0').join('');
  storage.setItem(key,bits);
  if(read()!==bits)throw Error('storage');
 }
 return {read,save,forget(){storage.removeItem(key);if(read()!==null)throw Error('storage')}};
}
function HBPrivateAudio({show,root,esc,link,back,run,go,cloud,say}){
 let tracks=[],url='',term='',kind='',pending=false;
 let memory=null;
 const session=new Map(),owner=cloud?.user()?.id;
 const fmt=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
 function release(){if(url)URL.revokeObjectURL(url);url=''}
 function reset(){release();tracks=[];session.clear();term=kind='';pending=false;memory=null}
 function remember(){
  try{memory?.save(session)}catch{say('Ezin izan da aurrerapena gailuan gorde.')}
 }
 function page(id){
  if(cloud?.user()?.id!==owner)reset();
  const t=tracks.find(v=>v.id===id);
  if(t){
   url=URL.createObjectURL(t.file);
   const options=filtered(),next=options[options.indexOf(t)+1];
   return run({id:t.id,title:t.title,kind:'audio',level:'C1',questions:t.questions,source:url,local:true,session,cues:t.cues,remember,
    after:next?'#bilduma/'+next.id:'',strategy:'Irakurri galderak. Entzun bi aldiz. Amaitzean, alderatu zure erantzunak eta entzun pasarteak berriro.'},'#bilduma/'+t.id);
  }
  show(back('listen','Entzumena')+'<section class="hb-collection"><div class="eyebrow">C1 · ERABILERA PERTSONALA</div><h1>Nire entzunaldiak</h1>'+
   (!tracks.length?'<div class="paper hb-import"><h2>Ireki zure bilduma</h2><p>Aukeratu HitzBiraren entzumeneko ZIP fitxategia, deskonprimatu gabe. Grabazioak eta erantzunak fitxa honetan bakarrik erabiliko dira. Ez dira zerbitzarira igoko.</p><label class="primary" for="hbFile">ZIP fitxategia aukeratu</label><input id="hbFile" type="file" accept=".zip,application/zip"><p role="status" id="hbFileStatus"></p></div><p>Ez duzu bildumarik? '+link('#listen/C1','Entzun C1eko saio irekiak','back')+'</p>':
   '<p>'+tracks.length+' audio · '+tracks.reduce((n,x)=>n+x.questions.length,0)+' galdera · Erantzunak fitxa honetan bakarrik daude. Berriz kargatzean, ireki ZIPa berriro.</p><div class="hb-filters"><input type="search" aria-label="Bilatu entzungaia" placeholder="Bilatu gaia, hitza edo eguna…" id="hbFind"><select id="hbKind" aria-label="Entzungai mota"><option value="">Mota guztiak</option>'+[...new Set(tracks.map(x=>x.type))].map(x=>'<option>'+esc(x)+'</option>').join('')+'</select><button class="soft tiny" id="hbLeft">Egitekoak</button><button class="plain tiny" id="hbClose">Itxi bilduma</button></div><p id="hbFound" role="status"></p><div class="grid list" id="hbTracks"></div>')+'</section>');
  const get=id=>root.querySelector('#hb'+id);
  if(!tracks.length){
   const input=get('File'),note=get('FileStatus');
   input.onchange=async()=>{
    const file=input.files[0];if(!file)return;
    input.disabled=true;note.textContent='Audioak eta galderak egiaztatzen…';
    try{
     const loaded=await HBReadCollection(file);
     let device=null,bits=null;
     try{device=await HBCompletion(loaded,owner,window.localStorage);bits=device.read()}catch{device=null}
     if(!input.isConnected||cloud?.user()?.id!==owner)return;
     memory=device;
     loaded.forEach((v,i)=>{if(bits?.[i]==='1')session.set('done-'+v.id,'Osatuta')});
     tracks=loaded;if(id&&tracks.some(t=>t.id===id))page(id);else go('bilduma');
    }catch{input.disabled=false;input.value='';note.textContent='Ezin da bilduma ireki. Erabili jatorrizko HitzBira ZIP fitxategia, osorik deskargatuta.'}
   };return;
  }
  if(memory){
   const label=document.createElement('label'),check=document.createElement('input');
   check.type='checkbox';check.id='hbRemember';label.className='hb-remember';
   try{check.checked=memory.read()!==null}catch{check.disabled=true}
   label.append(check,'Gogoratu amaitutako audioak gailu honetan. Desmarkatu gordetako markak ezabatzeko.');
   root.querySelector('.hb-filters').before(label);
   check.onchange=()=>{
    try{if(check.checked)memory.save(session,true);else memory.forget()}
    catch{check.checked=!check.checked;say('Ezin izan da gailuko aukera aldatu.')}
   };
  }
  const paint=()=>{
   const list=filtered();
   get('Left').setAttribute('aria-pressed',String(pending));
   get('Found').textContent=list.length+' emaitza · '+tracks.filter(t=>session.has('done-'+t.id)).length+' osatuta';
   get('Tracks').innerHTML=list.map(t=>link('#bilduma/'+t.id,'<div><small>'+esc(t.day)+' · '+fmt(t.duration)+'</small><strong>'+esc(t.title)+'</strong><small>'+esc(t.type)+' · '+t.questions.length+' galdera'+(session.has('done-'+t.id)?' · ✓ '+esc(session.get('done-'+t.id)):session.has('draft-'+t.id)?' · Jarraitu':'')+'</small></div>','resource')).join('')||'<p>Ez dago emaitzarik. Aldatu bilaketa edo iragazkia.</p>';
  };
  get('Find').value=term;get('Find').oninput=e=>{term=e.target.value;paint()};
  get('Kind').value=kind;get('Kind').onchange=e=>{kind=e.target.value;paint()};
  get('Left').onclick=()=>{pending=!pending;paint()};
  get('Close').onclick=()=>{if(confirm('Itxi bilduma eta garbitu saio honetako erantzun pribatuak?')){reset();page()}};
  paint();
 }
 function filtered(){return tracks.filter(t=>(!kind||t.type===kind)&&(!pending||!session.has('done-'+t.id))&&t.search.includes(term.trim().toLowerCase()))}
 return {page,release,reset};
}
