// The one gallery for Mosaics, on all three puzzles, in the real game.
// Run: node tests/mosaic-shelf.mjs
import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {createRequire} from 'node:module';
import {extname} from 'node:path';
const {chromium}=createRequire(import.meta.url)('playwright'),root=new URL('../',import.meta.url),types={'.svg':'image/svg+xml','.js':'text/javascript','.mjs':'text/javascript','.html':'text/html','.css':'text/css','.json':'application/json'};
const server=createServer(async(q,r)=>{try{const f=new URL('.'+decodeURIComponent(q.url.split('?')[0]),root);const d=await readFile(f);r.writeHead(200,{'content-type':types[extname(f.pathname)]||'application/octet-stream'});r.end(d)}catch{r.writeHead(404);r.end()}}).listen(0);
await new Promise(r=>server.once('listening',r));
const url='http://127.0.0.1:'+server.address().port+'/index.html',browser=await chromium.launch({executablePath:process.env.CHROMIUM});
const open=async({width=390,height=844,lang}={})=>{const c=await browser.newContext({viewport:{width,height},serviceWorkers:'block'}),p=await c.newPage(),errors=[];p.setDefaultTimeout(20000);p.on('pageerror',e=>errors.push(e.message));
 await p.addInitScript(l=>{if(localStorage.seeded)return;localStorage.seeded=1;localStorage.setItem('cubeQuest.firstMosaic.v1','1');if(l)localStorage.setItem('studio2.settings',JSON.stringify(l==='cy'?{cy:true}:{lang:l}))},lang);await p.goto(url);await p.waitForSelector('.newHome .ch-door');
 return {p,go:z=>p.evaluate(z=>cubeHost.go('mosaics',{puzzle:z}),z),tab:async z=>{await p.click('[data-mosaic-puzzle="'+z+'"]');await p.waitForSelector('[data-mosaic-puzzle="'+z+'"][aria-pressed=true]');await p.waitForSelector('.mosaicShelf button')},done:async()=>{assert.deepEqual(errors,[]);await c.close()}}};
const tests={
 'gallery shortcuts work at both phone widths by day and night':async()=>{
  for(const width of [320,390])for(const night of [false,true])for(const puzzle of ['3x3','2x2','pyraminx']){
   const g=await open({width}),{p}=g;
   const capture=async name=>{
    await p.evaluate(()=>document.fonts.ready);
    assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    if(process.env.PICTURES)await p.screenshot({path:process.env.PICTURES+'/'+puzzle+'-'+width+'-'+(night?'night':'day')+'-'+name+'.png'})
   };
   await p.evaluate(n=>CubeNight.set(n),night);
   await g.go(puzzle);await p.waitForSelector('.mosaicAction');
   const keys=()=>p.locator('#solo .mosaicAction').evaluateAll(bs=>bs.map(b=>b.dataset.do||b.dataset.act));
   const checkIcons=async expected=>{
    const icons=p.locator('#solo .mosaicAction svg');
    assert.equal(await icons.count(),expected);
    for(const icon of await icons.all()){
     const strokes=await icon.evaluate(svg=>[svg,...svg.querySelectorAll('rect')].map(e=>getComputedStyle(e).stroke));
     assert.ok(strokes.length>1&&strokes.every(v=>v==='none'),'Mosaic icons must have no outline on the SVG or its pixels');
    }
   };
   const normal=puzzle==='3x3'?['pickPicture','drawOwn']:['drawOwn'];
   assert.deepEqual(await keys(),normal);await checkIcons(1);await capture('first');
   await p.evaluate(z=>{
    if(z==='3x3')localStorage.setItem(storeKey,JSON.stringify([{name:'Example',time:1,code:encode(design('Gwil'))}]));
    else localStorage.setItem('cubeQuest.game.draw.'+z+'.v1',JSON.stringify({version:1,size:6,list:[{id:'sample1',n:6,at:1,px:z==='2x2'?CubeMosaicTwo.art[6].heart:CubeMosaicPyraminx.art.pinwheel}]}))
   },puzzle);
   await p.reload();await p.waitForSelector('.newHome .ch-door');
   await p.evaluate(n=>CubeNight.set(n),night);await g.go(puzzle);
   await p.waitForSelector('.mosaicAction svg');assert.deepEqual(await keys(),['myDesigns',...normal]);await checkIcons(2);await capture('saved');
   if(puzzle==='3x3'){
    await p.click('#solo [data-do=pickPicture]');await p.waitForSelector('#topics #mystery');
    assert.equal(await p.locator('#topics>button').first().getAttribute('data-do'),'myDesigns');
    await capture('categories');await p.click('#topics [data-category=Animals]');
    await p.waitForSelector('#cards [data-do=pickPicture]');await capture('animals');
    await p.click('#cards [data-do=drawOwn]')
   }else await p.click('#solo [data-act=drawOwn]');
   const selector=puzzle==='3x3'?'#workModes button:nth-child(2)[aria-pressed=true]':'.drawBoard canvas';
   await p.waitForSelector(selector);await capture('draw');
   const destination=()=>p.evaluate(()=>document.querySelector('#solo').hidden?'3x3':document.querySelector('.drawBoard canvas').getAttribute('aria-label'));
   const fromShelf=await destination();
   await p.reload();await p.waitForSelector('.newHome .ch-door');
   await p.evaluate(z=>cubeHost.go('draw',{puzzle:z}),puzzle);
   await p.waitForSelector(selector);assert.equal(await destination(),fromShelf);
   await g.done()
  }
 },
 'a finished picture has one tick, however often it’s scrolled back to':async()=>{const g=await open(),{p}=g;await p.evaluate(()=>{const name=pictureNames.find(n=>design(n)),px=design(name),real=pictureDone;window.pictureDone=s=>s===px||real(s)});await g.go('3x3');const all=p.locator('.mosaicShelf button'),ticks=async()=>(await all.first().innerText()).split('✓').length-1;await p.waitForFunction(()=>document.querySelector('.mosaicShelf canvas').dataset.painted);assert.equal(await ticks(),1);
  for(let k=0;k<2;k++){await all.nth(60).scrollIntoViewIfNeeded();await p.waitForFunction(()=>!document.querySelector('.mosaicShelf canvas').dataset.painted);await all.first().scrollIntoViewIfNeeded();await p.waitForFunction(()=>document.querySelector('.mosaicShelf canvas').dataset.painted)}
  assert.equal(await ticks(),1);assert.equal(await all.first().locator('.moveBadge').count(),1);await g.done()},
 'every puzzle is one tap from the others, and nothing started is lost or saved on the way':async()=>{const g=await open(),{p}=g;await g.go('2x2');await p.click('.mosaicShelf button');await p.waitForSelector('[data-act=next]');const was=await p.evaluate(()=>JSON.stringify(localStorage)),title=await p.innerText('.gameUsed b');await p.click('[data-act=choose]');
  for(const z of ['pyraminx','3x3','pyraminx','2x2','3x3','2x2'])await g.tab(z);await p.evaluate(()=>{for(const z of ['3x3','pyraminx','2x2','pyraminx'])document.querySelector('[data-mosaic-puzzle="'+z+'"]')?.click()});await p.waitForSelector('[data-mosaic-puzzle=pyraminx][aria-pressed=true]');assert.equal(await p.locator('.mosaicTabs').count(),1);
  assert.equal(await p.evaluate(()=>JSON.stringify(localStorage)),was);await g.tab('2x2');assert(await p.locator('.mosaicShelf button:has-text("'+title+'")').count());await g.done()},
 'size and level go together, and a level that isn’t there is never offered':async()=>{const g=await open(),{p}=g;await g.go('3x3');for(const z of ['3x3','2x2','pyraminx']){if(z!=='3x3')await g.tab(z);await p.waitForSelector('.mosaicShelf button');const total=await p.locator('.mosaicShelf button').count(),levels=await p.locator('.mosaicLevel option').evaluateAll(l=>l.map(o=>o.value));let sum=0;
   for(const v of levels.slice(1)){await p.selectOption('.mosaicLevel',v);const n=await p.locator('.mosaicShelf button').count();assert(n>0,z+' '+v);sum+=n}assert.equal(sum,total,z);await p.selectOption('.mosaicLevel','-1');assert.equal(await p.locator('.mosaicShelf button').count(),total)}await g.done()},
 'a mystery isn’t given away in the 3×3 gallery':async()=>{const g=await open(),{p}=g;await g.go('3x3');for(const z of [9,18,30]){await p.click('[data-do=size'+z+']');await p.waitForSelector('[data-do=size'+z+'][aria-pressed=true]');const names=(await p.locator('.mosaicShelf button b').allInnerTexts()).map(n=>n.replace('✓ ','')),secret=await p.evaluate(()=>mysteryPools[side].flat().map(m=>typeof m==='string'?m:m.name));assert(secret.length>20&&secret.every(Boolean),z+' has '+secret.length);assert.deepEqual(secret.filter(n=>names.includes(n)),[],String(z));assert(names.length>20)}await g.done()},
 'it fits a small phone in every language':async()=>{await Promise.all(['en','cy','es','zh-Hans','ja'].map(async lang=>{const g=await open({width:320,height:568,lang}),{p}=g;await g.go('3x3');for(const z of ['3x3','2x2','pyraminx']){if(z!=='3x3')await g.tab(z);await p.waitForSelector('.mosaicShelf button');
  assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),lang+' '+z);assert.deepEqual(await p.evaluate(()=>[...document.querySelectorAll('.mosaicTabs button,.mosaicPick .button,.mosaicTools button,.mosaicShelf button b')].filter(b=>b.scrollWidth>b.clientWidth+1).map(b=>b.textContent)),[],lang+' '+z)}await g.done()}))}
};
let bad=0;for(const [name,f] of Object.entries(tests)){if(process.env.ONLY&&!name.includes(process.env.ONLY))continue;try{await f();console.log('ok  ',name)}catch(e){bad++;console.log('FAIL',name,'\n',e.stack||e)}}
await browser.close();server.close();console.log(bad?bad+' failed':'all passed');process.exit(bad?1:0);
