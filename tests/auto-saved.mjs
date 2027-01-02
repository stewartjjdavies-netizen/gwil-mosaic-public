// Every Full Solve saves itself in My Scrambles, under the puzzle's own name, on all three puzzles.
// Run: node tests/auto-saved.mjs. ONLY=<part of a name> runs some of it, and PUZZLE=<one of them> does just that one. PICTURES=<folder> keeps pictures of the pages.
import {createRequire} from 'node:module';import {createServer} from 'node:http';import {readFile} from 'node:fs/promises';import assert from 'node:assert/strict';
const {chromium}=createRequire(import.meta.url)('playwright'),root=new URL('../',import.meta.url),types={html:'text/html',js:'text/javascript',mjs:'text/javascript',css:'text/css',json:'application/json',svg:'image/svg+xml',woff2:'font/woff2',wasm:'application/wasm'};
const server=createServer(async(q,s)=>{const n=new URL(q.url,'http://x').pathname.slice(1)||'index.html';try{if(n.includes('..'))throw 0;const b=await readFile(new URL(n,root));s.writeHead(200,{'content-type':types[n.split('.').pop()]||'text/plain'});s.end(b)}catch{s.writeHead(404);s.end()}}).listen(0);await new Promise(r=>server.once('listening',r));
const url='http://localhost:'+server.address().port+'/',browser=await chromium.launch(),back=t=>t.slice().reverse().map(m=>m[1]==='2'?m:m[1]?m[0]:m+"'"),pictures=process.env.PICTURES;
let last;const open=async(puzzle,{seed={},lang}={})=>{
 const context=await browser.newContext({viewport:{width:390,height:844},serviceWorkers:'block'}),p=await context.newPage(),errors=[],key='cubeQuest.game.solveACube'+(puzzle==='3x3'?'':'.'+puzzle)+'.v1';p.setDefaultTimeout(20000);p.on('pageerror',e=>errors.push(e.message));
 await p.addInitScript(([seed,lang])=>{if(!sessionStorage.seeded){sessionStorage.seeded='1';localStorage.setItem('cubeQuest.firstMosaic.v1','1');if(lang)localStorage.setItem('studio2.settings',JSON.stringify(lang==='cy'?{cy:true}:{lang}));for(const k in seed)localStorage.setItem(k,seed[k])}},[seed,lang]);
 const g={p,errors,
  go:async(page='solveACube')=>{await p.goto(url);await p.waitForSelector('.newHome .ch-door');await p.evaluate(([page,puzzle])=>cubeHost.go(page,{puzzle}),[page,puzzle]);if(page==='solveACube')await p.waitForSelector('[data-act=easy]')},
  tap:a=>p.click('.gamePage [data-act="'+a+'"]'),begin:async level=>{await g.tap(level);await p.click('.gamePage:has(.ownPick) [data-act=begin]');await p.waitForSelector('[data-act=reveal]')},
  turns:async list=>{for(const m of list)if(puzzle==='pyraminx')await p.click('[data-turn="'+m+'"]');else for(let i=0;i<(m[1]==='2'?2:1);i++){await p.keyboard.press((m[1]==="'"?'Shift+':'')+m[0].toLowerCase());await p.waitForTimeout(15)}await p.waitForTimeout(150)},
  game:()=>p.evaluate(k=>JSON.parse(localStorage[k]||'null'),key),
  // What's in My Scrambles for this puzzle, leaving out the built-in ones.
  list:()=>p.evaluate(async z=>(z==='3x3'?CubeLibrary.list().filter(e=>!e.builtIn):(z==='2x2'?(await import('./two/shelf.mjs')).shelf(localStorage):PyraminxSaved.shelf(localStorage)).list()).map(e=>({id:e.id,cube:e.cube,name:ScrambleNames.saved(z,e.cube),auto:!!e.auto,fav:!!e.fav,plays:e.attempts||[],real:e.real||[],mine:e.mine||null})),puzzle),
  shot:async n=>{if(pictures)await p.screenshot({path:pictures+'/'+puzzle+'_'+n+'.png',fullPage:true})},done:async()=>{assert.deepEqual(errors,[]);await context.close()}};
 return last=g
};
const each=f=>async()=>{for(const z of ['3x3','2x2','pyraminx'])if(!process.env.PUZZLE||process.env.PUZZLE===z)await f(z)};
const tests={
 'it’s saved at the first turn, carried on from My Scrambles, and then has its time':each(async z=>{
  const g=await open(z),p=g.p;await g.go();await g.begin('easy');await p.waitForTimeout(300);assert.deepEqual(await g.list(),[],z+': nothing until there’s a turn');
  const path=(await g.game()).run.path,way=back(path);await g.turns(way.slice(0,2));if(z==='pyraminx')for(let i=0;i<60&&!(await g.list()).length;i++)await p.waitForTimeout(250);
  let [e,...rest]=await g.list();assert(e?.auto&&!rest.length,z+': saved by itself');assert.match(e.name,/^\d{1,3} [A-Z]\S+ [A-Z]\S+ing [A-Z]\S+$/);
  await g.go('myScrambles');await p.waitForSelector('.card');let text=await p.innerText('.card');assert(text.includes(e.name)&&/Unfinished/.test(text),z+': '+text);assert.equal(await p.locator('.card .called canvas').count(),1,'with its mosaic');
  const chips=await p.locator('.chips.only button').allInnerTexts();assert.deepEqual(chips,['All','Random Solves','Unfinished'],z);await g.shot('unfinished');
  await p.click('.card .open');await p.waitForSelector('.hero');assert((await p.innerText('.hero')).includes(e.name));await g.shot('one');
  await p.getByRole('button',{name:/Full Solve/}).first().click();await p.click('.gamePage [data-act=begin]');await p.waitForSelector('[data-act=reveal]');
  await g.turns(way.slice(2));await p.waitForSelector('.gameKept');const kept=await p.innerText('.gameKept');assert(kept.includes('Saved as')&&kept.includes(e.name),z+': '+kept);await g.shot('done');
  let [f,...more]=await g.list();assert(!more.length&&f.id===e.id&&f.plays.length===1&&f.mine,z+': one time and the solution');assert.equal(f.plays[0].moves>0,true);
  const s=await g.game();assert.equal(s.done.easy?.n,1,z+': it counts as an Easy one too');assert(![s.run,...s.left].some(r=>r?.turns.length),z+': nothing is left of it');
  // Taken away, and put back.
  await g.tap('shelf');assert.deepEqual(await g.list(),[],z+': removed');assert.match(await p.innerText('.gameKept'),/Not saved[^]*Save/);await g.tap('shelf');assert.equal((await g.list())[0]?.plays.length,1,z+': back again');
  await g.go('myScrambles');await p.waitForSelector('.card');assert(!/Unfinished/.test(await p.innerText('.card')),z);await g.done()
 }),
 'doing the same one again adds a time, and Remove takes only that one away':each(async z=>{
  const g=await open(z),p=g.p;await g.go();await g.begin('easy');const way=back((await g.game()).run.path);await g.turns(way);await p.waitForSelector('.gameKept');
  const [e]=await g.list();await g.go('myScrambles');await p.click('.card .open');await p.getByRole('button',{name:/Full Solve/}).first().click();await p.click('.gamePage [data-act=begin]');await p.waitForSelector('[data-act=reveal]');await g.turns(way);await p.waitForSelector('.gameKept');
  let all=await g.list();assert.equal(all.length,1);assert.equal(all[0].plays.length,2,z);await g.tap('shelf');all=await g.list();assert.equal(all.length,1,z+': still there');assert.deepEqual(all[0].plays,e.plays);assert(all[0].mine);await g.done()
 }),
 'only the ten newest unfinished ones stay, and nothing with a heart or saved by them goes':each(async z=>{
  const g=await open(z),p=g.p;await g.go();const first=[];
  for(let i=0;i<13;i++){
   if(i)await g.go();await g.begin('easy');const r=(await g.game()).run,before=(await g.list()).length;await g.turns([['U'],["U'"]][i%2]);for(let k=0;k<80&&!(await g.list()).some(e=>!first.includes(e.id));k++)await p.waitForTimeout(250);
   assert.equal((await g.list()).filter(e=>!first.includes(e.id)).length,1,z+': each is saved');for(const e of await g.list())if(!first.includes(e.id))first.push(e.id);
   if(!i)await p.evaluate(async([z,id])=>z==='3x3'?CubeLibrary.favour(id,true):(z==='2x2'?(await import('./two/shelf.mjs')).shelf(localStorage):PyraminxSaved.shelf(localStorage)).favour(id,true),[z,first[0]]);
   // Another level is begun so that the next Easy one is a new one.
   await g.go();if(await p.locator('.gamePage [data-act=easy]').count()){const s=await g.game();await p.evaluate(([k,s])=>localStorage[k]=JSON.stringify(s),['cubeQuest.game.solveACube'+(z==='3x3'?'':'.'+z)+'.v1',{...s,run:null,left:[s.run,...s.left].filter(Boolean).slice(0,10)}])}
  }
  const ids=(await g.list()).map(e=>e.id);assert(ids.includes(first[0]),z+': the one with a heart stays');assert.equal(ids.length,11,z+': ten and the one with a heart');assert(ids.includes(first[12])&&!ids.includes(first[1]),z);await g.done()
 }),
 'a name can’t be changed, and one they save themselves is called what the game calls it':each(async z=>{
  const g=await open(z),p=g.p;await g.go('myScrambles');await p.getByRole('button',{name:/Scan or enter/}).first().click();await p.getByRole('button',{name:/Type or paste/}).first().click();await p.fill('textarea:visible',z==='pyraminx'?"R U' L B R' U L' u r'":"R U F2 L D' B R U2");
  await p.waitForSelector('.called:not([hidden]) b');const name=await p.innerText('.called b');await g.shot('enter');await p.getByRole('button',{name:'Save',exact:true}).click();await p.waitForSelector('.hero');assert((await p.innerText('.hero')).includes(name),z);assert.equal(await p.getByRole('button',{name:/Rename/}).count(),0);
  const [e]=await g.list();assert(!e.auto&&e.name===name,z);await g.done()
 })
};
let bad=0;for(const [name,f] of Object.entries(tests))if(!process.env.ONLY||name.includes(process.env.ONLY))try{await f();console.log('ok',name)}catch(e){bad++;if(last&&pictures)await last.p.screenshot({path:pictures+'/failed.png'}).catch(()=>{});if(last)console.log(last.errors,(await last.p.innerText('#solo').catch(()=>'')).slice(0,400));console.log('FAIL',name,'\n ',(e.stack||'').slice(0,900))}
await browser.close();server.close();console.log(bad?bad+' failed':'PASS every Full Solve saves itself');process.exit(bad?1:0);
