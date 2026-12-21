// HitzBira icon set. Coordinates and palette follow brand/hitzbira.svg.
import {deflateSync,crc32} from 'node:zlib';
import {readFile,mkdir,writeFile} from 'node:fs/promises';
import {join} from 'node:path';
function raster(n,mode='any'){
 const pix=new Uint8Array(n*n*4),k=n<=64?8:3,mask=mode==='maskable',opaque=mask||mode==='apple';
 const bg=[7,88,79],paper=[255,249,233],dot=[255,135,88];
 const sq=x=>x*x;
 function stroke(x,y,ax,ay,bx,by){
   const u=bx-ax,v=by-ay,t=Math.max(0,Math.min(1,((x-ax)*u+(y-ay)*v)/(u*u+v*v)));
   return sq(x-ax-t*u)+sq(y-ay-t*v)<=16
 }
 for(let j=0;j<n;j++)for(let i=0;i<n;i++){
   let red=0,green=0,blue=0,a=0;
   for(let v=0;v<k;v++)for(let u=0;u<k;u++){
     let x=(i+(u+.5)/k)*64/n,y=(j+(v+.5)/k)*64/n;
     if(!opaque&&sq(Math.max(0,Math.abs(x-32)-17))+sq(Math.max(0,Math.abs(y-32)-17))>225)continue;
     if(mask){x=(x-32)/.82+32;y=(y-32)/.82+32}
     const c=sq(x-25)+sq(y-15)<=30.25?dot:
       stroke(x,y,13,16,13,49)||stroke(x,y,13,49,25,40)||stroke(x,y,25,40,25,29)||
       stroke(x,y,38,24,38,49)||stroke(x,y,38,49,51,39)||stroke(x,y,51,39,51,15)?paper:bg;
     red+=c[0];green+=c[1];blue+=c[2];a++
   }
   const off=4*(j*n+i);
   if(a)pix.set([Math.round(red/a),Math.round(green/a),Math.round(blue/a),Math.round(a*255/(k*k))],off)
 }
 return pix
}
const u32=x=>{const b=Buffer.alloc(4);b.writeUInt32BE(x);return b};
function chunk(name,data){
 const b=Buffer.concat([Buffer.from(name),data]);
 return Buffer.concat([u32(data.length),b,u32(crc32(b))])
}
function png(n,mode){
 const rgba=Buffer.from(raster(n,mode)),rows=[];
 for(let i=0;i<n;i++)rows.push(Buffer.from([0]),rgba.subarray(i*n*4,(i+1)*n*4));
 return Buffer.concat([Buffer.from('89504e470d0a1a0a','hex'),chunk('IHDR',Buffer.concat([u32(n),u32(n),Buffer.from([8,6,0,0,0])])),
   chunk('IDAT',deflateSync(Buffer.concat(rows),{level:9})),chunk('IEND',Buffer.alloc(0))])
}
function bitmap(n){
 const rgba=raster(n),maskStride=4*Math.ceil(n/32);
 const b=Buffer.alloc(40+n*n*4+n*maskStride);
 b.writeUInt32LE(40,0);b.writeUInt32LE(n,4);b.writeUInt32LE(n*2,8);
 b.writeUInt16LE(1,12);b.writeUInt16LE(32,14);b.writeUInt32LE(4*n*n,20);
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){
  const i=4*((n-y-1)*n+x),j=40+4*(n*y+x);
  b[j]=rgba[i+2];b[j+1]=rgba[i+1];b[j+2]=rgba[i];b[j+3]=rgba[i+3];
  if(!rgba[i+3])b[40+4*n*n+y*maskStride+(x>>3)]|=128>>(x&7)
 }
 return b
}
function ico(){
 const sizes=[16,32,48,64],entries=sizes.map(bitmap),h=Buffer.alloc(6+16*sizes.length);
 h.writeUInt16LE(1,2);h.writeUInt16LE(sizes.length,4);let cursor=h.length;
 entries.forEach((b,i)=>{const a=6+i*16;h[a]=h[a+1]=sizes[i];h.writeUInt16LE(1,a+4);h.writeUInt16LE(32,a+6);h.writeUInt32LE(b.length,a+8);h.writeUInt32LE(cursor,a+12);cursor+=b.length});
 return Buffer.concat([h,...entries])
}
export async function makeIcons(dir){
 const svg=await readFile('brand/hitzbira.svg'),favicon=ico(),apple=png(180,'apple');
 const put=(p,b)=>writeFile(join(dir,p),b);
 await mkdir(join(dir,'icons'),{recursive:true});
 await put('favicon.ico',favicon);await put('favicon.svg',svg);await put('icons/icon.svg',svg);
 await put('icons/apple-touch-icon.png',apple);await put('apple-touch-icon.png',apple);
 for(const n of [16,32,48])await put('icons/favicon-'+n+'.png',png(n));
 for(const n of [192,512]){
  await put('icons/icon-'+n+'.png',png(n));
  const mask=png(n,'maskable');
  await put('icons/icon-maskable-'+n+'.png',mask);
  if(n===512)await put('icons/maskable-512.png',mask);
 }
}
