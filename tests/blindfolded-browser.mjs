// Browser integration (Chromium): actual Home tiles, three shared boards, and offline resume.
import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {createRequire} from 'node:module';
import {extname} from 'node:path';
const {chromium}=createRequire(import.meta.url)('playwright'),root=new URL('../',import.meta.url);
const types={'.js':'text/javascript','.mjs':'text/javascript','.html':'text/html','.css':'text/css','.json':'application/json','.svg':'image/svg+xml','.wasm':'application/wasm','.woff2':'font/woff2'};
const server=createServer(async(q,r)=>{try{const f=new URL('.'+decodeURIComponent(q.url.split('?')[0]),root);const d=await readFile(f);r.writeHead(200,{'content-type':types[extname(f.pathname)]||'application/octet-stream'});r.end(d)}catch{r.writeHead(404);r.end()}}).listen(0);
await new Promise(r=>server.once('listening',r));const url='http://127.0.0.1:'+server.address().port+'/index.html';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox']});
try{
 for(const puzzle of ['3x3','2x2','pyraminx']){
  const c=await browser.newContext({viewport:{width:320,height:640},reducedMotion:'reduce'}),p=await c.newPage(),errors=[];
  p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(20000);
  await p.addInitScript(()=>{if(localStorage.seeded)return;localStorage.seeded=1;localStorage.setItem('cubeQuest.firstMosaic.v1','1');localStorage.setItem('cubeQuest.solveView.v1',JSON.stringify({buttons:true,spatial:true}));});
  await p.goto(url);await p.waitForSelector('.newHome .ch-door');
  await p.locator('[data-puzzle="'+puzzle+'"]').first().click();
  await p.locator('[data-focus=door-play]').click();
  const tile=p.getByRole('button',{name:/Blindfolded/});
  assert.equal(await tile.count(),1);assert.equal(await tile.locator('canvas').count(),1);await tile.click();
  const level=p.locator('#solo [data-act=level0]');await level.waitFor();assert.equal(await p.locator('#solo .gameRow').count(),5);
  await level.click();await p.waitForSelector('#solo [data-act=ready]');
  const key='cubeQuest.game.blindfolded'+(puzzle==='3x3'?'':'.'+puzzle)+'.v1';
  const state=()=>p.evaluate(k=>JSON.parse(localStorage.getItem(k)),key),start=await state();
  const canvas=()=>p.locator('#solo .viewport canvas,#solo .pyrBoard');
  const saturation=()=>canvas().evaluate(el=>{const ctx=el.getContext('2d'),a=ctx.getImageData(0,0,el.width,el.height).data;let n=0;for(let i=0;i<a.length;i+=4){let r=a[i],g=a[i+1],b=a[i+2];if(a[i+3]>230&&Math.max(r,g,b)-Math.min(r,g,b)>85)n++;}return n;});
  assert.ok(await saturation()>100);
  await p.locator('#solo .turnKeys button').first().evaluate(el=>el.click());assert.equal((await state()).cube,start.cube);
  await p.locator('#solo [data-act=ready]').click();
  await p.waitForFunction(k=>JSON.parse(localStorage.getItem(k)).phase==='solve',key);
  assert.equal((await state()).cube,start.cube);assert.equal(await saturation(),0,puzzle+' leaked coloured pixels');
  assert.equal(await p.locator('#solo .turnKeys .dot').count(),0);
  assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  // Test that the prepared service worker is actually usable before reloading offline.
  await p.evaluate(()=>Promise.race([navigator.serviceWorker.ready,new Promise((_,reject)=>setTimeout(()=>reject(Error('Worker did not install')),20000))]));
  await p.reload();await p.waitForFunction(()=>!!navigator.serviceWorker.controller);
  await c.setOffline(true);await p.reload();await p.waitForSelector('.newHome .ch-door');
  await p.evaluate(z=>cubeHost.go('blindfolded',{puzzle:z}),puzzle);
  await p.locator('#solo [data-act=resume]').click();
  await p.waitForFunction(k=>JSON.parse(localStorage.getItem(k)).phase==='solve',key);assert.equal(await saturation(),0);
  const route=start.route.slice().reverse().flatMap(m=>m.endsWith('2')?[m[0],m[0]]:[m.endsWith("'")?m[0]:m+"'"]);
  for(const m of route){if((await state()).phase==='done')break;const before=(await state()).history.length;const button=puzzle==='pyraminx'?p.locator('#solo .turnKeys button').filter({hasText:new RegExp('^'+m.replace("'", '′')+'$')}):p.locator('#solo [aria-keyshortcuts="'+(m.endsWith("'")?'Shift+':'')+m[0]+'"]');await button.evaluate(el=>el.click());await p.waitForFunction(([k,n])=>JSON.parse(localStorage.getItem(k)).history.length>n,[key,before]);}
  await p.waitForFunction(k=>JSON.parse(localStorage.getItem(k)).phase==='done',key);
  assert.ok(await saturation()>100);assert.match(await p.locator('#solo .gameHead').innerText(),/Solved blindfolded/);
  assert.deepEqual(errors,[]);console.log(puzzle+': actual Home tile, study lock, full greyscale, offline reload and solve passed');
  await c.close();
 }
}finally{await browser.close();server.close();}
