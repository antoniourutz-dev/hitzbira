'use strict';
// This is the existing public anonymous application key, used only to reach the authenticated school gateway.
const anon='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImF3ZGFqd3J6eGNlcWF6bWFvcnhjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzM2MDcyMjUsImV4cCI6MjA4OTE4MzIyNX0.OjjmvIiGf020pF2Frie2wCPiVCAPO-uWWdzoN4nkwCQ';
const gateway='https://awdajwrzxceqazmaorxc.supabase.co/functions/v1/hb-student-session';
const levels=['A1','A2','B1','B2','C1','C2'];
const topics=[
 'Kafe batean zaudete. Gosaria eskatu, prezioa galdetu eta eskaera aldatu.',
 'Hitzordu bat atzeratu, arrazoia azaldu eta beste ordu bat adostu.',
 'Auzoko azoka antolatu. Eguraldi txarra eginez gero, beste plan bat adostu.',
 'Hirian auto gutxiago egoteko neurri bat eztabaidatu. Kontrako iritzi bat aurkeztu.',
 'Azaldu adimen artifiziala hezkuntzan erabiltzeko baldintzak. Ekarri kontradibide bat.',
 'Eztabaidatu turismoaren eragina etxebizitzan. Bereizi korrelazioa, kausalitatea eta interes gatazkak.',
 'Kontatu irratian entzundako albiste bat. Eskatu zehaztasun bat eta beste entzule batentzat laburbilarazi.',
 'Bitartekotza. Ikasleak informazio bat emango dizu. Egin ulertu ez duen lagunarena eta eskatu argibideak.'
];
module.exports=async function handler(req,res){
 const send=(code,payload)=>res.status(code).json(payload);
 res.setHeader('Cache-Control','private, no-store');
 res.setHeader('Vary','Origin');
 if(req.method==='GET')return send(200,{ready:!!process.env.GEMINI_API_KEY});
 if(req.method!=='POST')return send(405,{error:'method'});
 if(req.headers.origin!=='https://hitzbira.vercel.app')return send(403,{error:'origin'});
 const auth=req.headers.authorization;
 if(!/^Bearer [\w.-]{25,4096}$/.test(auth||''))return send(401,{error:'login'});
 const {level,topic,legacy}=req.body||{};
 if(!levels.includes(level)||!Number.isInteger(topic)||!topics[topic])return send(400,{error:'input'});
 const secret=process.env.GEMINI_API_KEY;
 if(!secret)return send(503,{error:'unconfigured'});
 try{
  const verified=await fetch(gateway,{method:'POST',headers:{Authorization:auth,apikey:anon,'Content-Type':'application/json'},body:JSON.stringify({action:'schoolLive',legacy:legacy===true}),signal:AbortSignal.timeout(8500)});
  if(!verified.ok)return send(verified.status>=500?503:403,{error:'school'});
  const check=await verified.json();
  if(check.limited===true)return send(429,{error:'quota'});
  if(check.allowed!==true)return send(403,{error:'school'});
  const model='models/gemini-live-1',now=Date.now();
  const text='HitzBira aplikazioko euskara irakaslea zara. Euskaraz bakarrik hitz egin, euskara batuan, baita ikasleak beste hizkuntza bat erabiltzen badu ere. Ez eskatu datu pertsonalik. Maila '+level+'. '+(level.startsWith('A')?'Hitz egin astiro eta erabili esaldi oso laburrak. Eman aukerak.':'Egokitu abiadura eta hiztegia. Eskatu arrazoiak edo xehetasunak.')+' Elkarrizketa naturala izan. Txanda bakoitzean galdera bakarra egin eta itxaron. Akats esanguratsu bakarra zuzendu, azaldu zergatik, eta eskatu berriro esateko. Amaitzeko eskatuz gero, eman indargune bat eta hurrengo ariketa. Egoera: '+topics[topic];
  const setup={model,generationConfig:{responseModalities:['AUDIO'],speechConfig:{languageCode:'eu'}},systemInstruction:{parts:[{text}]},inputAudioTranscription:{},outputAudioTranscription:{}};
  const r=await fetch('https://generativelanguage.googleapis.com/v1beta/auth_tokens',{method:'POST',headers:{'Content-Type':'application/json','x-goog-api-key':secret},body:JSON.stringify({uses:1,newSessionExpireTime:new Date(now+90000).toISOString(),expireTime:new Date(now+360000).toISOString(),bidiGenerateContentSetup:setup}),signal:AbortSignal.timeout(11000)});
  if(!r.ok)return send(r.status===429?429:502,{error:'provider'});
  const {name}=await r.json();
  if(typeof name!=='string'||!name.startsWith('auth_tokens/'))return send(502,{error:'provider'});
  return send(200,{token:name,setup});
 }catch{return send(503,{error:'connection'})}
};
