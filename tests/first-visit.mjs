// What a brand new copy starts with: where it's seen, and how it makes way for somebody's own things.
// Run: node tests/first-visit.mjs. ONLY=<part of a name>
import {createServer} from 'node:http';import {readFile} from 'node:fs/promises';import {extname,join} from 'node:path';import assert from 'node:assert/strict';import {createRequire} from 'node:module';
const {chromium}=createRequire(import.meta.url)('playwright'),root=new URL('..',import.meta.url).pathname,types={'.html':'text/html','.js':'text/javascript','.mjs':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.json':'application/json','.woff2':'font/woff2','.wasm':'application/wasm'};
const server=createServer(async(q,r)=>{try{const n=decodeURIComponent(new URL(q.url,'http://x').pathname.slice(1))||'index.html';let b=await readFile(join(root,n));if(n==='quest.js')b=String(b).replace('function learnGo(','window.peek=code=>eval(code);function learnGo(');r.writeHead(200,{'content-type':types[extname(n)]||'application/octet-stream'});r.end(b)}catch{r.writeHead(404);r.end()}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));const url='http://127.0.0.1:'+server.address().port+'/',browser=await chromium.launch();
const open=async before=>{
 const c=await browser.newContext({viewport:{width:390,height:844},reducedMotion:'reduce',serviceWorkers:'block'}),p=await c.newPage(),errors=[];p.setDefaultTimeout(15000);p.on('pageerror',e=>errors.push(e.message));
 if(before)await p.addInitScript(o=>{if(!sessionStorage.ready){sessionStorage.ready=1;for(const k in o)localStorage.setItem(k,o[k])}},before);
 const home=async()=>{await p.goto(url);await p.waitForSelector('.newHome .ch-door')};await home();
 const has=()=>p.evaluate(()=>({...Object.fromEntries(['3x3','2x2','pyraminx'].map(z=>[z,CubeStarters.rows(z).map(e=>e.id.replace(/^.*starter/,'starter')).sort()])),art:collection().map(d=>d.name)}));
 return {p,home,has,done:async()=>{assert.deepEqual(errors,[]);await c.close()},
  file:async()=>{await p.evaluate(()=>cubeHost.go('settings'));await p.click('#openBackup');const [d]=await Promise.all([p.waitForEvent('download'),p.click('#backup')]);return JSON.parse(await readFile(await d.path(),'utf8'))},
  restore:async f=>{await p.setInputFiles('#backupFile',{name:'b.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(f))});await p.waitForSelector('#confirmBox[open]');await p.click('#ok');await p.waitForFunction(()=>/^Restored/.test(document.querySelector('#backupNote').textContent))}}
};
const tests={
 'a new copy has nine cubes and a picture, and one that’s been used has nothing added':async()=>{let g=await open();const was=await g.has();for(const z of ['3x3','2x2','pyraminx'])assert.equal(was[z].length,3);assert.equal(was.art.length,1);await g.home();assert.deepEqual(await g.has(),was);await g.done();
  for(const k of ['studio2.settings','cubeQuest.streak.v1','cubeQuest.game.plotTwist.v1']){g=await open({[k]:'{}'});const v=await g.has();assert.deepEqual(v,{'3x3':[],'2x2':[],pyraminx:[],art:[]},k);await g.done()}},
 'a 3×3 one shows and opens with its last layer on top, and is saved as it always is':async()=>{const g=await open(),{p}=g,before=await p.evaluate(()=>JSON.stringify(CubeLibrary.list()));
  await p.evaluate(()=>cubeHost.go('myScrambles',{puzzle:'3x3'}));await p.click('.cs-shelf .card .open');await p.locator('.cs-shelf button',{hasText:'Full Solve'}).first().click();await p.click('#solo .pill');await p.waitForSelector('.viewport canvas');
  const top=()=>p.evaluate(()=>peek('points.map((v,i)=>v[1]===2&&!v[0]&&!v[2]?gameSeen(gameRun.state())[i]:"").join("")'));assert.equal(await top(),'Y');
  await p.click('[data-do=orient]');assert.equal(await top(),'Y');assert.equal(await p.evaluate(()=>JSON.stringify(CubeLibrary.list())),before);
  // Any other cube's as it was.
  assert(await p.evaluate(()=>{const c=CubeCheck.replay(CubeCheck.solved,['R','U']);return CubeLibrary.lastUp(c)===c}));await g.done()},
 'restoring a backup on a new phone: the unused ones go, and the rest stay':async()=>{
  const old=await open({'studio2.settings':'{}'});await old.p.evaluate(()=>{const c=CubeCheck.replay(CubeCheck.solved,['R','U','F']);CubeLibrary.restore({version:1,entries:[{id:'mine',cube:c,name:'Mine',date:1e12,best:{entered:["F'","U'","R'"]},excluded:-1,attempts:[]}]})});const f=await old.file();await old.done();
  const g=await open();await g.p.evaluate(()=>{const e=JSON.parse(localStorage['cubeQuest.scrambles.v1']);e.entries.find(v=>v.id.endsWith('3x3-2')).fav=true;localStorage['cubeQuest.scrambles.v1']=JSON.stringify(e)});await g.home();
  await g.restore(f);assert.deepEqual(await g.has(),{'3x3':['mine','starter-v1-3x3-2'],'2x2':[],pyraminx:[],art:[]});await g.home();assert.equal((await g.has())['3x3'].length,2);await g.done()},
 'a backup that has them keeps them':async()=>{const a=await open(),f=await a.file(),was=await a.has(),other=await a.p.evaluate(()=>libraryEncode('R'.repeat(324)));await a.done();const g=await open();f.designs.push({...f.designs[0],name:'Another',code:other,time:f.designs[0].time+1});await g.restore(f);const now=await g.has();for(const z of ['3x3','2x2','pyraminx'])assert.deepEqual(now[z],was[z]);assert(now.art.includes('Another'));await g.done()}
};
let bad=0;for(const [n,f] of Object.entries(tests)){if(process.env.ONLY&&!n.includes(process.env.ONLY))continue;try{await f();console.log('ok   '+n)}catch(e){bad++;console.log('FAIL '+n+'\n'+e.stack.split('\n').slice(0,9).join('\n'))}}
await browser.close();server.close();console.log(bad?bad+' failed':'all passed');process.exit(bad?1:0);
