// A scramble sent from one phone and opened on another, for all three puzzles. Run: node tests/send-scramble.mjs
import assert from 'node:assert/strict';import http from 'node:http';import fs from 'node:fs';import path from 'node:path';import {createRequire} from 'node:module';
const {chromium}=createRequire(import.meta.url)('playwright'),root=path.resolve(import.meta.dirname,'..'),T={html:'text/html',js:'text/javascript',mjs:'text/javascript',css:'text/css',svg:'image/svg+xml',woff2:'font/woff2',json:'application/json',wasm:'application/wasm'};
const server=http.createServer((q,r)=>{const n=decodeURIComponent(new URL(q.url,'http://x').pathname).slice(1)||'index.html',f=path.join(root,n);if(!f.startsWith(root)||!fs.existsSync(f)){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':T[n.split('.').pop()]||'application/octet-stream'});r.end(fs.readFileSync(f))}).listen(0,'127.0.0.1');
await new Promise(r=>server.once('listening',r));const url='http://127.0.0.1:'+server.address().port+'/',browser=await chromium.launch(),mixes={'3x3':"R U2 F' L D",'2x2':"R U' F2",pyraminx:"R L' U B u"};
const phone=async({allow=true,lang,size=[390,844],hash='',share='copy'}={})=>{
 const context=await browser.newContext({viewport:{width:size[0],height:size[1]},serviceWorkers:'block',reducedMotion:'reduce'}),p=await context.newPage(),errors=[];p.setDefaultTimeout(9000);p.on('pageerror',e=>errors.push(e.message));
 await p.addInitScript(([allow,lang,share])=>{if(!localStorage.test){localStorage.test='1';localStorage['cubeQuest.firstMosaic.v1']='1';if(allow)localStorage['studio2.adult']=JSON.stringify({allow:true});if(lang)localStorage['studio2.settings']=JSON.stringify(lang==='cy'?{cy:true}:{lang})}
  window.sent=[];Object.defineProperty(navigator,'share',{configurable:true,value:share==='share'?async d=>{sent.push(d)}:undefined});Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async t=>{if(share==='none')throw Error('no');sent.push({text:t})}}})},[allow,lang,share]);
 await p.goto(url+hash);if(!hash)await p.waitForSelector('.newHome .ch-door');
 const g={p,box:()=>p.locator('.cs-enter textarea').inputValue(),text:()=>p.innerText('.cs-enter main'),puzzle:()=>p.getAttribute('.cs-enter main','data-puzzle'),
  save:z=>p.evaluate(([z,t])=>{const list=t.split(' ');if(z==='3x3')return CubeLibrary.put({...CubeLibrary.read(t),text:t});return null},[z,mixes[z]]),
  enter:async z=>{await p.evaluate(z=>cubeHost.go('myScrambles',{puzzle:z}),z);await p.click('.cs-shelf [data-action=enterPuzzle]');await p.click('.cs-enter [data-action=moves]');await p.waitForSelector('.cs-enter textarea')},
  done:async()=>{assert.deepEqual(errors,[]);await context.close()}};return g};
const made=async g=>{await g.p.click('.cs-enter form .pill');await g.p.waitForSelector('.cs-shelf main[data-entry]');return [await g.p.innerText('.cs-shelf .hero .called'),await g.p.textContent('.cs-shelf [data-part=scramble] output')]};
const open=async g=>g.p.locator('.cs-shelf [data-action=sendMix]');
const tests={
 'the same puzzle comes out at the other end, by its link and by pasting the whole message':async()=>{
  for(const z in mixes){
   const a=await phone();await a.enter(z);await a.p.fill('.cs-enter textarea',mixes[z]);const [name,turns]=await made(a);assert.equal(turns,mixes[z]);
   const b=await open(a);assert.equal(await b.getAttribute('aria-label'),'Send this scramble');assert(await b.isVisible(),'beside the heart, with nothing to open first');await b.click();await a.p.click('#confirmBox >> text=Continue');await a.p.waitForSelector('.cs-shelf >> text=Copied. Paste it into a message.');
   const [{text}]=await a.p.evaluate(()=>sent);assert.match(text,/^Try this scramble in Cube Solve Play!\n/);assert.equal(text.split('\n')[1],name);const hash=text.match(/#\S+/)[0];await a.done();
   // The link.
   const c=await phone({hash});await c.p.waitForSelector('.cs-enter textarea');assert.equal(await c.puzzle(),z);assert.equal(await c.box(),mixes[z]);assert.match(await c.text(),/Somebody sent you this scramble/);assert(!c.p.url().includes('#'),'opening it again later isn’t opening the link again');
   assert.equal(await c.p.evaluate(()=>CubeLibrary.list().length+Object.keys(localStorage).filter(k=>/2x2\.v1\.|scrambles\.pyraminx/.test(k)).length),0,'nothing is kept until they say');assert.deepEqual(await made(c),[name,mixes[z]]);await c.done();
   // The whole message, pasted while a different puzzle is showing.
   const d=await phone();await d.enter(z==='3x3'?'pyraminx':'3x3');await d.p.fill('.cs-enter textarea',text);await d.p.waitForSelector('.cs-enter main[data-puzzle="'+z+'"] textarea');assert.equal(await d.box(),mixes[z]);assert.deepEqual(await made(d),[name,mixes[z]]);await d.done()}},
 'a broken link says so, and ordinary turns are read as they always were':async()=>{
  for(const hash of ['#scramble=3x3.RUX','#scramble=4x4.RU','#scramble=','#scramble=2x2.'+'R'.repeat(5000),'#scramble=3x3.%3Cscript%3E']){const g=await phone({hash});await g.p.waitForSelector('.cs-enter textarea');assert.match(await g.text(),/hasn’t got a whole scramble/,hash.slice(0,40));assert(await g.p.isDisabled('.cs-enter form .pill'));await g.done()}
  const g=await phone({hash:'#scramble=3x3.R-R'});await g.p.waitForSelector('.cs-enter textarea');assert.match(await g.text(),/leave it solved/);assert(await g.p.isDisabled('.cs-enter form .pill'));await g.p.fill('.cs-enter textarea','R U\nF2');assert(await g.p.isEnabled('.cs-enter form .pill'));await g.p.fill('.cs-enter textarea','R U X');assert.match(await g.text(),/Check turn 3/);await g.done();
  const h=await phone({hash:'#somewhere'});await h.p.waitForSelector('.newHome .ch-door');await h.done()},
 'a link opened in the middle of something asks first':async()=>{const g=await phone(),{p}=g;await p.evaluate(()=>cubeHost.go('parFiveSolve',{puzzle:'3x3'}));await p.waitForSelector('#solo [data-act=start]');
  const go=()=>p.evaluate(()=>{location.hash='#scramble=2x2.RU-F2'});await go();await p.waitForSelector('#confirmBox[open]');assert.match(await p.innerText('#confirmBox'),/Open the scramble you were sent/);await p.click('#confirmBox button:not(#confirmGo):visible');assert(await p.isVisible('#solo [data-act=start]'));
  await go();await p.click('#confirmBox >> text=Open it');await p.waitForSelector('.cs-enter main[data-puzzle="2x2"] textarea');assert.equal(await g.box(),"R U' F2");await g.done()},
 'sharing waits for a grown-up, and the words are shown if they can’t be copied':async()=>{
  const g=await phone({allow:false});await g.enter('3x3');await g.p.fill('.cs-enter textarea',mixes['3x3']);await made(g);const b=await open(g);await b.click();await g.p.waitForTimeout(300);assert.deepEqual(await g.p.evaluate(()=>sent),[]);assert.equal(await g.p.locator('#confirmBox[open]').count(),0);await g.done();
  const h=await phone({share:'none'});await h.enter('3x3');await h.p.fill('.cs-enter textarea',mixes['3x3']);await made(h);await (await open(h)).click();await h.p.click('#confirmBox >> text=Continue');await h.p.waitForSelector('.cs-shelf >> text=Copy this into a message:');assert.match(await h.p.innerText('.cs-shelf .sent output'),/#scramble=3x3/);await h.done();
  const i=await phone({share:'share'});await i.enter('3x3');await i.p.fill('.cs-enter textarea',mixes['3x3']);await made(i);await (await open(i)).click();await i.p.click('#confirmBox >> text=Continue');await i.p.waitForFunction(()=>sent.length);assert.deepEqual(Object.keys((await i.p.evaluate(()=>sent))[0]),['text']);await i.done()},
 'one from a real competition is sent with the turns that were used there, once they’ve had their go at it':async()=>{
  for(const z in mixes){const g=await phone({share:'share'}),{p}=g,e=await p.evaluate(z=>{const e=WCASpeedCatalogue.lists[z][0];return {id:e.id,group:e.competition,scramble:e.scramble}},z);
   const show=async()=>{await p.goto(url);await p.waitForSelector('.newHome .ch-door');await p.evaluate(z=>cubeHost.go('myScrambles',{puzzle:z}),z);await p.click('.cs-shelf [data-action=famous]');const b=p.locator('.cs-shelf [data-id="'+e.id+'"]');if(!await b.isVisible())await p.click('.cs-shelf [data-event="'+e.group+'"] summary');await b.click();await p.waitForSelector('.cs-shelf main[data-entry^=wca-] [data-action=tryScreen]:enabled')};
   await show();assert.equal(await p.locator('.cs-shelf [data-action=sendMix]').count(),0,'not before');
   await p.click('.cs-shelf [data-action=goScreen]');await p.click('.rtCup');await p.click('[data-do=gameBack]');await p.click('[data-act=end]');await p.waitForSelector('[data-act=practise]');
   await show();await p.click('.cs-shelf [data-action=sendMix]');await p.click('#confirmBox >> text=Continue');await p.waitForFunction(()=>sent.length);const {text}=await p.evaluate(()=>sent[0]);assert(text.split('\n').some(l=>l.endsWith(': '+e.scramble)),z+': '+text+' | '+e.scramble);await g.done()}},
 'the longest that can be saved can be sent and opened, and one turn more is refused, not shortened':async()=>{
  const ru=n=>Array.from({length:n},(_,i)=>i%2?'U':'R'),put=async(turns,z='2x2')=>{const g=await phone({hash:'#scramble='+z+'.'+turns.join('').replaceAll("'",'-')});await g.p.waitForSelector('.cs-enter textarea');return g};
  for(const n of [512,513,1000]){const g=await put(ru(n));assert.equal((await g.box()).split(' ').length,n);await g.p.waitForSelector('.cs-enter form .pill:enabled');const [,turns]=await made(g);assert.equal(turns,ru(n).join(' '));
   const sent=await g.p.evaluate(t=>ScrambleShare.read(ScrambleShare.message({puzzle:'2x2',turns:t.split(' '),base:location.origin+'/',language:'en',name:'x'})).turns?.length,turns);assert.equal(sent,n);await g.done()}
  // 2,000 letters and spaces is the other limit: 334 pairs of R2 U come to one under it.
  const two=n=>{const out=[];let size=-1;for(let i=0;;i++){const m=i%2?'U':'R2';if(size+m.length+1>n)break;out.push(m);size+=m.length+1}return out};
  {const list=two(2000),g=await put(list);assert(list.join(' ').length>1995);await g.p.waitForSelector('.cs-enter form .pill:enabled');await made(g);await g.done()}
  for(const list of [ru(1001),[...two(2000),'R2','U2']]){const g=await put(list);assert.match(await g.text(),/hasn’t got a whole scramble/);assert(await g.p.isDisabled('.cs-enter form .pill'));assert((await g.box()).length<20,'the page isn’t filled with it');await g.done()}
  // Typed in rather than sent.
  const g=await phone();await g.enter('2x2');await g.p.fill('.cs-enter textarea',ru(1001).join(' '));assert(await g.p.isDisabled('.cs-enter form .pill'));await g.done()},
 'it fits a small phone in every language':async()=>{for(const lang of ['en','cy','es','zh-Hans','ja']){const g=await phone({lang,size:[320,568],hash:'#scramble=pyraminx.RL-UBu'}),{p}=g;await p.waitForSelector('.cs-enter .note2');await made(g);const b=await open(g);await b.scrollIntoViewIfNeeded();
  assert.deepEqual(await p.evaluate(()=>{const r=document.querySelector('.cs-shelf>div').shadowRoot,b=r.querySelector('[data-action=sendMix]');return [document.documentElement.scrollWidth>innerWidth,b.scrollWidth>b.clientWidth,b.offsetHeight<44]}),[false,false,false],lang);await g.done()}}
};
let bad=0;for(const [name,f] of Object.entries(tests)){if(process.env.ONLY&&!name.includes(process.env.ONLY))continue;try{await f();console.log('ok   '+name)}catch(e){bad++;console.log('FAIL '+name+' | '+String(e.stack).slice(0,900))}}
await browser.close();server.close();console.log(bad?bad+' failed':'all passed');process.exit(bad?1:0);
