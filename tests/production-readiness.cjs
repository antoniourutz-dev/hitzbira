const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const source=fs.readFileSync(require('node:path').join(__dirname,'../sw.js'),'utf8');
let n=0;
async function request(path,network,cached){
 const handlers={},puts=[];
 const cache={match:async()=>cached,put:async(k,v)=>puts.push([k,v])};
 const context={URL,Request,self:{location:{origin:'https://hitzbira.vercel.app'},addEventListener:(k,h)=>handlers[k]=h},caches:{open:async()=>cache,keys:async()=>['hitzbira-unified-pwa-2.19.0']},fetch:network};
 vm.runInNewContext(source,context);
 let response;handlers.fetch({request:new Request('https://hitzbira.vercel.app'+path),respondWith:p=>response=p});
 return {response:await response,puts};
}
(async()=>{
 for(const pathname of ['/','/app.js?v=2.19.0','/bidea/bidea.css?v=2.19.0']){
  const cached=new Response('working cached resource'),bad=new Response('unavailable',{status:503});
  const result=await request(pathname,async()=>bad,cached);
  assert.equal(await result.response.text(),'working cached resource');assert.equal(result.puts.length,0);n++;
 }
 const offline=await request('/app.js',async()=>{throw Error('offline')},new Response('offline copy'));
 assert.equal(await offline.response.text(),'offline copy');n++;
 const fresh=await request('/app.js',async()=>new Response('new resource'),undefined);
 assert.equal(await fresh.response.text(),'new resource');assert.equal(fresh.puts.length,1);n++;
 const absent=await request('/app.js',async()=>new Response('unavailable',{status:503}),undefined);
 assert.equal(absent.response.status,503);n++;
 console.log(n+' production fallback checks passed');
})().catch(e=>{console.error(e);process.exitCode=1});
