// Move Master opens the same list as My Scrambles: the 3×3s, with any search that's been paused at the top, and a tap goes to that one's search.
// Run: node tests/move-master.mjs. ONLY=<part of a name> runs some of it.
import http from 'node:http';import fs from 'node:fs/promises';import path from 'node:path';import {createRequire} from 'node:module';import assert from 'node:assert/strict';
const {chromium}=createRequire(import.meta.url)('playwright'),root=path.resolve(import.meta.dirname,'..'),types={'.js':'text/javascript','.mjs':'text/javascript','.html':'text/html','.css':'text/css','.json':'application/json','.svg':'image/svg+xml','.wasm':'application/wasm'};
const server=http.createServer(async(q,r)=>{try{const f=path.join(root,decodeURIComponent(new URL(q.url,'http://x').pathname));r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'});r.end(await fs.readFile(f))}catch{r.writeHead(404);r.end()}}).listen(0,'127.0.0.1');
await new Promise(r=>server.once('listening',r));const browser=await chromium.launch(),url='http://127.0.0.1:'+server.address().port+'/index.html';
const mixes=["R U2 F' L D B2 R' U F2 D' L2 B U R2 F","L' U B2 R D' F L2 U' R2 B D F' U2 L R'","F R' D2 L U' B R2 D F2 L' U2 B' D R F' U2 B L2 D' R B2 U"];
const open=async({lang,width=412,some=3}={})=>{const c=await browser.newContext({viewport:{width,height:800},serviceWorkers:'block'}),p=await c.newPage(),errors=[];p.setDefaultTimeout(20000);p.on('pageerror',e=>errors.push(e.message));
 await p.addInitScript(l=>{localStorage.setItem('cubeQuest.firstMosaic.v1','1');if(l)localStorage.setItem('studio2.settings',JSON.stringify(l==='cy'?{cy:true}:{lang:l}))},lang);
 const home=async()=>{await p.goto(url);await p.waitForSelector('.newHome .ch-door')},go=async()=>{await home();await p.evaluate(()=>cubeHost.go('moveMaster',{puzzle:'3x3'}));await p.waitForSelector('.cs-shelf main')};await home();
 // Newest first, with an unfinished level and a 2×2 that has no place here.
 const names=await p.evaluate(async([mixes,some])=>{const now=Date.now,out=[];for(const [i,m] of mixes.slice(0,some).entries()){Date.now=()=>now()-i*864e5;const t=m.split(' '),cube=CubeCheck.replay(CubeCheck.solved,t);CubeLibrary.put({cube,best:{entered:t.slice().reverse().map(m=>m.endsWith('2')?m:m[1]?m[0]:m+"'")}});out.push(ScrambleNames.saved('3x3',cube))}Date.now=now;
  const s=(await import('./two/shelf.mjs')).shelf(localStorage);s.add(s.from(['R','U','F']),'R U F');return out},[mixes,some]);
 return {p,names,go,home,list:()=>p.locator('.cs-shelf .card strong').allInnerTexts(),act:a=>p.click('.cs-shelf [data-action='+a+']'),done:async()=>{assert.deepEqual(errors,[]);await c.close()}}};
const tests={
 'the 3×3s, looking as they do in My Scrambles, with hearts, orders and the WCA’s':async()=>{const g=await open(),{p}=g;await g.go();assert.match(await p.innerText('.cs-shelf main'),/Move Master/);assert.deepEqual(await g.list(),g.names);assert.equal(await p.locator('.cs-shelf .picks').count(),0,'only ever a 3×3');
  for(const c of await p.locator('.cs-shelf .card').all())assert.equal(await c.locator('canvas').count(),2,'the cube and the picture for its name');
  await p.locator('.cs-shelf .card .heart').nth(1).click();await g.act('favourites');assert.deepEqual(await g.list(),[g.names[1]]);await g.act('favourites');
  await g.act('byName');const animal=n=>n.split(' ').slice(3).join(' ');assert.deepEqual((await g.list()).map(animal),g.names.map(animal).sort());await g.act('byDate');
  assert.equal(await p.locator('.cs-shelf [data-action=unfinished]').count(),0);
  await g.act('famous');assert((await p.locator('.cs-shelf .card').count())>3);await g.done()},
 'one that’s paused is at the top, and each goes to its own search':async()=>{const g=await open(),{p}=g;await g.go();const last=g.names[2];await p.locator('.cs-shelf .card .open',{hasText:last}).click();await p.getByText(/\d+% checked/).waitFor({timeout:60000});assert(await p.getByRole('heading',{name:last}).isVisible());
  await p.getByRole('button',{name:'Pause'}).click();await p.getByRole('button',{name:/Resume|Continue|Carry on/}).waitFor();await g.go();
  assert.deepEqual(await g.list(),[last,g.names[0],g.names[1]]);assert.match(await p.innerText('.cs-shelf main'),/Paused[^]*My Scrambles/);assert.match(await p.locator('.cs-shelf .card').first().innerText(),/checked|Paused/);
  await p.locator('.cs-shelf .card .open',{hasText:g.names[0]}).click();await p.getByRole('heading',{name:g.names[0]}).waitFor();await g.done()},
 'with none saved it says where to get one':async()=>{const g=await open({some:0}),{p}=g;await g.go();assert.equal(await p.locator('.cs-shelf .card').count(),0);assert((await p.locator('.cs-shelf main .pill:visible').count())>0);await g.done()},
 'both lists fit a small phone in every language':async()=>{await Promise.all(['en','cy','es','zh-Hans','ja'].map(async lang=>{const g=await open({lang,width:320}),{p}=g,fits=async()=>assert.deepEqual(await p.evaluate(()=>{const r=document.querySelector('.cs-shelf>*').shadowRoot,w=document.documentElement.clientWidth;return [...r.querySelectorAll('main *')].filter(n=>n.getClientRects().length&&n.getBoundingClientRect().right>w+1).map(n=>n.textContent.slice(0,30))}),[],lang);
  await g.go();await fits();await g.home();await p.evaluate(()=>cubeHost.go('myScrambles',{puzzle:'3x3'}));await p.waitForSelector('.cs-shelf .picks');await fits();await g.done()}))}
};
let bad=0;for(const [name,f] of Object.entries(tests)){if(process.env.ONLY&&!name.includes(process.env.ONLY))continue;try{await f();console.log('ok  ',name)}catch(e){bad++;console.log('FAIL',name,'\n',String(e.stack||e).slice(0,900))}}
await browser.close();server.close();console.log(bad?bad+' failed':'all passed');process.exit(bad?1:0);
