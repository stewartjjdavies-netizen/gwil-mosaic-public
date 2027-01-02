// The picture on a closed door on Home stays clear of the door below it, and of its own top, whatever the screen.
// Run: node tests/home-picture.mjs
import {createRequire} from 'node:module';import {createServer} from 'node:http';import {readFile} from 'node:fs/promises';import assert from 'node:assert/strict';
const {chromium}=createRequire(import.meta.url)('playwright'),root=new URL('../',import.meta.url),types={html:'text/html',js:'text/javascript',mjs:'text/javascript',css:'text/css',svg:'image/svg+xml',woff2:'font/woff2',json:'application/json',wasm:'application/wasm'};
const server=createServer(async(q,r)=>{const n=new URL(q.url,'http://x').pathname.slice(1)||'index.html';try{const b=await readFile(new URL(n,root));r.writeHead(200,{'content-type':types[n.split('.').pop()]||'application/octet-stream'});r.end(b)}catch{r.writeHead(404);r.end()}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));const url='http://127.0.0.1:'+server.address().port+'/',browser=await chromium.launch(),puzzles=['3x3','2x2','pyraminx'];
let bad=0;await Promise.all([[320,568],[360,640],[375,667],[412,618],[412,800],[412,915],[600,960],[768,1024],[844,390]].map(async([width,height])=>{
 const c=await browser.newContext({viewport:{width,height},deviceScaleFactor:2,serviceWorkers:'block'}),p=await c.newPage();await p.addInitScript(()=>localStorage.setItem('cubeQuest.firstMosaic.v1','1'));
 try{await p.goto(url);await p.waitForSelector('.newHome .ch-door');
  for(const z of ['3×3','2×2','Pyraminx']){await p.locator('.ch-pick',{hasText:z}).click();await p.waitForTimeout(500);
   const [above,below]=await p.locator('.ch-door .ch-cube').evaluate(c=>{const d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let lo=0,hi=c.height;for(let i=3,k=0;i<d.length;i+=4,k++)if(d[i]>40){const y=k/c.width|0;lo=Math.max(lo,y);hi=Math.min(hi,y)}
    const r=c.getBoundingClientRect(),door=c.closest('.ch-door'),k=r.height/c.height;return [r.top+hi*k-door.getBoundingClientRect().top,door.nextElementSibling.getBoundingClientRect().top-r.top-(lo+1)*k]});
   assert(above>=4&&below>=4,z+' has '+above.toFixed(1)+' above and '+below.toFixed(1)+' below')}
  console.log('ok  ',width+'×'+height)}catch(e){bad++;console.log('FAIL',width+'×'+height,e.message)}await c.close()}));
await browser.close();server.close();console.log(bad?bad+' failed':'all passed');process.exit(bad?1:0);
