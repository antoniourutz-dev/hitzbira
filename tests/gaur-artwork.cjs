/* The artwork must follow the real chapter, and survive a PWA upgrade offline. */
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const read=p=>fs.readFileSync(require('node:path').join(__dirname,'..',p),'utf8');
const source=read('bidea/bidea.js');
const context={bira:()=>'<img class="bd-bira bd-bira-hero" src="/assets/bira/bira_02_jakin-mina_v02.svg" alt="">'};
vm.createContext(context);
vm.runInContext(source.slice(source.indexOf('function adventureArtwork('),source.indexOf('function episodeCard(')),context);
for(const family of ['FOREST','SHELTER','MIRROR','CAUSE'])for(let n=1;n<=5;n++){
 const id=`HB-EP-${family}-0${n}`,html=context.adventureArtwork(id);
 assert.ok(html.includes(`/assets/scenes/${id}.svg`));
 assert.ok(fs.existsSync(require('node:path').join(__dirname,'../assets/scenes',id+'.svg')));
 assert.ok(html.includes('fetchpriority="high"'));
 if(id==="HB-EP-FOREST-01")assert.ok(html.includes("<picture>")&&html.includes("1280.webp")&&html.includes("768.webp"));
 assert.ok(!/<button|<h[1-6]|<svg/.test(html));
}
assert.ok(context.adventureArtwork('../../bad').includes('/assets/scenes/gaur-bira-form.svg'));
const handlers={},entries=new Map(),old='hitzbira-unified-pwa-2.17.1',names=new Set([old,'unrelated-cache']);
const cache={async addAll(reqs){for(const r of reqs){assert.ok(fs.existsSync(require('node:path').join(__dirname,'..',r.url==='/'?'index.html':r.url)));entries.set(r.url,{ok:true,text:async()=>read(r.url==='/'?'index.html':r.url)})}},async match(k){return entries.get(k)},async put(k,r){entries.set(k,r)}};
const caches={async open(k){names.add(k);return cache},async keys(){return [...names]},async delete(k){names.delete(k)}};
const swctx={caches,Request:class{constructor(url){this.url=url}},URL,fetch:async()=>{throw Error('offline')},self:{location:{origin:'https://test.invalid'},clients:{async claim(){}},async skipWaiting(){},addEventListener(k,fn){handlers[k]=fn}}};
vm.runInNewContext(read('sw.js'),swctx);
(async()=>{
 let pending;handlers.install({waitUntil(p){pending=p}});await pending;
 handlers.activate({waitUntil(p){pending=p}});await pending;
 assert.ok(!names.has(old)&&names.has('unrelated-cache'));
 for(const p of ['/','/bidea/bidea.js','/ui-kit/app.css','/assets/scenes/gaur-bira-form.svg','/assets/scenes/gaur-forest-v1-768.webp','/assets/scenes/gaur-forest-v1-1280.webp','/assets/bira/bira_02_jakin-mina_v02.svg',...['FOREST','SHELTER','MIRROR','CAUSE'].flatMap(f=>Array.from({length:5},(_,i)=>`/assets/scenes/HB-EP-${f}-0${i+1}.svg`))]){
  let response;handlers.fetch({request:{url:'https://test.invalid'+p,method:'GET'},respondWith(r){response=r}});
  assert.ok(response,p+' intercepted');assert.ok((await response).ok,p+' available offline');
 }
 console.log('PASS Gaur: 20 chapter artworks, safe fallback, complete precache, cache upgrade and offline shell/artwork');
})().catch(e=>{console.error(e);process.exitCode=1});
