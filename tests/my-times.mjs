// My Times: the list, and adding a time with a cube or without. Run: node tests/my-times.mjs. ONLY=<part of a name>, PUZZLE=<one of them>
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
  log:way=>p.evaluate(([z,way])=>SolveLog.latest(z,way,50),[puzzle,way||'screen']),until:async(n,way)=>{for(let i=0;i<40;i++){const l=await g.log(way);if(l.length>=n)return l;await p.waitForTimeout(100)}return g.log(way)},
  shot:async n=>{if(pictures)await p.screenshot({path:pictures+'/'+puzzle+'_'+n+'.png',fullPage:true})},done:async()=>{assert.deepEqual(errors,[]);await context.close()}};
 return last=g
};
const each=f=>async()=>{for(const z of ['3x3','2x2','pyraminx'])if(!process.env.PUZZLE||process.env.PUZZLE===z)await f(z)};
const remakes=(p,z,r)=>p.evaluate(async([z,r])=>{const P=z==='3x3'?CubeCheck:z==='2x2'?await import('./two/model.mjs'):{solved:PyraminxSaved.solved,replay:(c,t)=>PyraminxSaved.replay(c,t)},state=P.replay(P.solved,r.scramble.split(' '));return ScrambleNames.id(z,ScrambleNames.shelved(z,state))===r.positionId},[z,r]);
// What was turned, from the scramble, ends with it solved, and no turn is before the last.
const solves=(p,z,r)=>p.evaluate(async([z,r])=>{const taps=(await import('./history/attempts.mjs')).unpackTurns(z,r.turns),P=z==='3x3'?CubeCheck:z==='2x2'?await import('./two/model.mjs'):{solved:PyraminxSaved.solved,replay:(c,t)=>PyraminxSaved.replay(c,t)},end=P.replay(P.solved,[...r.scramble.split(' '),...taps.map(v=>v[0])]),n=z==='2x2'?4:9;return taps.every(([,ms],i)=>ms>=(i?taps[i-1][1]:0))&&end.match(RegExp('.{'+n+'}','g')).every(s=>s===s[0].repeat(n))},[z,r]);
const sol={'3x3':"R U R' U' F2 r U M' D2 x L F' R2 U B D' L2 F R' U2",'2x2':"R U R' U' F2 R U' F R2 U' F'",pyraminx:"R L' U B' R' L U' B u l'"};
const T='.cs-times ',act=a=>T+'[data-action="'+a+'"]';
// Starts on My Times, and puts a time in the boxes.
const start=async g=>{await g.go('myTimes');await g.p.waitForSelector(act('add'))},time=async(g,sec,min)=>{await g.p.click(act('add'));if(min)await g.p.fill(T+'[data-field=min]',min);await g.p.fill(T+'[data-field=sec]',sec)};
const rows=g=>g.p.$$eval(T+'.rows [data-action=time]',b=>b.map(b=>[b.querySelector('b').textContent,b.querySelector('strong').textContent,b.querySelector('em').textContent])).catch(()=>[]),listed=async(g,n)=>{await g.p.waitForSelector(T+'main[data-page=list]');await g.p.waitForFunction(n=>document.querySelector('.cs-times')?.firstElementChild?.shadowRoot.querySelectorAll('[data-action=time]').length===n,n);return rows(g)};
const save=g=>g.p.click(act('save')),foot='1 Camera-Shy Vanishing Bigfoot';
const tests={
 'a time with no cube is Bigfoot’s, and can have its cube put in afterwards':each(async z=>{
  const g=await open(z),{p}=g;await start(g);await time(g,'');assert(await p.isDisabled(act('save')));
  for(const bad of ['abc','1.2345','-3','0','1e3']){await p.fill(T+'[data-field=sec]',bad);assert(await p.isDisabled(act('save')),bad)}
  await p.fill(T+'[data-field=min]','1');await p.fill(T+'[data-field=sec]','60');assert(await p.isDisabled(act('save')),'60 seconds past a minute');await p.fill(T+'[data-field=sec]','2,5');await g.shot('add');await save(g);
  await p.waitForSelector(act('finish'));assert((await p.innerText(T+'main')).includes(foot));await g.shot('bigfoot');let [r]=await g.log('real');assert.deepEqual([r.ms,r.source,r.positionId,r.scramble,r.counted],[62500,'typed',undefined,undefined,true]);assert.equal((await g.list()).length,0);
  await p.click(act('tell'));await p.click(act('solution'));await p.fill(T+'textarea',sol[z]);await p.click(act('yes'));await g.shot('chosen');await save(g);const [row]=await listed(g,1),[e]=await g.list();
  assert.deepEqual([row[0],row[1],row[2]],['1:02.50',e.name,'★']);const now=await g.log('real');assert.equal(now.length,1);assert.equal(now[0].at,r.at);assert(await remakes(p,z,now[0]));assert.deepEqual(e.real,[{at:r.at,ms:62500}],'dated when it was done');assert(e.mine.turns.length,'their solution is kept with the cube');
  // The turns are kept with the time. They solve it, and say nothing about speed.
  assert(await solves(p,z,now[0]));await g.done()
 }),
 'a solution is run backwards, and a slip in it is found':each(async z=>{
  const g=await open(z),{p}=g;await start(g);await time(g,'31.20');await p.click(act('result-plus2'));await p.click(act('solution'));const text=T+'textarea',yes=act('yes');
  await p.fill(text,'R U Q');assert((await p.innerText(T+'[role=status]')).includes('3 · Q'));assert(await p.isHidden(yes)||await p.isDisabled(yes));
  await p.fill(text,"R R'");assert(await p.isDisabled(yes));await p.fill(text,sol[z]);const name=await p.innerText(T+'main h2');await g.shot('solution');
  // Back and in again keeps what they've typed, and the time with its +2.
  await p.click(act('back'));await p.click(act('solution'));assert.equal(await p.inputValue(text),sol[z]);await p.click(yes);assert.equal(await p.inputValue(T+'[data-field=sec]'),'31.20');await save(g);
  assert.deepEqual(await listed(g,1),[['33.20 (+2)',name,'★']]);const [r]=await g.log('real');assert.deepEqual([r.ms,r.penalty,r.moves>0],[31200,'plus2',true]);assert.deepEqual((await g.list())[0].real.map(v=>v.ms),[33200]);assert(!(await g.list())[0].auto);
  // The same one again is another time on the same cube.
  await time(g,'29');await p.click(act('saved'));await p.click(T+'[data-action=pick]');await save(g);assert.deepEqual(await listed(g,2),[['29.00',name,'★'],['33.20 (+2)',name,'']]);assert.equal((await g.list()).length,1);assert.equal((await g.list())[0].real.length,2);await g.shot('list');await g.done()
 }),
 'one that wasn’t finished needs no time':each(async z=>{
  const g=await open(z),{p}=g;await start(g);await time(g,'');await p.click(act('result-plus2'));assert(await p.isDisabled(act('save')),'a +2 needs a time');await p.click(act('result-dnf'));await save(g);await p.click(act('finish'));
  assert.deepEqual(await listed(g,1),[['DNF',foot,'']]);const [r]=await g.log('real');assert.deepEqual([r.ms,r.penalty,r.outcome],[undefined,'dnf','ended']);await g.done()
 }),
 'finding one Bigfoot leaves the others alone':each(async z=>{
  const g=await open(z),{p}=g;await start(g);for(const v of ['11','12','13']){await time(g,v);await save(g);await p.click(act('finish'));await p.waitForSelector(act('add'))}
  assert.deepEqual((await listed(g,3)).map(r=>r[1]),[foot,foot,foot]);assert.equal((await g.list()).length,0);await p.click(T+'[data-action=time] >> nth=1');await p.click(act('solution'));await p.fill(T+'textarea',sol[z]);await p.click(act('yes'));await save(g);
  const l=await listed(g,3),[e]=await g.list();assert.deepEqual(l.map(r=>r.slice(0,2)),[['13.00',foot],['12.00',e.name],['11.00',foot]]);await g.done()
 }),
 'a time can be added from the cube’s own page, with a solution that’s checked against it':each(async z=>{
  const g=await open(z),{p}=g,L='.cs-shelf ';await start(g);await time(g,'40');await p.click(act('solution'));await p.fill(T+'textarea',sol[z]);await p.click(act('yes'));await save(g);await listed(g,1);const [e]=await g.list();
  await g.go('myScrambles');await p.click(L+'.card .open');await p.click(L+'[data-action=addTime]');await p.fill(T+'[data-field=sec]','38.5');assert((await p.innerText(T+'main')).includes(e.name));assert.equal(await p.locator(act('change')).count(),0);
  await p.click(act('solution'));await p.fill(T+'textarea','R U');assert(await p.isDisabled(act('yes')));await g.shot('unsolved');await p.fill(T+'textarea',sol[z]);await g.shot('checked');await p.click(act('yes'));await save(g);
  // Back on the cube's page, with the new time on it.
  await p.waitForSelector(L+'[data-entry]');assert((await p.innerText(L+'main')).includes('38.50'));assert.deepEqual((await g.list())[0].real.map(v=>v.ms),[40000,38500]);const l=await g.log('real');assert.equal(l.length,2);assert(await remakes(p,z,l[0]));assert(await solves(p,z,l[0]));
  // A solution put in there on its own isn't a time, so it isn't in My Times.
  await g.go('myScrambles');await p.click(L+'.card .open');const mine=p.locator(L+'[data-action=enterMine]');if(!await mine.isVisible())await p.click(L+'[data-part=mine], '+L+'details:has([data-action=enterMine]) summary').catch(()=>{});await mine.click();await p.fill(L+'textarea',sol[z]);await p.click(L+'[type=submit]');await p.waitForSelector(L+'[data-entry]');await start(g);assert.equal((await listed(g,2)).length,2);await g.done()
 }),
 'the coach learns from a 3×3 solution that’s been typed in, and from nothing else':async()=>{
  // Solved the way the lessons teach, so it's one the coach knows.
  const taught="B D R D R D2 B2 D2 R2 D F2 L2 D B D B' D' B D B' D' B D B' D' D' R D R' D' R D R' D' R D R' D' D2 L D L' D' L D L' D' L D L' D' L D L' D' L D L' D' F D F' D' F D F' D D' B' D' B D R D R' D' D2 D' R' D' R D F D F' D' D' D' F' D' F D L D L' D' D' D B D B' D' L' D' L D2 B R D R' D' B' B R D R' D' B' R D R' D R D D R' D D F D' B' D F' D' B F U F' U' F U F' U' F U F' U' F U F' U' D F U F' U' F U F' U' F U F' U' F U F' U' D F U F' U' F U F' U' F U F' U' F U F' U' D2",g=await open('3x3'),{p}=g,seen=()=>p.evaluate(()=>JSON.parse(localStorage['cubeQuest.coach.v1']||'{"solves":[]}').solves.length);
  await start(g);await time(g,'90');await save(g);await p.click(act('finish'));assert.equal(await seen(),0);await time(g,'88');await p.click(act('solution'));await p.fill(T+'textarea',taught);await p.click(act('yes'));await save(g);await listed(g,2);assert.equal(await seen(),1);await g.done()
 },
 'a cube can be put in by its colours or its turns, and the time is still there afterwards':each(async z=>{
  const g=await open(z),{p}=g;await start(g);await time(g,'44.4');await p.click(act('scan'));await p.waitForSelector('.cs-enter [data-action=moves]');assert.equal(await p.locator('.cs-enter .picks').count(),0,'it’s for this puzzle only');
  await p.click('.cs-enter [data-action=back]');await p.waitForSelector(T+'[data-field=sec]');assert.equal(await p.inputValue(T+'[data-field=sec]'),'44.4');await p.click(act('scan'));await p.click('.cs-enter [data-action=moves]');await p.fill('.cs-enter textarea',z==='pyraminx'?"R U' L B":"R U F2 R' U2 F");await p.click('.cs-enter [type=submit]');
  await p.waitForSelector(act('change'));await save(g);const [row]=await listed(g,1),[e]=await g.list(),[r]=await g.log('real');assert.equal(row[1],e.name);assert(await remakes(p,z,r));assert.equal(r.turns,undefined,'nobody knows what they turned');await g.done()
 }),
 'one can be put right, left out of My Stats, or deleted':each(async z=>{
  const g=await open(z),{p}=g;await start(g);await time(g,'20');await p.click(act('solution'));await p.fill(T+'textarea',sol[z]);await p.click(act('yes'));await save(g);await listed(g,1);await time(g,'25');await save(g);await p.click(act('finish'));
  const first=T+'[data-action=time] >> nth=1';await listed(g,2);await p.click(first);assert.equal(await p.locator(act('count')).count(),0,'not until My Stats goes by it');await p.click(act('back'));await p.evaluate(async z=>{const r=(await SolveLog.latest(z,'real',9)).rows||await SolveLog.latest(z,'real',9);await SolveLog.count(r.find(r=>r.ms===20000).id,false)},z);await p.click(act('back'));await start(g);assert.deepEqual((await listed(g,2)).map(r=>r[2]),['★','Not counted']);assert.equal((await g.log('real')).find(r=>r.ms===20000).counted,false);
  await p.click(first);await p.fill(T+'[data-field=sec]','21.5');await p.click(act('result-dnf'));await save(g);assert.equal((await listed(g,2))[1][0],'DNF (21.50)');assert.deepEqual((await g.list())[0].real,[],'a DNF isn’t one of the cube’s times');
  let l=await g.log('real');assert.equal(l.length,2);assert.equal(l.find(r=>r.penalty).counted,false,'it’s still not counted');
  await p.click(first);await p.click(act('result-'));await save(g);await listed(g,2);assert.deepEqual((await g.list())[0].real.map(v=>v.ms),[21500]);
  await p.click(first);await p.click(act('delete'));await p.click('#confirmBox button.danger, #confirmYes, dialog[open] button >> nth=-1');await listed(g,1);assert.deepEqual((await g.list())[0].real,[]);assert.equal((await g.log('real')).length,1);await g.done()
 }),
 'two the same length are told apart, and one that’s only looked at stays exactly as it was':each(async z=>{
  const g=await open(z),{p}=g,add=async sec=>{await time(g,sec);await p.click(act('solution'));await p.fill(T+'textarea',sol[z]);await p.click(act('yes'));await save(g)};await start(g);
  // One from before there was a My Times, which only the cube knows about, then two more the same length.
  await add('12.34');await listed(g,1);const [e]=await g.list(),[r]=await g.log('real');assert.equal(e.real[0].at,r.at);
  await start(g);await add('12.34');await listed(g,2);const before=(await g.list())[0].real;assert.equal(before.length,2);
  const two=(await g.log('real')).sort((a,b)=>a.at-b.at);assert.deepEqual(before.map(v=>v.at).sort(),two.map(v=>v.at));
  // The later one is first in the list, and only that one goes.
  await p.click(T+'[data-action=time] >> nth=0');await p.click(act('delete'));await p.click('#confirmBox button.danger, #confirmYes, dialog[open] button >> nth=-1');await listed(g,1);
  assert.deepEqual((await g.list())[0].real.map(v=>v.at),[two[0].at]);assert.deepEqual((await g.log('real')).map(v=>v.at),[two[0].at]);
  // Thousandths aren't shown, and saving without changing anything doesn't lose them.
  for(const [sec,ms] of [['12.345',12345],['59.999',59999]]){await add(sec);await listed(g,2);await p.click(T+'[data-action=time] >> nth=0');await save(g);await listed(g,2);assert.equal((await g.log('real')).sort((a,b)=>b.at-a.at)[0].ms,ms);
   await p.click(T+'[data-action=time] >> nth=0');await p.click(act('delete'));await p.click('#confirmBox button.danger, #confirmYes, dialog[open] button >> nth=-1');await listed(g,1)}
  await g.done()
 }),
 'one that’s no longer in My Scrambles takes nothing else with it, however near the other is':each(async z=>{
  const g=await open(z),{p}=g,add=async()=>{await time(g,'12.34');await p.click(act('solution'));await p.fill(T+'textarea',sol[z]);await p.click(act('yes'));await save(g)};await start(g);await add();await listed(g,1);
  const wipe=()=>p.evaluate(async z=>{for(const e of z==='3x3'?CubeLibrary.list().filter(e=>!e.builtIn):[])CubeLibrary.remove(e.id);if(z==='2x2'){const s=(await import('./two/shelf.mjs')).shelf(localStorage);for(const e of s.list())s.remove(e.id)}if(z==='pyraminx'){const s=PyraminxSaved.shelf(localStorage);for(const e of s.list())s.remove(e.id)}},z);
  await wipe();assert.equal((await g.list()).length,0);await start(g);await add();await listed(g,2);const [e]=await g.list(),two=(await g.log('real')).sort((a,b)=>a.at-b.at);assert(two[1].at-two[0].at<5000||process.env.SLOW,'near enough to be mistaken');assert.deepEqual(e.real.map(v=>v.at),[two[1].at]);
  await p.click(T+'[data-action=time] >> nth=1');await p.click(act('delete'));await p.click('#confirmBox button.danger, #confirmYes, dialog[open] button >> nth=-1');await listed(g,1);assert.deepEqual((await g.list())[0].real.map(v=>v.at),[two[1].at]);assert.deepEqual((await g.log('real')).map(v=>v.at),[two[1].at]);await g.done()
 }),
 'one from Full Solve goes from both when it’s deleted':each(async z=>{
  const g=await open(z),{p}=g;await g.go();await g.tap('practice');await g.tap('screen');await g.begin('any');await p.click('[data-act=clock]');await p.waitForTimeout(300);const {run}=await g.game(),path=run.path;await g.turns(back(path));await p.waitForSelector('.gameKept');
  const [r]=await g.until(1),[e]=await g.list();assert.equal(e.plays.length,1);assert.equal(e.plays[0].at,r.at);await start(g);await p.click(act('ways-screen')).catch(()=>{});await listed(g,1);await p.click(T+'[data-action=time]');await p.click(act('delete'));await p.click('#confirmBox button.danger, #confirmYes, dialog[open] button >> nth=-1');await p.waitForSelector(T+'main[data-page=list]');await p.waitForFunction(()=>!document.querySelector('.cs-times').firstChild.shadowRoot.querySelector('[data-action=time]'));
  assert.equal((await g.list())[0].plays.length,0);assert.equal((await g.log()).length,0);await g.done()
 }),
 'solves on screen are in their own list, and a Competition go can’t be changed':each(async z=>{
  const g=await open(z),{p}=g;await g.go();
  await p.evaluate(async z=>{const n=z==='2x2'?'URF':'URFL',w=z==='pyraminx'?['R','U',"L'",'B']:['R','U','F2'],cube=z==='3x3'?CubeLibrary.read(w.join(' ')).cube:z==='2x2'?(await import('./two/model.mjs')).replay((await import('./two/model.mjs')).solved,w):PyraminxSaved.replay(PyraminxSaved.solved,w);
   for(let i=0;i<23;i++)await SolveLog.add({puzzle:z,cube,scramble:w.join(' '),surface:'screen',ms:10000+i*1000,at:1700000000000+i*1000,...i===22?{mode:'competition'}:{}});await SolveLog.add({puzzle:z,cube,scramble:w.join(' '),surface:'screen',at:1700000900000})},z);
  await start(g);assert.equal((await rows(g)).length,0);await p.click(act('ways-screen'));const l=await listed(g,20);assert.deepEqual([l[0][0],l[0][2]],['32.00','Competition']);assert.equal(await p.locator(act('add')).count(),0);await p.click(act('more-times'));const all=await listed(g,23);assert.deepEqual([all[22][0],all[22][2]],['10.00','★']);assert(await p.isHidden(act('more-times')));
  await p.click(T+'[data-action=time] >> nth=0');assert.equal(await p.locator(act('save')+','+act('delete')+','+act('count')).count(),0);await p.click(act('back'));await listed(g,20);await p.click(T+'[data-action=time] >> nth=3');assert.equal(await p.locator(T+'[data-field=sec]').count(),0,'the game’s own times stay as they were');assert.equal(await p.locator(act('delete')).count(),1);await g.done()
 }),
 'it fits a small phone in every language, and says so if it can’t be read':async()=>{
  for(const lang of ['cy','es','zh-Hans','ja']){const g=await open('pyraminx',{lang}),{p}=g;await p.setViewportSize({width:320,height:568});await start(g);const fits=()=>p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth);assert(await fits(),lang);await p.click(act('add'));assert(await fits(),lang);await g.shot('small_'+lang);await p.click(act('solution'));await p.fill(T+'textarea',sol.pyraminx);assert(await fits(),lang);await p.click(act('yes'));assert(await fits(),lang);await p.click(act('back'));await g.done()}
  const g=await open('3x3'),{p}=g;await p.addInitScript(()=>{IDBFactory.prototype.open=()=>{throw Error('off')}});await g.go('myTimes');await p.waitForSelector(T+'[role=alert]');await g.done()
 }
};
let bad=0;for(const [name,f] of Object.entries(tests))if(!process.env.ONLY||name.includes(process.env.ONLY))try{await f();console.log('ok',name)}catch(e){bad++;if(last&&pictures)await last.p.screenshot({path:pictures+'/failed.png'}).catch(()=>{});if(last)console.log(last.errors,(await last.p.innerText('#solo').catch(()=>'')).slice(0,90));console.log('FAIL',name,'\n ',(e.stack||'').slice(0,900))}
await browser.close();server.close();console.log(bad?bad+' failed':'all passed');process.exit(bad?1:0);
