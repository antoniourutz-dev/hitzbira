// HitzBira production assembly. Ship only the Batu interface and the supporting Sustrai pages.
import fs from 'node:fs/promises';
import {existsSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {join} from 'node:path';
import assert from 'node:assert/strict';
import {makeIcons} from '../brand/generate.mjs';
const rev=process.env.VERCEL_GIT_COMMIT_SHA||'local';
const put=async(name,value)=>{const dst=join('dist',name);await fs.mkdir(join(dst,'..'),{recursive:true});await fs.writeFile(dst,value)};
const read=path=>fs.readFile(path,'utf8');
await fs.mkdir('dist',{recursive:true});
await fs.cp('sustrai','dist',{recursive:true});
await fs.rename('dist/index.html','dist/irakurgaia.html');
const tags="<link rel=\"icon\" type=\"image/png\" sizes=\"32x32\" href=\"/icons/favicon-32.png?v=hb31\">\n<link rel=\"icon\" type=\"image/svg+xml\" sizes=\"any\" href=\"/favicon.svg?v=hb31\">\n<link rel=\"apple-touch-icon\" sizes=\"180x180\" href=\"/icons/apple-touch-icon.png?v=hb31\">";
const boot="<script>\n(function(){\n const q=new URLSearchParams(location.search);\n const old=['atala','aditzak','familia','eremua'].some(k=>q.has(k));\n const reading=['mode','exam','activity','org'].some(k=>q.has(k))||/^#(istorioa|hitzak|berrikusi|atalak)(?:$|\\/)/.test(location.hash);\n if(old)location.replace('/batu/#'+(q.has('aditzak')?'lab':q.has('familia')||q.get('atala')==='ikasi'?'lib':'practice'));\n else if(reading)location.replace('/irakurgaia.html'+location.search+location.hash);\n})();\n</script>";
const updateHead=html=>html.replace(/<link\b[^>]*rel="(?:alternate icon|apple-touch-icon|icon)"[^>]*>/gi,'').replace(/<head>/i,'<head>\n'+tags+'\n').replaceAll('https://sustrai-irakurmena.vercel.app/','https://hitzbira.vercel.app/');
const brand=(await read('batu/index.html')).match(/<a class="brand".*?<\/a>/)[0].replace('href="#home"','href="/#home"');
let unified=0;
for(const name of await fs.readdir('dist',{recursive:true})){
 if(!name.endsWith('.html'))continue;
 let html=updateHead(await read(join('dist',name))).replace(/(\/(?:auth|progress-kit|mi-espacio\/app)\.js)\?v=[^"]+/g,'$1?v=hb-user-4').replace(/(\/ikasi\/(?:model|plan)\.js)\?v=[^"]+/g,'$1?v=20261223-eskola');
 if(name==='mi-espacio/index.html')html=html.replace('Sartu edo erregistratu','Saioa hasi').replace('Sortu kontua','Hasi saioa');
 if(name==='aditzak/index.html')html=html.replace('<head>',"<head><script>if(new URLSearchParams(location.search).has('atala'))location.replace('/batu/#lab')</script>");
 if(html.includes('class="site-header"')&&html.includes('class="site-nav"')){
   html=html.replace(/<a class="site-brand"[^>]*>[\s\S]*?<\/a>/,brand)
     .replace('</head>','<link rel="stylesheet" href="/batu/shell.css?v=34">\n<link rel="stylesheet" href="/batu/pantailak.css?v=1">\n<script defer src="/batu/shell.js?v=33"></script>\n</head>')
     .replace(/(<meta name="theme-color" content=")[^"]+/, '$1#fbfaf6');
   unified++;
 }
 await put(name,html)
}
console.log('HitzBira shared navigation:',unified,'interior pages');
for(const f of await fs.readdir('batu')){
 if(/\.(html|js|css)$/.test(f))await put('batu/'+f,await read('batu/'+f));
}
await fs.cp('batu/ahotsak','dist/batu/ahotsak',{recursive:true});
// The guest tour uses the same pure validation and state transitions as the gateway.
const flow=await read('supabase/functions/hb-student-session/workflow.js');
await put('batu/ikasgela-flow.js','window.HBClassFlow=(()=>{'+flow.replaceAll('export function ','function ').replace(/export \{[^}]+\};/,'')+'return {clean,transition,studentView,day,levels}})();');
await put('index.html',(await read('batu/index.html')).replace('<head>','<head>\n'+boot));
await put('manifest.webmanifest',await read('brand/manifest.webmanifest'));
await makeIcons('dist');
// Read the learning data directly. Never publish the retired runtime, its sheets or its artwork.
const runtime=(await fs.readdir('aditzak/data')).filter(n=>n.endsWith('.json')).map(n=>'aditzak/data/'+n);
for(const f of runtime)await put('batu/'+f,await read(f));
const alias='<!doctype html><html lang="eu"><head><meta charset="utf-8"><title>HitzBira</title><script>const q=new URLSearchParams(location.search);location.replace("/batu/#"+(q.has("aditzak")||location.pathname.includes("/aditzak")?"lab":q.has("familia")||q.get("atala")==="ikasi"?"lib":q.has("atala")?"practice":"lab"))</script></head><body><a href="/batu/#lab">HitzBira</a></body></html>';
for(const p of ['laborategia/index.html','laborategia/aditzak/index.html','laborategia/bidea/index.html'])await put(p,alias);
const value=async path=>{
  const raw=await read('legacy/'+path+'.js');
  return JSON.parse(raw.slice(raw.indexOf('=')+1).trim().replace(/;$/,''));
};
const cards=(await Promise.all(['bank05','bank06','bank07','bank08'].map(value))).flatMap(d=>d.cards);
const decl=(await value('decl')).models;
assert.equal(cards.length,128);assert.equal(decl.length,60);
const aux=runtime.filter(f=>f.startsWith('aditzak/data/')&&f.endsWith('.json'));
let forms=0,examples=0;
for(const f of aux){
 const data=JSON.parse(await read('dist/batu/'+f));
 for(const {payload:p} of data){if(p.form)forms++;if((p.example||p.funExample||'').includes('___'))examples++;}
}
await put('batu/banks.json',JSON.stringify({cards,decl,forms,examples}));
console.log('BATU runtime',rev,runtime.length,'files,',cards.length,'grammar,',forms,'forms,',examples,'examples.');

assert(!existsSync('dist/laborategia/app.js')&&!existsSync('dist/laborategia/style.css'));
assert(!(await read('dist/batu/app.js')).includes('/laborategia/'));
const worker=await read('batu/worker.txt');
const runtimeFiles=(await fs.readdir('dist',{recursive:true})).filter(p=>!p.startsWith('admin/')&&/\.(?:html|css|js|json|webmanifest|ico|svg|png|woff2?|webp|b64)$/.test(p)&&p!=='sw.js');
// Only the two public recordings are part of the application cache.
runtimeFiles.push('batu/ahotsak/1.mp3','batu/ahotsak/2.mp3');
const files=[...new Set(runtimeFiles.flatMap(p=>p.endsWith('index.html')?['/'+p,'/'+p.slice(0,-10)]:['/'+p]))].sort();
await put('sw.js',worker.replace('__FILES__',JSON.stringify(files)).replace('__VERSION__',rev));
for(const file of JSON.parse(await read('dist/manifest.webmanifest')).icons){
 const png=await fs.readFile(join('dist',file.src.split('?')[0]));
 assert.equal(png.readUInt32BE(16)+'x'+png.readUInt32BE(20),file.sizes)
}
for(const file of ['index.html','batu/index.html']){
 const html=await read('dist/'+file);
 assert(html.includes('favicon.svg?v=hb31')&&html.includes('apple-touch-icon.png?v=hb31'));
 for(const [,path] of html.matchAll(/(?:src|href)="(\/[^"?#]*)(?:[?#][^"]*)?"/g)){
  if(path.includes('://'))continue;
  assert(existsSync(join('dist',path)),file+' missing '+path);
 }
}
console.log('HITZBIRA release',rev,'static files',files.length,'icons and entry points OK');
execFileSync('node',['tests/hb-entzun.cjs'],{stdio:'inherit'});
execFileSync('node',['tests/hb-user.cjs'],{stdio:'inherit'});
execFileSync('node',['tests/hb-school.mjs'],{stdio:'inherit'});
execFileSync('node',['tests/hb-live.cjs'],{stdio:'inherit'});
execFileSync('node',['tests/hb-orriak.cjs'],{stdio:'inherit'});
execFileSync('node',['tests/hb-bizia.cjs'],{stdio:'inherit'});
execFileSync('node',['tests/hb-eskola.cjs'],{stdio:'inherit'});
execFileSync('node',['batu/check.cjs'],{stdio:'inherit'});
if(process.env.VERCEL_ENV==='preview'){
 execFileSync('node',['tests/run.cjs'],{stdio:'inherit'});
 await import('./browser.mjs');
}
