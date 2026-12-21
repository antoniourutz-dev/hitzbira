// HitzBira production assembly. Both runtimes and their assets live in this checkout.
import fs from 'node:fs/promises';
import {existsSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {join,extname} from 'node:path';
import assert from 'node:assert/strict';
import {makeIcons} from '../brand/generate.mjs';
const rev=process.env.VERCEL_GIT_COMMIT_SHA||'local';
const put=async(name,value)=>{const dst=join('dist',name);await fs.mkdir(join(dst,'..'),{recursive:true});await fs.writeFile(dst,value)};
const read=path=>fs.readFile(path,'utf8');
await fs.mkdir('dist',{recursive:true});
await fs.cp('sustrai','dist',{recursive:true});
await fs.rename('dist/index.html','dist/irakurgaia.html');
const tags="<link rel=\"icon\" type=\"image/png\" sizes=\"32x32\" href=\"/icons/favicon-32.png?v=hb31\">\n<link rel=\"icon\" type=\"image/svg+xml\" sizes=\"any\" href=\"/favicon.svg?v=hb31\">\n<link rel=\"apple-touch-icon\" sizes=\"180x180\" href=\"/icons/apple-touch-icon.png?v=hb31\">";
const boot="<script>\n(function(){\n const q=new URLSearchParams(location.search);\n const old=['atala','aditzak','familia','eremua'].some(k=>q.has(k));\n const reading=['mode','exam','activity','org'].some(k=>q.has(k))||/^#(istorioa|hitzak|berrikusi|atalak)(?:$|\\/)/.test(location.hash);\n if(old||reading)location.replace((old?'/laborategia/':'/irakurgaia.html')+location.search+location.hash);\n})();\n</script>";
const updateHead=html=>html.replace(/<link\b[^>]*rel="(?:alternate icon|apple-touch-icon|icon)"[^>]*>/gi,'').replace(/<head>/i,'<head>\n'+tags+'\n').replaceAll('https://sustrai-irakurmena.vercel.app/','https://hitzbira.vercel.app/');
for(const name of await fs.readdir('dist',{recursive:true})){
 if(!name.endsWith('.html'))continue;
 let html=updateHead(await read(join('dist',name)));
 if(name==='aditzak/index.html')html=html.replace('<head>',"<head><script>if(new URLSearchParams(location.search).has('atala'))location.replace('/laborategia/aditzak/'+location.search)</script>");
 await put(name,html)
}
for(const f of await fs.readdir('batu')){
 if(/\.(html|js|css)$/.test(f))await put('batu/'+f,await read('batu/'+f));
}
await put('index.html',(await read('batu/index.html')).replace('<head>','<head>\n'+boot));
await put('manifest.webmanifest',await read('brand/manifest.webmanifest'));
await makeIcons('dist');
const get=path=>fs.readFile(path);
const manifest=(await get('sw.js')).toString().match(/ASSETS=(\[.*?\]);/)[1];
const runtime=JSON.parse(manifest).filter(s=>/^\/[a-zA-Z0-9._/-]+$/.test(s)&&!s.includes('..')&&!['/pwa.js','/manifest.webmanifest'].includes(s)).map(s=>s.slice(1));
runtime.push('index.html');
const prefix='/laborategia/';
async function copy(path){
  let bytes=await get(path);
  if(['.js','.css','.html'].includes(extname(path))&&!path.startsWith('legacy/')){
    let value=bytes.toString();
    // Only prefix runtime paths, never remote endpoints, regular expressions or learner data.
    value=value.replace(/(["'\x60(])\/(?=(?:assets|aditzak|bidea|ui-kit|legacy|fonts|icons)\/|[a-zA-Z0-9-]+\.(?:js|css|svg|ico)\b)/g,'$1'+prefix);
    if(path==='index.html'){
      value=value.replace(/<script[^>]*\/pwa\.js[^>]*><\/script>/,'').replace(/<link[^>]*manifest\.webmanifest[^>]*>/,'');
    }
    value=value.replaceAll('"/?aditzak=', '"/laborategia/?aditzak=');
    if(path==='app.js')value=value.replace('const url="/"+(p.toString()', 'const url="/laborategia/"+(p.toString()');
    if(path==='index.html')value=value.replaceAll('href="/" onclick="event.preventDefault();go(0)"','href="/batu/" aria-label="HitzBira"');
    if(path==='bidea/bidea.js'){
      value=value.replace('const help=()=>S.help==="es";','const help=()=>false;').replace(/<button[^>]*onclick="HBBidea.toggleHelp\(\)"[^>]*>[\s\S]*?<\/button>/g,'');
    }
    bytes=path.endsWith('.html')?updateHead(value):value;
  }
  await put('laborategia/'+path,bytes);
}
const queue=[...runtime];
await Promise.all(Array.from({length:6},async()=>{while(queue.length)await copy(queue.shift())}));
const value=async path=>{
  const raw=await read('dist/laborategia/legacy/'+path+'.js');
  return JSON.parse(raw.slice(raw.indexOf('=')+1).trim().replace(/;$/,''));
};
const cards=(await Promise.all(['bank05','bank06','bank07','bank08'].map(value))).flatMap(d=>d.cards);
const decl=(await value('decl')).models;
assert.equal(cards.length,128);assert.equal(decl.length,60);
const aux=runtime.filter(f=>f.startsWith('aditzak/data/')&&f.endsWith('.json'));
let forms=0,examples=0;
for(const f of aux){
 const data=JSON.parse(await read('dist/laborategia/'+f));
 for(const {payload:p} of data){if(p.form)forms++;if((p.example||p.funExample||'').includes('___'))examples++;}
}
await put('batu/banks.json',JSON.stringify({cards,decl,forms,examples}));
console.log('BATU runtime',rev,runtime.length,'files,',cards.length,'grammar,',forms,'forms,',examples,'examples.');

await makeIcons('dist/laborategia');
const worker=await read('batu/worker.txt');
const runtimeFiles=(await fs.readdir('dist',{recursive:true})).filter(p=>!p.startsWith('admin/')&&/\.(?:html|css|js|json|webmanifest|ico|svg|png|woff2?|webp|b64)$/.test(p)&&p!=='sw.js');
const files=[...new Set(runtimeFiles.flatMap(p=>p.endsWith('index.html')?['/'+p,'/'+p.slice(0,-10)]:['/'+p]))].sort();
await put('sw.js',worker.replace('__FILES__',JSON.stringify(files)).replace('__VERSION__',rev));
for(const file of JSON.parse(await read('dist/manifest.webmanifest')).icons){
 const png=await fs.readFile(join('dist',file.src.split('?')[0]));
 assert.equal(png.readUInt32BE(16)+'x'+png.readUInt32BE(20),file.sizes)
}
for(const file of ['index.html','batu/index.html','laborategia/index.html']){
 const html=await read('dist/'+file);
 assert(html.includes('favicon.svg?v=hb31')&&html.includes('apple-touch-icon.png?v=hb31'));
 for(const [,path] of html.matchAll(/(?:src|href)="(\/[^"?#]*)(?:[?#][^"]*)?"/g)){
  if(path.includes('://'))continue;
  assert(existsSync(join('dist',path)),file+' missing '+path);
 }
}
console.log('HITZBIRA release',rev,'static files',files.length,'icons and entry points OK');
execFileSync('node',['batu/check.cjs'],{stdio:'inherit'});
if(process.env.VERCEL_ENV==='preview'){
 execFileSync('node',['tests/run.cjs'],{stdio:'inherit'});
 await import('./browser.mjs');
}
