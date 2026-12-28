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
 await page.setContent(html.match(/<header><h1>.*?<\/h1>/s)[0]+'</header>');
 for(const [name,size,kind] of icons){
  if(kind!=='apple')assert(manifest.icons.some(i=>i.src==='./'+name&&i.sizes===size+'x'+size&&i.purpose===kind&&i.type==='image/png'));
  assert(worker.includes("'"+name+"'"));
  const file=new URL(name,root);
  const existing=process.argv.includes('--write')?null:(await readFile(file)).toString('base64');
  const png=await page.evaluate(async({size,kind,existing})=>{
   const logo=document.querySelector('h1 svg').cloneNode(true);
   const navy=logo.querySelector('rect').getAttribute('fill');
   const canvas=document.createElement('canvas');canvas.width=canvas.height=size;
   const ctx=canvas.getContext('2d');
   // The phone crops the outer edges. Keep every coloured tile inside the central safe circle.
   const width=kind==='maskable'?Math.floor(size*.76):size;
   if(kind!=='any'){ctx.fillStyle=navy;ctx.fillRect(0,0,size,size)}
   logo.style.width=logo.style.height=width+'px';
   const img=new Image();
   img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(new XMLSerializer().serializeToString(logo));
   await img.decode();
   const offset=(size-width)/2;ctx.drawImage(img,offset,offset,width,width);
   if(!existing)return canvas.toDataURL().split(',')[1];
   const ref=ctx.getImageData(0,0,size,size).data;
   img.src='data:image/png;base64,'+existing;await img.decode();
   if(img.naturalWidth!==size||img.naturalHeight!==size)throw Error('Wrong dimensions');
   ctx.clearRect(0,0,size,size);ctx.drawImage(img,0,0);
   const pixels=ctx.getImageData(0,0,size,size).data;
   // Allow small differences in edge antialiasing across browser releases.
   let error=0;
   for(let i=0;i<pixels.length;i+=4){
    if(kind!=='any'&&pixels[i+3]!==255)throw Error('Transparent edge');
    for(let j=0;j<4;j++)error+=Math.abs(pixels[i+j]-ref[i+j])
   }
   if(error/pixels.length>1)throw Error('Icon differs from title');
  },{size,kind,existing});
  if(png)await writeFile(file,Buffer.from(png,'base64'));
  console.log('ok',name)
 }
}finally{await browser.close()}
