// Run from the project root with Playwright and Chromium available.
import {createRequire} from 'node:module';
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
const {chromium}=createRequire(import.meta.url)('playwright');
const root=new URL('../',import.meta.url);
const types={html:'text/html',js:'text/javascript',mjs:'text/javascript',css:'text/css',svg:'image/svg+xml',woff2:'font/woff2',json:'application/json',wasm:'application/wasm'};
const server=createServer(async(req,res)=>{
 const path=new URL(req.url,'http://localhost').pathname.slice(1)||'index.html';
 try{
  const file=new URL(path,root);
  if(!file.href.startsWith(root.href))throw Error('Invalid path');
  const bytes=await readFile(file);
  res.writeHead(200,{'content-type':types[path.split('.').pop()]||'application/octet-stream'});
  res.end(bytes);
 }catch{res.writeHead(404);res.end()}
});
let browser;
try{
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 const c=await browser.newContext({viewport:{width:320,height:640},reducedMotion:'reduce'});
 const p=await c.newPage(),errors=[];
 p.on('pageerror',e=>errors.push(e.message));
 const url='http://127.0.0.1:'+server.address().port+'/index.html';
 const load=async()=>{
  await p.goto(url);
  await p.waitForSelector('.newHome .ch-door');
  await p.waitForFunction(()=>!!window.UnfoldedLevels);
 };
 const go=k=>p.evaluate(k=>cubeHost.go('unfolded',{puzzle:k}),k);
 const part=k=>p.locator('[data-part="'+k+'"]'),move=m=>p.locator('[data-move="'+m+'"]');
 const wait=()=>p.waitForFunction(()=>document.querySelector('.uf-stage')&&!document.querySelector('.uf-stage canvas'));
 await load();
 await p.evaluate(()=>navigator.serviceWorker.ready.then(()=>true));
 await load();
 await p.waitForFunction(()=>!!navigator.serviceWorker.controller);
 await c.setOffline(true);
const key=k=>'cubeQuest.game.unfolded'+(k==='pyraminx'?'.pyraminx':'')+'.v1',raw=k=>p.evaluate(s=>JSON.parse(localStorage.getItem(s)),key(k)),level=l=>p.locator('[data-act="level'+l+'"]').click();
const swipe=async sel=>{const r=await p.locator(sel).boundingBox();const x=r.x+r.width*.5,y=r.y+r.height*.6;await p.mouse.move(x,y);await p.mouse.down();await p.mouse.move(x+31,y,{steps:5});await p.mouse.up()};
for(const k of ['3x3','2x2','pyraminx']){
 const tri=k==='pyraminx';
 await load(); await go(k);await wait();
 assert(await part('solve').evaluate(el=>el.getBoundingClientRect().bottom<=innerHeight));
 const before=await raw(k);
 await p.locator('.uf-replay').click();await p.waitForSelector('.uf-stage canvas',{state:'attached'});await wait();assert.deepEqual(await raw(k),before);
 if(k==='3x3'){
  assert.equal(await move('M').count(),0);await move('L').focus();await p.keyboard.press('m');await swipe('[data-face=F] [data-i="22"]');
 }
 if(tri){assert.equal(await move('r').count(),0);await swipe('.up-cell[data-i="0"]')}
 assert.deepEqual(await raw(k),before);
 await move("R'").click();assert.equal(await part('state').innerText(),'Solved!');await part('solve').click();await wait();
 await move("U").click();assert.equal(await part('count').innerText(),'1');const saved=await raw(k);await part('levels').click();
 const row=p.locator('[data-act="level1"]');
 assert.match(await row.innerText(),/✓/);
 await level(1);await wait();
 await move("R'").click();
 assert.equal(await part('reset').innerText(),'Play again');
 await part('reset').click();await move('U').click();await part('levels').click();
 assert.match(await row.innerText(),/✓/);
 await load();await go(k);
 assert.match(await row.innerText(),/✓/);
 await level(1);await wait();assert.equal(await part('count').innerText(),'1');
 await part('levels').click();
 await level(5);await wait();
 assert(await part('solve').evaluate(el=>el.getBoundingClientRect().bottom<=innerHeight));
 if(tri)await swipe('.up-cell[data-i="0"]');else if(k==='3x3'){await move('M').focus();await p.keyboard.press('m')}else await move('R').click();
 assert.equal(await part('count').innerText(),'1');await part('undo').click();assert.equal(await part('count').innerText(),'0');
 await part('levels').click();await level(2);await wait();assert.equal(await part('count').innerText(),'1');
 assert.deepEqual((await raw(k)).levels[k+'-2'],saved.levels[k+'-2']);
 await part('solve').click();await p.waitForFunction(()=>document.querySelector('[data-part="solve"]').textContent==='Next level');
 assert.equal((await raw(k)).levels[k+'-2'].shown,true);
 await part('reset').click();assert.equal((await raw(k)).levels[k+'-2'].assisted,true);
 await load();await go(k);await level(2);await wait();assert.equal(await part('count').innerText(),'0');
 const beforeOld=await raw(k);
 await load();await p.evaluate(([s,k])=>{const tri=k==='pyraminx',L=UnfoldedLevels;let a=tri?UnfoldedPyraminx.fresh(3):Unfolded.newPuzzle(+k[0],3);a.history=[tri?'u':k==='3x3'?'M':'B'];localStorage.setItem(s,JSON.stringify(L.put(JSON.parse(localStorage.getItem(s)),k,0,a)))},[key(k),k]);
 await go(k);await p.locator('[data-act="legacy"]').click();await wait();assert.equal(await part('count').innerText(),'1');
 await part('undo').click();assert.equal(await part('count').innerText(),'0');assert.deepEqual((await raw(k)).levels,beforeOld.levels);
 await part('levels').click();await level(4);await wait();if(tri)assert.equal(await move('r').count(),1);else assert.equal(await move('M').count(),0);
 await p.locator('[data-size="'+(tri?'2':'pyraminx')+'"]').click();await p.waitForFunction(v=>document.querySelector('.uf-tabs [aria-pressed=true]')?.dataset.size===v,tri?'2':'pyraminx');
 // The tab switch opened Pyraminx. Give its trial a fresh first visit.
 if(!tri)await p.evaluate(()=>localStorage.removeItem('cubeQuest.game.unfolded.pyraminx.v1'));
 console.log(k,'OK');
}
 assert.deepEqual(errors,[]);
}finally{
 await browser?.close();
 server.close();
}
