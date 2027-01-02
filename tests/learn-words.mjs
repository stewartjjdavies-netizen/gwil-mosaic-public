// Learn, Rate me and the Coach in the other four languages: nothing's left in English but the names, and a player's own words aren't touched.
import assert from 'node:assert/strict';import {createServer} from 'node:http';import {readFile} from 'node:fs/promises';import {createRequire} from 'node:module';
const {chromium}=createRequire(import.meta.url)('playwright'),root=new URL('../',import.meta.url),types={html:'text/html',js:'text/javascript',mjs:'text/javascript',css:'text/css',svg:'image/svg+xml',woff2:'font/woff2',json:'application/json',wasm:'application/wasm'};
const langs=['cy','es','zh-Hans','ja'];
// The list itself.
globalThis.window={};(0,eval)(await readFile(new URL('learn-words.js',root),'utf8'));const Words=window.LearnWords,source=await readFile(new URL('learn-words.js',root),'utf8');
for(const block of [...source.matchAll(/of `([^`]+)`/g)].map(m=>m[1]))for(const line of block.split('\n')){
 const cells=line.split('|'),holes=s=>(s.match(/<\w+>/g)||[]).sort().join();assert.equal(cells.length,5,line);assert(cells.every(c=>c.trim()===c&&c),line);
 for(const c of cells.slice(1))assert.equal(holes(c),holes(cells[0]),line);for(const c of cells.slice(3))assert(/[\u3040-\u30ff\u4e00-\u9fff]/.test(c)||/^[\d×A-Za-z <>]+$/.test(c),'still English: '+c)}
assert.equal(new Set(Words.words).size,Words.words.length);
assert.equal(Words.find('Coach','en'),undefined);assert.equal(Words.find('Coaches','cy'),undefined);assert.equal(Words.find('2 of 3 solves','es'),'2 de 3 resoluciones');assert.equal(Words.find('1 of 1 solve','es'),'1 de 1 resolución');
assert.equal(Words.find('After Daisy','es',t=>({Daisy:'Margarita'})[t]),'Después de Margarita');assert.equal(Words.find('Your next lesson is Daisy. Put four white edges round it.','cy'),undefined,'a name never runs on into the next sentence');
console.log('ok   the list has all four, with the same gaps to fill in each');
const server=createServer(async(q,r)=>{const f=new URL(q.url,'http://x').pathname.slice(1)||'index.html';try{const b=await readFile(new URL(f,root));r.writeHead(200,{'content-type':types[f.split('.').pop()]||'application/octet-stream'});r.end(b)}catch{r.writeHead(404);r.end()}});await new Promise(r=>server.listen(0,'127.0.0.1',r));
const url='http://127.0.0.1:'+server.address().port+'/',browser=await chromium.launch();
// How to get to each page from Learn. Nothing here waits for a word, so it's the same in every language.
const pages={learn:[],coach:['learnCoach'],rate:['learnRate'],rateWarm:['learnRate','learnRate3'],own:['learnMine'],two:['learnTwo'],skill:['learnOpen0'],quicker:['learnOpen12'],aim:['learnOpen0','learnGo']};
const visit=async(lang,width=390)=>{
 const c=await browser.newContext({viewport:{width,height:844},serviceWorkers:'block',reducedMotion:'reduce'}),p=await c.newPage(),errors=[],out={};p.setDefaultTimeout(12000);p.on('pageerror',e=>errors.push(e.message));
 await p.addInitScript(l=>{localStorage.setItem('cubeQuest.firstMosaic.v1','1');localStorage.setItem('studio2.settings',JSON.stringify(l==='en'?{}:{lang:l,cy:l==='cy'}))},lang);
 for(const [name,steps] of Object.entries(pages)){
  await p.goto(url);await p.waitForSelector('.newHome .ch-door');await p.evaluate(()=>cubeHost.go('learn',{puzzle:'3x3'}));await p.waitForSelector('[data-do=learnWords]');
  for(const s of steps){await p.locator('#solo [data-do="'+s+'"]').first().click();await p.waitForTimeout(150)}
  await p.waitForTimeout(150);
  out[name]=await p.evaluate(()=>{const box=document.querySelector('#solo'),l=[],w=document.createTreeWalker(box,NodeFilter.SHOW_TEXT);for(let n;n=w.nextNode();)if(!n.parentElement.closest('style,script,svg')&&n.data.trim())l.push(n.data.trim());for(const e of box.querySelectorAll('[aria-label]'))l.push(e.getAttribute('aria-label').trim());return l});
  const wide=await p.evaluate(()=>[document.documentElement.scrollWidth-innerWidth,...[...document.querySelectorAll('#solo button')].filter(e=>e.scrollWidth>e.clientWidth+1).map(e=>e.textContent)]);assert(wide[0]<=0&&wide.length===1,lang+' '+name+' at '+width+': '+wide.join(' | '))
 }
 assert.deepEqual(errors,[]);await c.close();return out};
try{
 const en=await visit('en');
 // What's allowed to be the same: names, letters, numbers and symbols.
 const names=/\b(Righty|Lefty|Sune|Niklas|Pyraminx|Coach|PLL|OLL|[RUFLDB][′']?)\b|[^\p{L}]/gu;
 for(const lang of langs){
  const there=await visit(lang);
  for(const name of Object.keys(pages)){
   const same=there[name].filter(v=>en[name].includes(v)&&v.replace(names,''));assert.deepEqual(same,[],lang+' '+name);
   if(lang==='zh-Hans'||lang==='ja')assert.deepEqual(there[name].filter(v=>/[a-z]{3}/i.test(v.replace(names,''))),[],lang+' '+name);
  }
  await visit(lang,320);console.log('ok   '+lang+': '+Object.keys(pages).length+' pages, and they fit a small phone')
 }
 // A cube's name is the same in every language, so it's shown as it was given.
 const c=await browser.newContext({viewport:{width:390,height:844},serviceWorkers:'block'}),p=await c.newPage();p.setDefaultTimeout(12000);
 await p.addInitScript(()=>{localStorage.setItem('cubeQuest.firstMosaic.v1','1');localStorage.setItem('studio2.settings','{"lang":"cy","cy":true}')});await p.goto(url);await p.waitForSelector('.newHome .ch-door');
 const name=await p.evaluate(()=>{const cube=CubeCheck.replay(CubeCheck.solved,['R','U','F']);CubeLibrary.add({cube,best:["F'","U'","R'"]});return CubeLibrary.backup().entries.find(e=>e.cube===cube).name});assert.match(name,/^\d+ \w/);
 await p.evaluate(()=>cubeHost.go('learn',{puzzle:'3x3'}));assert.match(await p.innerText('[data-do=learnCoach]'),/^Hyfforddwr/);await p.click('[data-do=learnMine]');assert.equal(await p.innerText('[data-do=learnMineCube0] b'),name);
 await c.close();
 console.log('ok   '+name+' keeps its name');console.log('all passed')
}finally{await browser.close();server.close()}
