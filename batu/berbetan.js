'use strict';
function HBBerbetan({root,db,cloud,D,show,uiTitle,back,link,I,finish,mmss}){
 const topics=[
  ['Kafetegian','Eskatu gosaria eta galdetu zenbat balio duen.','Esne pixka bat nahi nuke. Zenbat da dena?'],
  ['Beste ordu batean','Atzeratu hitzordua eta proposatu beste aukera bat.','Ezin naiz garaiz iritsi. Zer iruditzen zaizu…?'],
  ['Auzoko azoka','Adostu nork zer egingo duen eta prestatu beste plan bat.','Euria eginez gero, zergatik ez dugu…?'],
  ['Auto gutxiago','Defendatu proposamen bat eta erantzun eragozpen bati.','Egia da… Hala ere, kontuan hartu behar da…'],
  ['Adimen artifiziala gelan','Bereizi laguntza eta besteren lana norberarena balitz bezala aurkeztea.','Muga ez nuke tresnan bertan jarriko, haren erabileran baizik.'],
  ['Turismoa eta etxebizitza','Argitu datuen mugak eta negoziatu irtenbide bat.','Bi joerak batera gertatu izanak ez du berez frogatzen…'],
  ['Irratiko berria','Aukeratu entzundako albiste bat. Bereizi datuak eta iritziak.','Elkarrizketatuaren esanetan…'],
  ['Bitartekotza','Azaldu aurreko testuaren ideia nagusia beste norbaiti.','Labur esanda, zuri dagokizuna hau da…']
 ];
 let end=null;
 const stop=()=>end?.('Elkarrizketa amaitu da.');
 window.addEventListener('pagehide',stop);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
 function page(){
  stop();
  const lv=D.levels.indexOf(db.lv),access=cloud.profile?.()?.active&&(cloud.internal?.()||cloud.profile?.()?.schoolStudent);
  show(back('practice','Landu')+'<section class="hb-live">'+uiTitle('Egin berba euskaraz','MINTZAMENA · GEMINI LIVE')+
   '<div class="hb-exam"><div class="paper hb-source"><h2>Prestatu txanda</h2><label>Maila<select id="lvPick">'+D.levels.map(l=>'<option '+(l===db.lv?'selected':'')+'>'+l+'</option>').join('')+'</select></label>'+
   '<label>Elkarrizketaren gaia<select id="lvTopic">'+topics.map(([title],i)=>'<option value="'+i+'" '+(i===lv?'selected':'')+'>'+title+'</option>').join('')+'</select></label><p id="lvPrompt"></p><blockquote id="lvHelp"></blockquote>'+
   '<p class="meta">Google Gemini Live zerbitzuari ahotsa, maila eta gaia bidaliko zaizkio. Ez eman datu pertsonalik. HitzBirak ez du audioa edo transkripzioa gordetzen. Testua eta zuzenketak okerrak izan daitezke.</p>'+
   '<p class="meta">Gehienez 5 minutu · 6 hasiera egunean. Beste pantaila batera pasatzean saioa amaituko da.</p></div>'+
   '<div class="paper"><div class="rail"><span class="eyebrow">AHOZKO GELA</span><strong id="lvClock">05:00</strong></div>'+
   '<p id="lvState" role="status">Zerbitzua egiaztatzen…</p><div class="rail"><button id="lvStart" disabled class="primary">'+I('mic',18)+'Gaitu mikrofonoa eta hasi</button><button id="lvMute" hidden class="soft">Isildu</button><button id="lvEnd" hidden class="soft">Amaitu</button></div>'+
   '<section id="lvText" aria-label="Elkarrizketaren transkripzioa"></section><div id="lvHints" hidden class="rail"><button class="soft tiny">Errepikatu poliki</button><button class="soft tiny">Zuzendu nire esaldia</button><button class="soft tiny">Eman azken aholkua</button></div>'+
   '<hr><h3>Bakarka prestatu</h3><div class="rail">'+link('#talk','Erantzuna grabatu','soft')+link('#bitartekotza','Bitartekotza','soft')+link('#listen','Entzumena','soft')+'</div></div></div></section>');
  const el=k=>root.querySelector('#lv'+k),level=el('Pick'),topic=el('Topic'),state=el('State'),start=el('Start'),mute=el('Mute'),close=el('End'),log=el('Text'),timer=el('Clock'),hints=el('Hints');
  function suggest(){const [,prompt,help]=topics[topic.value];el('Prompt').textContent=prompt;el('Help').textContent=help}
  level.onchange=()=>{topic.value=String(D.levels.indexOf(level.value));suggest()};
  topic.onchange=suggest;suggest();
  if(!access){
   state.textContent='Ikastetxeko kontuarekin hasi saioa zuzeneko elkarrizketa erabiltzeko.';
   start.textContent='Saioa hasi';start.disabled=false;start.onclick=()=>cloud.openLogin();return;
  }
  const offline='Zuzeneko ahotsa ezin da erabili une honetan. Bakarka graba dezakezu erantzuna.';
  if(!navigator.mediaDevices?.getUserMedia||!window.AudioWorkletNode||!window.AudioContext){state.textContent='Nabigatzaile honetan ez dago mikrofonorako sarbiderik.';start.hidden=true;return}
  fetch('/api/elkarrizketa',{cache:'no-store'}).then(r=>r.json()).then(data=>{
   start.disabled=!data.ready;start.hidden=!data.ready;
   state.textContent=data.ready?'Prest zaudenean, aktibatu mikrofonoa. Erabili entzungailuak.':cloud.isAdmin?.()?'Gemini Live aktibatzeko, konfiguratu GEMINI_API_KEY zerbitzarian.':offline;
  }).catch(()=>{state.textContent=offline;start.hidden=true});
  start.onclick=async()=>{
   if(end||start.disabled)return;
   let ctx,stream,socket,rec,source,next=0,ready=false,interval,deadline,stopped=false,chunk=null,mine=false,gotUser=false,answered=false;
   const pending=new Set(),cancel=new AbortController();
   function silence(){for(const s of pending)try{s.stop()}catch{}pending.clear();next=0}
   const clear=message=>{
    if(stopped)return;
    stopped=true;end=null;clearTimeout(deadline);clearInterval(interval);cancel.abort();silence();
    if(rec)rec.port.onmessage=null;rec?.disconnect();source?.disconnect();
    stream?.getTracks().forEach(t=>t.stop());ctx?.close().catch(()=>{});
    if(socket){socket.onclose=socket.onmessage=socket.onerror=null;socket.close()}
    mute.hidden=close.hidden=hints.hidden=true;start.hidden=level.disabled=topic.disabled=false;
    state.textContent=message;
    if(gotUser&&answered)finish('talk','Gemini Live · '+level.value+' · '+topics[topic.value][0]);
   };
   end=clear;close.onclick=stop;level.disabled=topic.disabled=start.hidden=true;close.hidden=false;
   log.replaceChildren();timer.textContent='05:00';state.textContent='Mikrofonoaren baimena behar da.';
   function send(o){if(socket?.readyState===WebSocket.OPEN)socket.send(JSON.stringify(o))}
   function caption(speaker,str){
    if(!str)return;
    if(!chunk||chunk.dataset.role!==speaker){
     const p=document.createElement('p'),strong=document.createElement('strong');strong.textContent=speaker+' · ';
     chunk=document.createElement('span');chunk.dataset.role=speaker;p.append(strong,chunk);log.append(p);
    }
    chunk.textContent+=str;log.scrollTop=log.scrollHeight;
   }
   function play(s){
    const bytes=Uint8Array.from(atob(s),x=>x.charCodeAt(0)),pcm=new Int16Array(bytes.buffer);
    const buf=ctx.createBuffer(1,pcm.length,24000),data=buf.getChannelData(0);
    for(let i=0;i<pcm.length;i++)data[i]=pcm[i]/32768;
    const player=ctx.createBufferSource();player.buffer=buf;player.connect(ctx.destination);
    pending.add(player);player.onended=()=>pending.delete(player);
    next=Math.max(next,ctx.currentTime+.035);player.start(next);next+=buf.duration;
   }
   try{
    ctx=new AudioContext();await ctx.resume();
    if(stopped)return;
    stream=await navigator.mediaDevices.getUserMedia({audio:{channelCount:1,echoCancellation:true,noiseSuppression:true}});
    if(stopped){stream.getTracks().forEach(t=>t.stop());return}
    const mic=stream.getAudioTracks()[0];mic.onended=stop;
    state.textContent='Gemini Liverekin konektatzen…';
    await ctx.audioWorklet.addModule('/batu/mikroa.js');
    if(stopped)return;
    rec=new AudioWorkletNode(ctx,'hb-mikroa');source=ctx.createMediaStreamSource(stream);
    rec.port.onmessage=({data})=>{
     if(!ready||!mic.enabled||stopped||socket.bufferedAmount>192000)return;
     const a=new Int16Array(data);if(a.some(n=>Math.abs(n)>1100))mine=true;
     send({realtimeInput:{audio:{data:btoa(String.fromCharCode(...new Uint8Array(data))),mimeType:'audio/pcm;rate=16000'}}});
    };
    mute.onclick=()=>{mic.enabled=!mic.enabled;mute.textContent=mic.enabled?'Isildu':'Aktibatu mikrofonoa';state.textContent=mic.enabled?'Mikrofonoa aktibo':'Mikrofonoa isilduta';if(!mic.enabled)send({realtimeInput:{audioStreamEnd:true}})};
    hints.querySelectorAll('button').forEach(b=>b.onclick=()=>send({realtimeInput:{text:b.textContent}}));
    deadline=setTimeout(()=>clear('Konexioa eten da. Saiatu berriro.'),32000);
    const res=await fetch('/api/elkarrizketa',{method:'POST',headers:await cloud.headers({'Content-Type':'application/json'}),body:JSON.stringify({level:level.value,topic:Number(topic.value),legacy:!cloud.internal()}),signal:cancel.signal});
    if(stopped)return;
    if(!res.ok)return clear(res.status===429?'Itxaron hamar segundo. Eguneko sei saioak agortu badituzu, itzuli bihar.':res.status===403?'Egiaztatu ikastetxeko saioa.':offline);
    const {token,setup}=await res.json();if(stopped)return;
    socket=new WebSocket('wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1beta.GenerativeService.BidiGenerateContentConstrained?access_token='+encodeURIComponent(token));
    socket.binaryType='arraybuffer';
    socket.onopen=()=>send({setup});
    socket.onclose=()=>clear('Konexioa amaitu da. Berriro has zaitezke.');
    socket.onerror=()=>clear(offline);
    socket.onmessage=({data})=>{
     if(stopped)return;
     try{
      const msg=JSON.parse(typeof data==='string'?data:new TextDecoder().decode(data));
      if(msg.error)return clear(offline);
      if(msg.setupComplete&&!ready){
       clearTimeout(deadline);ready=true;
       const until=Date.now()+300000;
       interval=setInterval(()=>{const left=Math.max(0,Math.ceil((until-Date.now())/1000));timer.textContent=mmss(left);if(!left)stop()},500);
       source.connect(rec);rec.connect(ctx.destination);
       mute.hidden=hints.hidden=false;mute.textContent='Isildu';state.textContent='Mikrofonoa aktibo · Hitz egin euskaraz';
       send({realtimeInput:{text:'Agurtu euskaraz eta egin lehen galdera laburra.'}});
      }
      const c=msg.serverContent;if(!c)return;
      if(c.interrupted){silence();chunk=null}
      if(c.inputTranscription?.text){gotUser=true;caption('Zu',c.inputTranscription.text)}
      caption('Gemini',c.outputTranscription?.text);
      for(const p of c.modelTurn?.parts||[])if(p.inlineData?.mimeType?.startsWith('audio/pcm')){
       play(p.inlineData.data);if(gotUser||mine)answered=true;
      }
      if(c.turnComplete)chunk=null;
     }catch{clear('Ezin da audioa irakurri. Saiatu berriro.')}
    };
   }catch(e){clear(e.name==='NotAllowedError'?'Ez dago baimenik. Mikrofonoa aktibatzeko, egiaztatu nabigatzailearen ezarpenak.':offline)}
  };
 }
 return {page,stop};
}
