// The hint button on a 3×3 in Full Solve, in practice on screen. Run with: node tests/hint-button.mjs. PICTURES=dir keeps pictures. ONLY="text" runs one.
import assert from 'node:assert/strict';import {createServer} from 'node:http';import {readFile} from 'node:fs/promises';import {createRequire} from 'node:module';
const {chromium}=createRequire(import.meta.url)('playwright'),root=new URL('../',import.meta.url),types={html:'text/html',js:'text/javascript',mjs:'text/javascript',css:'text/css',json:'application/json',svg:'image/svg+xml',woff2:'font/woff2'};
const server=createServer(async(q,r)=>{const n=new URL(q.url,'http://x').pathname.slice(1)||'index.html';try{let b=await readFile(new URL(n,root));if(n==='quest.js')b=String(b).replace('function learnGo(','window.peek=code=>eval(code);function learnGo(');r.setHeader('Content-Type',types[n.split('.').pop()]||'application/octet-stream');r.end(b)}catch{r.statusCode=404;r.end()}}).listen(0,'127.0.0.1');await new Promise(r=>server.once('listening',r));
const url='http://127.0.0.1:'+server.address().port+'/',browser=await chromium.launch({executablePath:process.env.CHROMIUM}),dir=process.env.PICTURES;
async function open({settings,puzzle='3x3',mode='practice',calm=true,size=[390,760],run}={}){
 const c=await browser.newContext({viewport:{width:size[0],height:size[1]},serviceWorkers:'block',hasTouch:true,reducedMotion:calm?'reduce':'no-preference'}),p=await c.newPage(),errors=[];p.setDefaultTimeout(20000);p.on('pageerror',e=>errors.push(e.message));
 await p.addInitScript(([s,r])=>{if(localStorage.getItem('t'))return;localStorage.setItem('t','1');localStorage.setItem('cubeQuest.firstMosaic.v1','1');if(s)localStorage.setItem('studio2.settings',JSON.stringify(s));if(r)localStorage.setItem('cubeQuest.game.solveACube.v1',JSON.stringify({version:1,run:r,left:[],done:{},used:{},real:{},way:'screen',mode:'practice'}))},[settings,run]);
 await p.goto(url);await p.waitForSelector('.newHome .ch-door');await p.evaluate(z=>cubeHost.go('solveACube',{puzzle:z}),puzzle);
 const begin=async()=>{for(const a of [mode,'easy','begin'])await p.click('#solo [data-act='+a+']')};
 return {p,errors,begin,key:p.locator('#solo .hintKey'),strip:p.locator('#solo .hintStrip'),move:m=>p.evaluate(m=>peek('gameTurn('+JSON.stringify(m)+')'),m),undo:()=>p.click('#solo [data-do=undo]'),hint:()=>p.evaluate(()=>peek('gameRun.hint&&JSON.parse(JSON.stringify(gameRun.hint))')),
  saved:()=>p.evaluate(()=>JSON.parse(localStorage.getItem('cubeQuest.game.solveACube.v1'))),shot:async n=>{if(dir)await p.screenshot({path:dir+'/'+n+'.png'})},async done(){assert.deepEqual(errors,[]);await c.close()}}
}
const purple=p=>p.evaluate(()=>{const c=document.querySelector('.viewport canvas'),d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let n=0;for(let i=0;i<d.length;i+=4)if(d[i]>110&&d[i]<160&&d[i+1]<60&&d[i+2]>190)n++;return n});
const nearly={level:'easy',path:["F'"],ms:90000,timed:true,turns:[{turns:['U'],cost:1,ms:1000},{turns:["U'"],cost:1,ms:2000}]};
const tests={
 'the first press says where, the second shows the turn, and making it switches it off':async()=>{
  const g=await open(),{p}=g;await g.begin();await g.shot('before');const cube=await p.evaluate(()=>peek('gameRun.state().join()'));assert.equal(await g.key.getAttribute('aria-pressed'),'false');assert.equal(await purple(p),0);
  await g.key.click();assert.match(await g.strip.innerText(),/Hint for layer by layer\s+(Join the star with this white edge|Match the white cross)/);assert.equal(await g.key.getAttribute('aria-pressed'),'true');await g.shot('first');
  const h=await g.hint();assert(h.stars,'there’s a star');assert(await purple(p)>100,'and it’s drawn');
  await g.key.click();assert.match(await g.strip.innerText(),/Turn the (front|back|top|bottom|right side|left side) like this, [URFDLB][′2]?\. Now you do it\./);await g.shot('second');
  assert.equal(await p.evaluate(()=>peek('gameRun.state().join()')),cube,'nothing’s been turned');assert.equal((await g.saved()).run.helped,undefined,'it isn’t written down before there’s a turn');
  await g.move(h.at.move[1]==='2'?h.at.move[0]:h.at.move);if(h.at.move[1]==='2'){assert.equal(await g.strip.count(),1,'half of it');await g.move((await g.hint()).at.move)}
  assert.equal(await g.strip.count(),0,'it’s off again');assert.equal(await g.key.getAttribute('aria-pressed'),'false');assert.equal((await g.saved()).run.helped,true);
  // Any other turn, and Undo, switch it off as well.
  await g.key.click();assert.equal(await g.strip.count(),1);const other=['U','R','F'].find(f=>f!==undefined);await g.move(other);assert.equal(await g.strip.count(),0);await g.key.click();await g.undo();assert.equal(await g.strip.count(),0);
  // It’s still a helped one when they come back to it, and not once they start it again.
  await p.reload();await p.waitForSelector('.newHome .ch-door');assert.equal((await g.saved()).run.helped,true);await g.done()},
 'a half turn can be made in one or as two quarters':async()=>{
  for(const list of [['F2'],['F','F'],["F'","F'"]]){const g=await open({run:{...nearly,path:['F2']}}),{p}=g;await p.click('#solo [data-act=practice]');await p.locator('#solo [data-act^=left],#solo [data-act^=carry],#solo [data-act^=run]').first().click();await p.waitForSelector('#solo .hintKey');await g.key.click();await g.key.click();assert.equal((await g.hint()).at.move,'F2');
   await g.move(list[0]);if(list[1]){assert.equal(await g.strip.count(),1,'half of it');assert.equal((await g.hint()).at.move,list[0]);await g.move(list[1])}await p.waitForSelector('#solo .gameNumbers');await g.done()}},
 'following it all the way solves the cube, held any way up':async()=>{
  const g=await open(),{p}=g;await g.begin();
  const got=await p.evaluate(()=>peek(`(()=>{const out=[],tip=['x','y',"z'",'x2'];let n=0;while(gameRun&&phase==='play'&&n<260){const run=gameRun;gameHint();const h=run.hint;if(!h)return 'no hint at '+n;if(h.at.undo)return 'undo at '+n;
   if(h.stars){const s=run.state();if(s[h.stars[0].n]!==s[h.stars[1].n])return 'colours at '+n}
   if(n%9===4)run.hold=[tip[n%4]];gameHint();const strip=document.querySelector('.hintStrip')?.textContent||'',shown=gameDrawn(run.hint.at.move);if(!strip.includes(shown.replace("'",'′')))return strip+' '+shown;
   gameTurn(shown);n++}return n})()`));
  assert(Number.isInteger(got)&&got>40,String(got));await p.waitForSelector('#solo h2');assert.match(await p.locator('#solo').innerText(),/You did it|solved|Solved/i);await g.shot('solved');await g.done()},
 'a finished piece is brought together for a moment, then it’s gone':async()=>{
  const g=await open({calm:false}),{p}=g;await g.begin();
  for(let k=0;k<40;k++){await g.key.click();const h=await g.hint();if(h.at.joins&&h.at.move[1]!=='2'){await g.shot('join-before');await g.key.click();await p.waitForTimeout(650);await g.shot('join-shown');await p.waitForTimeout(1100);await g.move(h.at.move);await p.waitForTimeout(400);assert(await purple(p)>100,'whole');await g.shot('join-after');await p.waitForTimeout(1900);assert.equal(await purple(p),0);return g.done()}
   await g.move(h.at.move);await p.waitForTimeout(260);if(await g.strip.count()){await g.move((await g.hint()).at.move);await p.waitForTimeout(260)}}
  assert.fail('no star joined')},
 'a piece that’s out of sight is shown, and the cube comes back':async()=>{
  const g=await open({calm:false}),{p}=g;await g.begin();let seen=0;
  for(let k=0;k<30&&seen<2;k++){await g.key.click();const h=await g.hint(),view=await p.evaluate(()=>peek('hintView(hintStars())'));
   if(view){seen++;const home=()=>p.evaluate(()=>peek('(()=>{const c=document.querySelector(".viewport canvas"),was=c.toDataURL();renderCube(c,gameSeen(gameRun.state()),"",0,{...camera,meet:hintStars()});return was===c.toDataURL()})()'));await p.waitForTimeout(1600);if(seen===1)await g.shot('glance');assert(!await home(),'looking round');await p.waitForTimeout(2600);assert(await home(),'back again')}
   await g.move((await g.hint()).at.move);await p.waitForTimeout(260);if(await g.strip.count()){await g.move((await g.hint()).at.move);await p.waitForTimeout(260)}}
  assert(seen,'one was out of sight');await g.done()},
 'a hinted solve is kept, but never as a best time':async()=>{
  const g=await open({run:nearly}),{p}=g;await p.click('#solo [data-act=practice]');await p.locator('#solo [data-act^=left],#solo [data-act^=carry],#solo [data-act^=run]').first().click();await p.waitForSelector('#solo .hintKey');
  await g.key.click();await g.shot('last');await g.move('F');await p.waitForSelector('#solo .gameNumbers');const text=await p.locator('#solo').innerText();assert.match(text,/You had a hint/);await g.shot('hinted');const s=await g.saved();assert.equal(s.done.easy.n,1);assert.equal(s.done.easy.ms,undefined);
  const row=await p.evaluate(async()=>{const r=await SolveLog.latest('3x3','screen',5);return {helped:r[0].helped,ms:r[0].ms>0}});assert.deepEqual(row,{helped:true,ms:true});await g.done()},
 'a hint on screen still counts when it’s finished on a real cube, and no list calls that time the fastest':async()=>{
  const timed=async p=>{await p.click('#solo [data-act=start]');await p.waitForSelector('.rt[data-state=run]');await p.waitForTimeout(650);await p.mouse.click(30,30);await p.click('#solo [data-act=solved]');await p.waitForSelector('#solo .gameNumbers')};
  const entry=p=>p.evaluate(()=>{const {id,cube,real,name}=CubeLibrary.list().find(e=>e.real?.length);return {id,cube,name,real:real.map(r=>({ms:r.ms,helped:!!r.helped}))}}),home=async p=>{await p.goto(url);await p.waitForSelector('.newHome .ch-door')};
  const look=async(p,e)=>{await p.evaluate(id=>peek('openPage(()=>cubePage("saved","3x3",undefined,'+JSON.stringify(id)+'))'),e.id);await p.waitForSelector('.cs-shelf .stats li');return {first:await p.locator('.cs-shelf .stats li').first().innerText(),best:await p.locator('.cs-shelf .stats li.best').allInnerTexts(),help:await p.locator('.cs-shelf .stats li:has-text("help")').count()}};
  // From a level, with nothing to beat.
  const g=await open(),{p}=g;await g.begin();await p.waitForSelector('#solo .hintKey');await g.key.click();await p.click('#solo [data-act=own]');await timed(p);
  assert.match(await p.locator('#solo').innerText(),/You had a hint/);assert.equal(await p.locator('#solo .gameNumbers').innerText().then(s=>/best/i.test(s)),false);assert.equal((await g.saved()).real.easy.ms,undefined);
  assert.equal(await p.evaluate(async()=>(await SolveLog.latest('3x3','real',5))[0].helped),true);
  let e=await entry(p);assert.deepEqual(e.real.map(r=>r.helped),[true]);await home(p);let seen=await look(p,e);assert.deepEqual(seen.best,[]);
  // A version that doesn't know about help rewrites the times it finds, so none with help are where it looks, on the phone or in a backup.
  const older=(p,n)=>p.evaluate(()=>{const row=CubeLibrary.backup().entries.find(e=>e.helpedReal),kept=JSON.parse(localStorage['cubeQuest.scrambles.real.v1']||'{"entries":{}}').entries;return [(row.real||[]).length,(kept[row.id]?.real||[]).length,row.helpedReal.length]}).then(v=>assert.deepEqual(v,n));await older(p,[0,0,1]);await g.shot('real-hinted');
  // From My Scrambles, without a hint: that one is a best.
  const from=async(hint)=>{await p.locator('.cs-shelf [data-action=fullSolve]').first().click();const at=p.locator('#solo [data-act=screen]:visible');if(await at.count())await at.click();await p.click('#solo [data-act=begin]');await p.waitForSelector('#solo .hintKey');if(hint)await g.key.click();await p.click('#solo [data-act=own]')};
  await from(false);await timed(p);assert.doesNotMatch(await p.locator('#solo').innerText(),/You had a hint/);e=await entry(p);assert.deepEqual(e.real.map(r=>r.helped),[true,false]);await home(p);seen=await look(p,e);assert.equal(seen.best.length,1);
  // With one to beat, which is made slow so that the next is quicker.
  await p.evaluate(()=>{const k='cubeQuest.scrambles.real.v1',v=JSON.parse(localStorage[k]);for(const e of Object.values(v.entries))for(const r of e.real)if(!r.helped)r.ms=90000;localStorage[k]=JSON.stringify(v)});await home(p);await look(p,e);
  await from(true);await p.waitForSelector('.rt');assert.match(await p.locator('.rt').innerText(),/1:30/);await timed(p);const won=await p.locator('#solo').innerText();assert.match(won,/You had a hint/);assert.match(won,/1:30/,'the best is still theirs');
  const check=async p=>{const e=await entry(p);assert.deepEqual(e.real.map(r=>r.helped),[true,false,true]);await home(p);const s=await look(p,e);assert.equal(s.best.length,1);await older(p,[1,1,2]);assert.match(s.best[0],/1:30/);assert.match(s.first,/1:30/)};await check(p);
  // And in a backup, put on a phone with nothing on it.
  const box=async p=>{await home(p);await p.evaluate(()=>cubeHost.go('settings'));await p.click('#openBackup');await p.waitForSelector('#backupBox[open]')};await box(p);const [d]=await Promise.all([p.waitForEvent('download'),p.click('#backup')]),file=await readFile(await d.path());
  const two=await open(),q=two.p;await box(q);await q.setInputFiles('#backupFile',{name:'b.json',mimeType:'application/json',buffer:file});await q.waitForSelector('#confirmBox[open]');await q.click('#ok');await q.waitForFunction(()=>/^Restored/.test(document.querySelector('#backupNote').textContent));await check(q);
  await two.done();await g.done()},
 'it’s only in practice, on a 3×3':async()=>{
  const g=await open({puzzle:'2x2'});await g.begin();await g.p.waitForSelector('.viewport canvas');assert.equal(await g.key.count(),0);await g.done();
  const q=await open({mode:'competition'});await q.begin();await q.p.waitForTimeout(600);assert.equal(await q.key.count(),0);await q.done()},
 'in OLL and PLL practice, and on the 2×2’s, it shows the next turn and it isn’t from memory':async()=>{
  for(const [puzzle,id] of [['3x3','t-perm'],['2x2','sune']]){
   const g=await open({puzzle}),{p}=g;await p.goto(url);await p.waitForSelector('.newHome .ch-door');await p.evaluate(z=>peek('openGame("cases",{puzzle:'+JSON.stringify(z)+'})'),puzzle);await p.waitForSelector('#solo [data-act]');
   const all=await p.evaluate(z=>(z==='3x3'?CubeCases.stepsBig():CubeCases.steps()).flatMap(s=>s.list.map(e=>({id:e.id,group:e.group,moves:e.moves}))),puzzle),e=all.find(e=>e.id===id)||all[3];
   if(puzzle==='3x3')await p.click('#solo [data-act="group-'+e.group+'"]');await p.click('#solo [data-act="case-'+e.id+'"]');await p.click('#solo [data-act=memory]');await p.waitForSelector('#solo .hintKey');
   for(let n=0;n<40&&await g.key.count();n++){await g.key.click();const h=await g.hint();assert(h.at.move,JSON.stringify(h));if(n<1){assert.equal(h.step,2);assert((await g.strip.innerText()).includes(e.moves[0].replace("'",'′')));await g.shot('case-'+puzzle);
     // The wrong one, and it says so.
     const off=e.moves[0][0]==='R'?'F':'R';await g.move(off);await g.key.click();assert.match(await g.strip.innerText(),/went another way/);await g.undo();await g.key.click()}
    await g.move((await g.hint()).at.move);if(await p.evaluate(()=>!!peek('gameRun.locked')))break}
   await p.waitForSelector('#solo .gameWon');const got=(await p.evaluate(z=>JSON.parse(localStorage.getItem('cubeQuest.game.cases'+(z==='2x2'?'.2x2':'')+'.v1')),puzzle)).cases[e.id];assert.equal(got.s,1,puzzle+' followed, not from memory');await g.done()}},
 'it fits in every language, in day and night mode':async()=>{
  await Promise.all([{},{cy:true},{lang:'es'},{lang:'zh-Hans'},{lang:'ja'}].flatMap(s=>[[390,760],[320,568]].map(async size=>{const g=await open({settings:{...s,night:size[0]===320},size}),{p}=g;await g.begin();await p.evaluate(()=>document.fonts.ready);const h0=await p.locator('#solo .gameHead').evaluate(e=>e.getBoundingClientRect().height);
   for(const n of [1,2]){await g.key.click();const r=await p.evaluate(()=>{const b=document.querySelector('.hintStrip'),k=document.querySelector('.hintKey').getBoundingClientRect();return {head:document.querySelector('.gameHead').getBoundingClientRect().height,wide:b.scrollWidth-b.clientWidth,bottom:k.bottom-innerHeight,key:k.width,page:document.documentElement.scrollWidth-innerWidth,ink:getComputedStyle(b).color}});
    await g.shot('fit-'+(s.lang||(s.cy?'cy':'en'))+'-'+size[0]+'-'+n);assert(r.wide<=1&&r.page<=0&&r.key>=40,JSON.stringify([s,size,r]));assert(r.head-h0<22,JSON.stringify([s,size,h0,r]));if(size[0]===390)assert(r.bottom<=0,JSON.stringify([s,size,r]))}
   await g.done()})))}
};
let bad=0;for(const [name,f] of Object.entries(tests)){if(process.env.ONLY&&!name.includes(process.env.ONLY))continue;try{await f();console.log('ok   '+name)}catch(e){bad++;console.log('FAIL '+name+'\n'+(e.stack||e).slice(0,900))}}
console.log(bad?bad+' failed':'all passed');await browser.close();server.close();process.exit(bad?1:0);
