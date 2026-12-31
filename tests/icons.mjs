// The app's icons match the final artwork in home-dynamic/brand, and so does the picture beside the title.
// Run node tests/icons.mjs with Playwright Chromium. Pass --write to rebuild the PNGs.
import {createRequire} from 'node:module';
import {readFile,writeFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
const {chromium}=createRequire(import.meta.url)('playwright');
const root=new URL('../',import.meta.url);
const read=name=>readFile(new URL(name,root),'utf8');
const html=await read('index.html'),manifest=JSON.parse(await read('studio.webmanifest')),worker=await read('sw.js');
const icons=[['quest-180.png',180,'apple'],['quest-192.png',192,'any'],['quest-512.png',512,'any'],['quest-maskable.png',512,'maskable']];
assert(html.includes('rel="apple-touch-icon" href="./quest-180.png"'));
assert(html.includes('rel="icon" href="./quest-192.png"'));
const browser=await chromium.launch();
try{
 const page=await browser.newPage();
 const art={any:await read('home-dynamic/brand/icon.svg'),inset:await read('home-dynamic/brand/icon-maskable.svg')};
 const shapes=s=>[...s.matchAll(/<(?:path|rect)[^>]*>/g)].map(m=>m[0]).join('');
 assert.equal(shapes(html.match(/<header><h1>.*?<\/h1>/s)[0]),shapes(art.any),'the picture beside the title');
 for(const [name,size,kind] of icons){
  if(kind!=='apple')assert(manifest.icons.some(i=>i.src==='./'+name&&i.sizes===size+'x'+size&&i.purpose===kind&&i.type==='image/png'));
  assert(worker.includes("'"+name+"'"));
  const file=new URL(name,root);
  const existing=process.argv.includes('--write')?null:(await readFile(file)).toString('base64');
  const png=await page.evaluate(async({size,kind,existing,svg})=>{
   const canvas=document.createElement('canvas');canvas.width=canvas.height=size;
   const ctx=canvas.getContext('2d');
   const img=new Image();
   img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
   await img.decode();
   ctx.drawImage(img,0,0,size,size);
   if(!existing)return canvas.toDataURL().split(',')[1];
   const ref=ctx.getImageData(0,0,size,size).data;
   img.src='data:image/png;base64,'+existing;await img.decode();
   if(img.naturalWidth!==size||img.naturalHeight!==size)throw Error('Wrong dimensions');
   ctx.clearRect(0,0,size,size);ctx.drawImage(img,0,0);
   const pixels=ctx.getImageData(0,0,size,size).data;
   // Allow small differences in edge antialiasing across browser releases.
   let error=0;
   for(let i=0;i<pixels.length;i+=4){
    if(pixels[i+3]!==255)throw Error('Transparent edge');
    for(let j=0;j<4;j++)error+=Math.abs(pixels[i+j]-ref[i+j])
   }
   if(error/pixels.length>1)throw Error('Icon differs from the artwork');
   // A phone may crop an icon to a circle, so the cube has to stay inside the middle.
   if(kind==='maskable')for(let y=0;y<size;y++)for(let x=0;x<size;x++){const i=(y*size+x)*4;if(Math.hypot(x-size/2,y-size/2)>size*.4&&Math.min(ref[i],ref[i+1],ref[i+2])<250)throw Error('Outside the safe circle')}
  },{size,kind,existing,svg:kind==='any'?art.any:art.inset});
  if(png)await writeFile(file,Buffer.from(png,'base64'));
  console.log('ok',name)
 }
}finally{await browser.close()}
