// My Scrambles on the Full Solve page: the newest ten or the favourites, as they look in My Scrambles, for each puzzle.
// Run: node tests/full-solve-scrambles.mjs. ONLY=<part of a name> runs some of it.
import {createRequire} from 'node:module';import {createServer} from 'node:http';import {readFile} from 'node:fs/promises';import assert from 'node:assert/strict';
const {chromium}=createRequire(import.meta.url)('playwright'),root=new URL('../',import.meta.url),types={html:'text/html',js:'text/javascript',mjs:'text/javascript',css:'text/css',svg:'image/svg+xml',woff2:'font/woff2',json:'application/json',wasm:'application/wasm'};
const server=createServer(async(q,r)=>{const n=new URL(q.url,'http://x').pathname.slice(1)||'index.html';try{const b=await readFile(new URL(n,root));r.writeHead(200,{'content-type':types[n.split('.').pop()]||'application/octet-stream'});r.end(b)}catch{r.writeHead(404);r.end()}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));const url='http://127.0.0.1:'+server.address().port+'/',browser=await chromium.launch(),puzzles=['3x3','2x2','pyraminx'];
const open=async(z,{width=412,lang,some=12,watch}={})=>{
 const c=await browser.newContext({viewport:{width,height:800},serviceWorkers:'block'}),p=await c.newPage(),errors=[];p.setDefaultTimeout(20000);p.on('pageerror',e=>errors.push(e.message));
 await p.addInitScript(l=>{localStorage.setItem('cubeQuest.firstMosaic.v1','1');if(l)localStorage.setItem('studio2.settings',JSON.stringify(l==='cy'?{cy:true}:{lang:l}))},lang);
 if(watch)await p.addInitScript(()=>{const on=window.addEventListener,off=window.removeEventListener;window.listening=new Set();window.addEventListener=function(t,f,o){if(t==='storage')listening.add(f);return on.call(this,t,f,o)};window.removeEventListener=function(t,f,o){if(t==='storage')listening.delete(f);return off.call(this,t,f,o)}});
 const home=async()=>{await p.goto(url);await p.waitForSelector('.newHome .ch-door')},go=async()=>{await home();await p.evaluate(z=>cubeHost.go('solveACube',{puzzle:z}),z);await p.waitForSelector('[data-act=easy]')};
 await go();assert.equal(await p.locator('.gameShelf').count(),0,'nothing saved, so no list');
 // Each a day older than the one before.
 const given=await p.evaluate(async([z,some])=>{
  const given={},letters=z==='pyraminx'?['U','L','R','B',"U'","L'","R'","B'"]:['U','R','F',"U'",'R2',"F'",'U2',"R'"],shelf=z==='2x2'?(await import('./two/shelf.mjs')).shelf(localStorage):z==='pyraminx'?PyraminxSaved.shelf(localStorage):null,now=Date.now;
  for(let i=0;i<some;i++){
   const t=Array.from({length:9},(_,k)=>letters[(i*3+k*(i%5+1)+(k*k>>1))%8]).filter((m,k,a)=>!k||m[0]!==a[k-1][0]),name='Number '+(i+1),cube=z==='2x2'?shelf.from(t):z==='3x3'?CubeCheck.replay(CubeCheck.solved,t):PyraminxSaved.replay(PyraminxSaved.solved,t);given[ScrambleNames.saved(z,cube)]=name;Date.now=()=>now()-i*864e5;
   if(shelf)shelf.add(cube,t.join(' '));
   else{const back=t.slice().reverse().map(m=>m.endsWith('2')?m:m[1]?m[0]:m+"'");CubeLibrary.add({cube,best:{entered:back},excluded:i?3:back.length-1})}
  }
  Date.now=now;return given
 },[z,some]);
 if(some){await go();await p.waitForSelector('.gameSaved')}
 return {p,go,names:async()=>(await p.locator('.gameSaved strong').allInnerTexts()).map(n=>given[n]||n),as:name=>Object.keys(given).find(k=>given[k]===name),tap:k=>p.click('.gameShelf [data-action='+k+']'),act:k=>p.click('[data-act='+k+']'),done:async()=>{assert.deepEqual(errors,[]);await c.close()}}
};
const tests={
 'the newest ten, looking as they do in My Scrambles, and a way to the rest':async()=>{await Promise.all(puzzles.map(async z=>{const g=await open(z),{p}=g;
  assert.deepEqual(await g.names(),Array.from({length:10},(_,i)=>'Number '+(i+1)));const first=p.locator('.gameSaved').first();
  await first.locator('.seal').waitFor();assert.equal(await first.locator('canvas').count(),2,'the puzzle, and the picture for its name');const text=await first.innerText();assert.match(text,/\d{1,2} \w{3} \d{4}/);assert.match(text,/Fewest possible/);
  for(const c of await first.locator('canvas').all())assert(await c.evaluate(c=>c.getContext('2d').getImageData(0,0,c.width,c.height).data.some((v,i)=>i%4===3&&v)),'the pictures are drawn');
  await g.tap('seeAll');await p.waitForSelector('.picks');assert.equal(await p.locator('.card strong').count(),12);await p.locator('.card').first().locator('.seal').waitFor();assert.equal(await p.locator('.card').first().innerText(),text,'the same as there');await g.done()}))},
 'favourites: how to have one, hearts pressed here, and still there after a solve':async()=>{await Promise.all(puzzles.map(async z=>{const g=await open(z),{p}=g;
  await g.tap('favourites');assert.match(await p.innerText('.gameShelf .empty'),/No favourites yet[^]*heart/);await g.tap('recent');
  await p.locator('.gameShelf .heart').nth(2).click();await p.locator('.gameShelf .heart').nth(6).click();assert.equal((await g.names()).length,10,'a heart doesn’t move anything');
  await g.tap('favourites');assert.deepEqual(await g.names(),['Number 3','Number 7']);
  await g.act('mine1');await p.waitForSelector('.ownPick');assert((await p.innerText('.ownPick')).includes(g.as('Number 7')));await g.act('begin');await p.waitForSelector('.gameUsed');assert((await p.innerText('.gameUsed')).includes(g.as('Number 7')));await p.click('[data-do=gameBack]');await p.waitForSelector('.ownPick');await p.click('[data-do=gameBack]');await p.waitForSelector('.gameSaved');assert.deepEqual(await g.names(),['Number 3','Number 7']);
  await p.locator('.gameShelf .heart').first().click();assert.deepEqual(await g.names(),['Number 7']);await p.locator('.gameShelf .heart').first().click();assert.match(await p.innerText('.gameShelf .empty'),/No favourites yet/);await g.done()}))},
 'ten or fewer are all there, with no button for more':async()=>{const g=await open('3x3',{some:3});assert.equal((await g.names()).length,3);assert.equal(await g.p.locator('.gameShelf [data-action=seeAll]').count(),0);await g.done()},
 'a time is shown beside the way it was done, and one deleted elsewhere isn’t offered for long':async()=>{const g=await open('3x3',{some:3}),{p}=g;
  await p.evaluate(()=>{const e=CubeLibrary.list().sort((a,b)=>b.date-a.date)[0];CubeLibrary.keepReal({cube:e.cube,best:e.best.entered,ms:42000})});await g.go();await p.waitForSelector('.gameSaved');assert.doesNotMatch(await p.locator('.gameSaved').first().innerText(),/Best/,'it was on a real one');
  await g.act('real');await p.waitForFunction(()=>/Best 42/.test(document.querySelector('.gameShelf')?.firstChild?.shadowRoot.querySelector('.gameSaved')?.textContent||''));
  const b=await p.context().newPage();await b.goto(url);await b.waitForSelector('.newHome .ch-door');await b.evaluate(()=>cubeHost.go('myScrambles',{puzzle:'3x3'}));await b.locator('.card .open').first().click();await b.click('[data-action=delete]');await b.locator('[data-action=delete]').last().click();await b.waitForSelector('.card');
  await p.waitForFunction(()=>document.querySelector('.gameShelf').firstChild.shadowRoot.querySelectorAll('.gameSaved').length===2);assert.deepEqual(await g.names(),['Number 2','Number 3']);await b.close();await g.done()},
 'the list goes away with its page, however often that changes':async()=>{await Promise.all(puzzles.map(async z=>{const g=await open(z,{some:3,watch:true}),{p}=g,count=()=>p.evaluate(()=>window.listening.size),one=await count();
  for(let i=0;i<8;i++)for(const k of ['real','competition','screen','practice'])await g.act(k);
  // Faster than the pictures can be fetched, too.
  await p.evaluate(()=>{for(let i=0;i<40;i++)document.querySelector('[data-act='+['real','screen'][i%2]+']').click()});await p.waitForSelector('.gameShelf .gameSaved');await p.waitForTimeout(300);assert.equal(await count(),one,z+' after changing');assert.equal(await p.locator('.gameShelf > *').count(),1);
  await p.evaluate(()=>{document.querySelector('[data-act=real]').click();document.querySelector('[data-do=gameBack]').click()});await p.waitForSelector('.newHome .ch-door');await p.waitForTimeout(300);assert.equal(await count(),one-1,z+' after leaving');
  await p.evaluate(z=>cubeHost.go('solveACube',{puzzle:z}),z);await p.waitForSelector('.gameShelf .gameSaved');await g.act('screen');await g.act('easy');await g.act('begin');await p.waitForSelector('.gameUsed');assert.equal(await count(),one-1,z+' while solving');await g.done()}))},
 'it fits a small phone in every language':async()=>{await Promise.all(['en','cy','es','zh-Hans','ja'].map(async lang=>{const g=await open('3x3',{width:320,lang}),{p}=g,fits=async()=>assert.deepEqual(await p.evaluate(()=>{const v=document.querySelector('.gameShelf').firstChild.shadowRoot;return [document.documentElement.scrollWidth>innerWidth,[...v.querySelectorAll('button,strong,.tag')].filter(e=>e.scrollWidth>e.clientWidth+1&&e.clientWidth).map(e=>e.textContent)]}),[false,[]],lang);
  await fits();await g.tap('favourites');await fits();await g.act('competition');await p.waitForSelector('.gameShelf .empty');await fits();await g.done()}))}
};
let bad=0;for(const [name,run] of Object.entries(tests)){if(process.env.ONLY&&!name.includes(process.env.ONLY))continue;try{await run();console.log('ok  ',name)}catch(e){bad++;console.log('FAIL',name,'\n',e.message?.slice(0,700))}}
await browser.close();server.close();console.log(bad?bad+' failed':'all passed');process.exit(bad?1:0);
