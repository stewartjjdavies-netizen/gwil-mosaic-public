// Learn, Rate me and the Coach in the other four languages: nothing's left in English but the names, and a player's own words aren't touched.
import assert from 'node:assert/strict';import {createServer} from 'node:http';import {readFile} from 'node:fs/promises';import {createRequire} from 'node:module';
const {chromium}=createRequire(import.meta.url)('playwright'),root=new URL('../',import.meta.url),types={html:'text/html',js:'text/javascript',mjs:'text/javascript',css:'text/css',svg:'image/svg+xml',woff2:'font/woff2',json:'application/json',wasm:'application/wasm'};
const langs=['cy','es','zh-Hans','ja'];
// The list itself.
globalThis.window={};(0,eval)(await readFile(new URL('learn-words.js',root),'utf8'));const Words=window.LearnWords,source=await readFile(new URL('learn-words.js',root),'utf8');
for(const block of [...source.matchAll(/of `([^`]+)`/g)].map(m=>m[1]))for(const line of block.split('\n')){
 const cells=line.split('|'),holes=s=>[...new Set(s.match(/<\w+>/g))].sort().join();assert.equal(cells.length,5,line);assert(cells.every(c=>c.trim()===c&&c),line);
 for(const c of cells.slice(1))assert.equal(holes(c),holes(cells[0]),line);for(const c of cells.slice(3))assert(/[\u3040-\u30ff\u4e00-\u9fff]/.test(c)||/^[\d×<>:：/／ 。.]*(?:(?:<\w+>|Righty|Lefty|Sune|Niklas|OLL|PLL|\d)[\d×<>:：/／ 。.]*)+$/.test(c)||c===cells[0]&&/^[A-Z]\w*$/.test(c),'still English: '+c)}
assert.equal(new Set(Words.words).size,Words.words.length);
assert.equal(Words.find('Coach','en'),undefined);assert.equal(Words.find('Coaches','cy'),undefined);assert.equal(Words.find('2 of 3 solves','es'),'2 de 3 resoluciones');assert.equal(Words.find('1 of 1 solve','es'),'1 de 1 resolución');
assert.equal(Words.find('After Daisy','es',t=>({Daisy:'Margarita'})[t]),'Después de Margarita');assert.equal(Words.find('Your next lesson is Daisy. Put four white edges round it.','cy'),undefined,'a name never runs on into the next sentence');
console.log('ok   the list has all four, with the same gaps to fill in each');
const server=createServer(async(q,r)=>{const f=new URL(q.url,'http://x').pathname.slice(1)||'index.html';try{const b=await readFile(new URL(f,root));r.writeHead(200,{'content-type':types[f.split('.').pop()]||'application/octet-stream'});r.end(b)}catch{r.writeHead(404);r.end()}});await new Promise(r=>server.listen(0,'127.0.0.1',r));
const url='http://127.0.0.1:'+server.address().port+'/',browser=await chromium.launch();
// How to get to each page from Learn. Nothing here waits for a word, so it's the same in every language.
const pages={learn:[],coach:['learnCoach'],rate:['learnRate'],rateWarm:['learnRate','learnRate3'],own:['learnMine'],two:['learnTwo'],skill:['learnOpen0'],quicker:['learnOpen12'],aim:['learnOpen0','learnGo']};
const keys={};
const visit=async(lang,width=390)=>{
 const c=await browser.newContext({viewport:{width,height:844},serviceWorkers:'block',reducedMotion:'reduce'}),p=await c.newPage(),errors=[],out={};p.setDefaultTimeout(12000);p.on('pageerror',e=>errors.push(e.message));
 await p.addInitScript(l=>{localStorage.setItem('cubeQuest.firstMosaic.v1','1');localStorage.setItem('studio2.settings',JSON.stringify(l==='en'?{}:{lang:l,cy:l==='cy'}))},lang);
 for(const [name,steps] of Object.entries(pages)){
  await p.goto(url);await p.waitForSelector('.newHome .ch-door');await p.evaluate(()=>cubeHost.go('learn',{puzzle:'3x3'}));await p.waitForSelector('[data-do=learnWords]');
  for(const s of steps){await p.locator('#solo [data-do="'+s+'"]').first().click();await p.waitForTimeout(150)}
  await p.waitForTimeout(150);
  out[name]=await p.evaluate(()=>{const box=document.querySelector('#solo'),l=[],w=document.createTreeWalker(box,NodeFilter.SHOW_TEXT);for(let n;n=w.nextNode();)if(!n.parentElement.closest('style,script,svg')&&n.data.trim())l.push(n.data.trim());for(const e of box.querySelectorAll('[aria-label]'))l.push(e.getAttribute('aria-label').trim());return l});
  keys[lang+' '+name]=await p.evaluate(()=>[...new Set([...document.querySelectorAll('#solo .word')].map(e=>e.dataset.word))].sort());
  const wide=await p.evaluate(()=>[document.documentElement.scrollWidth-innerWidth,...[...document.querySelectorAll('#solo button')].filter(e=>e.scrollWidth>e.clientWidth+1).map(e=>e.textContent)]);assert(wide[0]<=0&&wide.length===1,lang+' '+name+' at '+width+': '+wide.join(' | '))
 }
 assert.deepEqual(errors,[]);await c.close();return out};
try{
 const en=await visit('en');
 // What's allowed to be the same: names, letters, numbers and symbols.
 const names=/\b(Righty|Lefty|Sune|Niklas|Pyraminx|Coach|PLL|OLL|PBL|Ortega|[RUFLDB][′']?)\b|[^\p{L}]/gu;
 for(const lang of langs){
  const there=await visit(lang);
  for(const name of Object.keys(pages)){
   const same=there[name].filter(v=>en[name].includes(v)&&v.replace(names,''));assert.deepEqual(same,[],lang+' '+name);
   // The same words can be tapped for a picture and what they mean.
   if(process.env.SHOW&&keys[lang+' '+name].join()!==keys['en '+name].join())console.log(lang,name,keys[lang+' '+name].join(),'|',keys['en '+name].join());else assert.deepEqual(keys[lang+' '+name],keys['en '+name],lang+' '+name);
   if(lang==='zh-Hans'||lang==='ja')assert.deepEqual(there[name].filter(v=>/[a-z]{3}/i.test(v.replace(names,''))),[],lang+' '+name);
  }
  await visit(lang,320);console.log('ok   '+lang+': '+Object.keys(pages).length+' pages, and they fit a small phone')
 }
 // The same words while a lesson's going on, whether or not it's been translated yet: each page of the first step, its end, and the next step's start.
 const going=async lang=>{const c=await browser.newContext({viewport:{width:390,height:844},serviceWorkers:'block',reducedMotion:'reduce'}),p=await c.newPage(),out={};p.setDefaultTimeout(12000);
  await p.addInitScript(l=>{localStorage.setItem('cubeQuest.firstMosaic.v1','1');localStorage.setItem('studio2.settings',JSON.stringify(l==='en'?{}:{lang:l,cy:l==='cy'}))},lang);await p.goto(url);await p.waitForSelector('.newHome .ch-door');
  // Each word in order, and what it opens.
  const look=async at=>{out[at]=await p.evaluate(()=>[...document.querySelectorAll('.learnSay .word')].map(e=>e.dataset.word).sort());const w=p.locator('.learnSay .word').first();if(await w.count()){const k=await w.getAttribute('data-word');const said=await p.evaluate(k=>LearnWords.find('word '+k,locale())??({petal:'Petal',daisy:'Daisy',whiteCross:'White cross',edge:'Edge',centre:'Centre',corner:'Corner',layer:'Layer',righty:'Righty',sequence:'Sequence'})[k],k);await w.click();await p.waitForSelector('#wordBox[open]');assert.equal(await p.innerText('#wordTitle'),said,at+' opens the word that was tapped');out[at].push('opens one');await p.keyboard.press('Escape');await p.waitForSelector('#wordBox[open]',{state:'detached'}).catch(()=>{})}};
  for(const [n,skill] of [[0,'daisy'],[1,'cross']]){await p.evaluate(()=>cubeHost.go('learn',{puzzle:'3x3'})).catch(()=>{});if(n){await p.goto(url);await p.waitForSelector('.newHome .ch-door');await p.evaluate(()=>cubeHost.go('learn',{puzzle:'3x3'}))}
   await p.click('[data-do=learnOpen'+n+']');await p.click('[data-do=learnGo]');
   for(let k=0;k<40&&!await p.locator('.learnNext').count();k++){const ready=p.locator('#solo [data-do=learnReady]');if(await ready.count())await ready.click({timeout:2000}).catch(()=>{});else await p.locator('#solo .learnNow').first().click({timeout:2000}).catch(()=>{});await p.waitForTimeout(250)}
   await look(skill+' done')}
  await c.close();return out};
 const english=await going('en');assert.deepEqual(english['daisy done'].filter(k=>!/^opens/.test(k)),['daisy','petal']);
 // None's lost. Another language can have one more, where its sentence happens to name something that English doesn't.
 for(const lang of langs){const there=await going(lang);for(const at in english)assert.deepEqual(english[at].filter(k=>!there[at].includes(k)),[],lang+' '+at+': '+there[at])}
 console.log('ok   the same words can be tapped at the end of a step, in all four');
 // One of them opens by a tap, in each.
 for(const lang of langs){const c=await browser.newContext({viewport:{width:320,height:844},serviceWorkers:'block',reducedMotion:'reduce'}),p=await c.newPage();p.setDefaultTimeout(12000);
  await p.addInitScript(l=>{localStorage.setItem('cubeQuest.firstMosaic.v1','1');localStorage.setItem('studio2.settings',JSON.stringify({lang:l,cy:l==='cy'}))},lang);await p.goto(url);await p.waitForSelector('.newHome .ch-door');
  await p.evaluate(()=>cubeHost.go('learn',{puzzle:'3x3'}));await p.click('[data-do=learnOpen0]');await p.click('#solo .word[data-word=edge]');await p.waitForSelector('#wordBox[open] canvas');
  // Every word there is, each with its name, what's under its pictures and what it means.
  await p.click('#wordBody [data-word=""]');const all=await p.locator('#wordBody .wordList button').evaluateAll(a=>a.map(e=>e.dataset.word)),texts=()=>p.evaluate(()=>[document.querySelector('#wordTitle').textContent,...[...document.querySelectorAll('#wordBody p:not(.wordTurns),#wordBody figcaption,#wordBody button')].map(e=>e.textContent),...[...document.querySelectorAll('#wordBody [aria-label]')].map(e=>e.getAttribute('aria-label'))]);assert.equal(all.length,16,lang);
  for(const k of all){await p.click('#wordBody [data-word="'+k+'"]');const there=await texts();for(const v of there){const bare=v.replace(/\b(Righty|Lefty|Sune|Niklas|[RUFLDB])\b/g,'');assert(!/\b(the|is|that|with|you|turns?|corner|edge|layer|home|twisted|words)\b/i.test(bare),lang+' '+k+': '+v);if(lang==='zh-Hans'||lang==='ja')assert(!/[a-z]{3}/i.test(bare),lang+' '+k+': '+v)}
   assert(await p.evaluate(()=>{const d=document.querySelector('#wordBox');return d.scrollWidth<=d.clientWidth}),lang+' '+k+' fits');await p.click('#wordBody [data-word=""]')}
  assert(await p.evaluate(()=>{const d=document.querySelector('#wordBox');return d.scrollWidth<=d.clientWidth}));if(process.env.PIC)await p.screenshot({path:process.env.PIC+'/word-'+lang+'.png'});await c.close()}
 assert(keys['en skill'].length>2,'there are some to compare');
 // The answer to a cube, and to a 2×2: what it says while it looks, the answer, and the page after the turns.
 const answers=async lang=>{const c=await browser.newContext({viewport:{width:320,height:844},serviceWorkers:'block',reducedMotion:'reduce'}),p=await c.newPage(),errors=[],out={};p.setDefaultTimeout(60000);p.on('pageerror',e=>errors.push(e.message));
  await p.addInitScript(l=>{localStorage.setItem('cubeQuest.firstMosaic.v1','1');localStorage.setItem('studio2.settings',JSON.stringify(l==='en'?{}:{lang:l,cy:l==='cy'}))},lang);
  for(const puzzle of ['3x3','2x2']){await p.goto(url);await p.waitForSelector('.newHome .ch-door');
   await p.evaluate(async puzzle=>{const moves=['R','U','F','L'];let cube;if(puzzle==='2x2'){const t=await import('./two/model.mjs');cube=t.replay(t.solved,moves)}else cube=CubeCheck.replay(CubeCheck.solved,moves);cubeHost.go('solve',{puzzle,cube})},puzzle);
   await p.waitForSelector('#solveHost .cs-hold');const look=()=>p.evaluate(()=>{const h=document.querySelector('#solveHost');return [...[...h.querySelectorAll('h3,p,button')].filter(e=>!e.hidden&&e.textContent.trim()).map(e=>e.textContent.trim()),...[...h.querySelectorAll('[aria-label]')].map(e=>e.getAttribute('aria-label'))]});
   await p.waitForSelector('#solveHost .cs-proof');out[puzzle]=await look();assert(out[puzzle].length>6,puzzle+' '+out[puzzle].join(' / '));assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),lang+' '+puzzle+' fits')}
  assert.deepEqual(errors,[]);await c.close();return out};
 const answer=await answers('en');assert(/^Hold your cube like this\. Find the \w+, \w+ and \w+ corner/.test(answer['2x2'].find(v=>v.startsWith('Hold'))));
 for(const lang of langs){const there=await answers(lang);if(process.env.SHOW)console.log(there);for(const k of ['3x3','2x2'])assert.deepEqual(there[k].filter(v=>answer[k].includes(v)||/^(ja|zh)/.test(lang)&&/[a-z]{3}/i.test(v)),[],lang+' '+k)}
 console.log('ok   the answer to a 3×3 and to a 2×2, in all four');
 // A cube's name is the same in every language, so it's shown as it was given.
 const c=await browser.newContext({viewport:{width:390,height:844},serviceWorkers:'block'}),p=await c.newPage();p.setDefaultTimeout(12000);
 await p.addInitScript(()=>{localStorage.setItem('cubeQuest.firstMosaic.v1','1');localStorage.setItem('studio2.settings','{"lang":"cy","cy":true}')});await p.goto(url);await p.waitForSelector('.newHome .ch-door');
 const name=await p.evaluate(()=>{const cube=CubeCheck.replay(CubeCheck.solved,['R','U','F']);CubeLibrary.add({cube,best:["F'","U'","R'"]});return CubeLibrary.backup().entries.find(e=>e.cube===cube).name});assert.match(name,/^\d+ \w/);
 await p.evaluate(()=>cubeHost.go('learn',{puzzle:'3x3'}));assert.match(await p.innerText('[data-do=learnCoach]'),/^Hyfforddwr/);await p.click('[data-do=learnMine]');assert.equal(await p.innerText('[data-do=learnMineCube0] b'),name);
 await c.close();
 console.log('ok   '+name+' keeps its name');console.log('all passed')
}finally{await browser.close();server.close()}
