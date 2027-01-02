// The 3×3's last layer: 21 PLL and 57 OLL, in groups, followed and from memory. Run: node tests/last-layer.mjs. ONLY=<part of a name>, PICTURES=<folder>
import {createRequire} from 'node:module';import {createServer} from 'node:http';import {readFile} from 'node:fs/promises';import assert from 'node:assert/strict';
import '../cube-check.js';import '../games/pocket-model.js';import '../two-ortega-cases.js';import '../last-layer-cases.js';import '../games/cases.js';
const {CubeCases:C,CubeCheck:K,LastLayerCases:O}=globalThis,{chromium}=createRequire(import.meta.url)('playwright'),root=new URL('../',import.meta.url),types={html:'text/html',js:'text/javascript',mjs:'text/javascript',css:'text/css',svg:'image/svg+xml',woff2:'font/woff2',json:'application/json',wasm:'application/wasm'},key='cubeQuest.game.cases.v1';
const server=createServer(async(q,r)=>{const n=new URL(q.url,'http://x').pathname.slice(1)||'index.html';try{const b=await readFile(new URL(n,root));r.writeHead(200,{'content-type':types[n.split('.').pop()]||'application/octet-stream'});r.end(b)}catch{r.writeHead(404);r.end()}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));const url='http://127.0.0.1:'+server.address().port+'/',browser=await chromium.launch(),day=864e5,ids=C.stepsBig().flatMap(s=>s.list.map(e=>e.id));
const open=async({width=390,height=844,lang,save}={})=>{
 const c=await browser.newContext({viewport:{width,height},serviceWorkers:'block',reducedMotion:'reduce'}),p=await c.newPage(),errors=[];p.setDefaultTimeout(12000);p.on('pageerror',e=>errors.push(e.message));
 await p.addInitScript(([l,key,save])=>{localStorage.setItem('cubeQuest.firstMosaic.v1','1');if(l)localStorage.setItem('studio2.settings',JSON.stringify(l==='cy'?{cy:true}:{lang:l}));if(save&&!localStorage[key])localStorage[key]=JSON.stringify(save)},[lang,key,save]);
 const g={p,act:k=>p.click('#solo [data-act="'+k+'"]'),saved:()=>p.evaluate(k=>JSON.parse(localStorage[k]||'{"cases":{}}').cases,key),text:()=>p.innerText('#solo'),
  learn:async()=>{await p.goto(url);await p.waitForSelector('.newHome .ch-door');await p.evaluate(()=>cubeHost.go('learn',{puzzle:'3x3'}));await p.click('[data-do=learnLastLayer]');await p.waitForSelector('.caseRow')},
  turns:async ms=>{for(const m of ms){for(let i=0;i<(m[1]==='2'?2:1);i++)await p.keyboard.press((m[1]==="'"?'Shift+':'')+m[0].toLowerCase());await p.waitForTimeout(15)}},
  moves:id=>C.stepsBig().flatMap(s=>s.list).find(e=>e.id===id).moves,shot:async n=>{if(process.env.PICTURES){await p.waitForTimeout(250);await p.screenshot({path:process.env.PICTURES+'/case-'+n+'.png',fullPage:true})}},done:async()=>{assert.deepEqual(errors,[]);await c.close()}};
 await g.learn();return g};
const over={U:'D',D:'U',L:'R',R:'L',F:'F',B:'B'},flip=s=>s.replace(/./g,c=>over[c]),turn=(s,m)=>flip(K.replay(flip(s),m)),all=C.stepsBig().flatMap(s=>s.list.map(e=>({...e,step:s})));
const tests={
 // What's said of one, looked for in all seven, turned every way. H looks the same from behind.
 'each tip for a cross fits only its own case':async()=>{const K=globalThis.CubeCheck,cross=O.oll.filter(e=>e.group==='cross'),see=s=>{const y=i=>s[i]==='U',n=(a,b)=>y(a)+y(b);return {bl:y(0),br:y(2),fl:y(6),fr:y(8),up:y(0)+y(2)+y(6)+y(8),F:n(18,20),B:n(45,47),L:n(36,38),f:[y(18),y(20)]}};
  const says={OLL26:[/back right.*left of the front/,v=>v.up===1&&v.br&&v.f[0]],OLL27:[/front left.*right of the front/,v=>v.up===1&&v.fl&&v.f[1]],OLL24:[/Both right corners.*One.*front and back/,v=>v.up===2&&v.br&&v.fr&&v.F===1&&v.B===1],OLL25:[/front right and back left.*left face/,v=>v.up===2&&v.fr&&v.bl&&v.L>0],
   OLL22:[/No yellow corners.*Two face left, one faces forwards and one faces backwards/,v=>!v.up&&v.L===2&&v.F===1&&v.B===1],OLL23:[/Both front corners.*Two.*back/,v=>v.up===2&&v.fl&&v.fr&&v.B===2],OLL21:[/No yellow corners.*Two.*forwards and two.*backwards/,v=>!v.up&&v.F===2&&v.B===2]};
  assert.equal(cross.length,7);for(const e of cross){const [words,fits]=says[e.id];assert.match(e.look,words);const hit=cross.flatMap(o=>['','U','U2',"U'"].filter(u=>fits(see(K.replay(K.solved,[...o.setup,...u?[u]:[]])))).map(u=>o.id+u));assert.deepEqual(hit,e.id==='OLL21'?['OLL21','OLL21U2']:[e.id])}},
 // Check the on-screen words and the actual yellow stickers in the diagram,
 // including the reversed back and right rows. A valid recognition cue can
 // still be misleading if the view is rotated or reflected when drawn.
 'all 50 added OLL tips show beside their own diagrams on a small phone':async()=>{
  const g=await open({width:320,height:568}),{p}=g;
  const added=O.oll.filter(e=>e.group!=='cross');
  for(const group of ['dot','line','L']){
   await g.act('group-'+group);
   for(const e of added.filter(e=>e.group===group)){
    await g.act('case-'+e.id);
    await p.getByText(e.look,{exact:true}).waitFor({state:'visible'});
    assert.equal(await p.getByText('when that side faces you').count(),/(left|right) (two|corner) yellow/.test(e.look)?1:0,e.id+' says which way round');
    const shown=await p.locator('.caseLook svg rect').evaluateAll(rs=>rs.slice(1).map(r=>r.getAttribute('fill')==='#ffe135'));
    const s=K.replay(K.solved,e.setup);
    const indices=[...Array(9).keys(),...Array.from({length:3},(_,i)=>[47-i,18+i,36+i,11-i]).flat()];
    assert.deepEqual(shown,indices.map(i=>s[i]==='U'),e.id+' shown hold');
    assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),e.id+' page fits');
    assert(await p.getByText(e.look,{exact:true}).evaluate(e=>{
     const r=e.getBoundingClientRect();return r.left>=0&&r.right<=innerWidth&&e.scrollWidth<=e.clientWidth+1;
    }),e.id+' text fits');
    await g.act('all');
   }
   await p.click('[data-do=gameBack]');await p.waitForSelector('[data-act=group-'+group+']');
  }
  assert.equal(added.length,50);await g.done();
  for(const lang of ['cy','es','zh-Hans','ja']){
   const h=await open({width:320,height:568,lang});
   await h.act('group-dot');await h.act('case-OLL1');await h.p.waitForSelector('.caseLook');
   assert.equal(await h.p.getByText(added[0].look,{exact:true}).count(),0,lang);
   // Every one of them has its own words, and so do the notes that go with them.
   const said=await h.p.evaluate(([looks,l])=>looks.map(v=>LearnWords.find(v,l)),[all.map(e=>e.look),lang]);assert(said.every(Boolean),lang);assert.equal(new Set(said).size,new Set(all.map(e=>e.look)).size,lang+' tells them apart');
   const tip=async(e,notes)=>{assert.equal(await h.p.innerText('.caseLook+p'),said[all.findIndex(v=>v.id===e.id)],lang+' '+e.id);assert.equal(await h.p.locator('.caseLook~.gameNote').count(),notes,lang+' '+e.id);assert(!/[a-z]{4}/.test(/zh|ja/.test(lang)?await h.p.locator('.caseLook~p').allInnerTexts().then(v=>v.join()):''),lang);assert(await h.p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),lang+' '+e.id+' fits')};
   await tip(added.find(e=>e.id==='OLL1'),0);await h.act('all');await h.act('case-OLL3');await tip(added.find(e=>e.id==="OLL3"),1);if(process.env.PICTURES)await h.p.screenshot({path:process.env.PICTURES+"/tip-"+lang+".png"});await h.done();
  }
 },
 'each starts where its turns finish it, in the step it belongs to':()=>{assert.equal(all.length,78);for(const e of all){const s=turn(C.baseBig,e.setup);assert(!e.step.goal(s),e.id);assert(e.step.goal(turn(s,e.moves)),e.id);
   for(const i of [...Array(54).keys()].filter(i=>!(i<12||i>17&&i<21||i>35&&i<39||i>44&&i<48)))assert.equal(s[i],C.baseBig[i],e.id+' keeps its first two layers');if(e.step.id==='pll')assert(s.startsWith('D'.repeat(9)),e.id+' is yellow on top');assert(C.words[e.group],e.group);assert.equal(e.parts.reduce((a,b)=>a+b),e.moves.length,e.id);assert.equal(typeof e.look,'string',e.id+' recognition cue');assert(e.look.length>0,e.id+' recognition cue')}},
 'a top that’s yellow with the layers under it spoilt isn’t right':()=>{const [,top]=C.stepsBig(),s=turn(C.baseBig,['U']);assert(top.goal(s));assert(!top.goal(turn(C.baseBig,['D'])));assert(!top.goal(turn(C.baseBig,['R2'])))},
 'a group, one followed, then from memory, then the next':async()=>{const g=await open(),{p}=g;assert.equal(await p.locator('.caseRow').count(),9);await g.shot('ll-home');await g.act('group-adjacent');assert.equal(await p.locator('.caseRow').count(),6);await g.act('case-T');assert.match(await g.text(),/Left headlights/);assert.match(await g.text(),/Face each side/);assert.deepEqual(await p.$$eval('.caseParts ol',l=>l.map(e=>e.children.length)),O.pll.find(e=>e.id==='T').parts);await g.shot('ll-look');await g.act('follow');await p.waitForSelector('.gameTurns .now');const m=g.moves('T');
  await g.turns(['F']);await p.waitForFunction(()=>/different turn/.test(document.querySelector('.caseSay').textContent));await p.click('[data-do=undo]');await g.turns(m);await p.waitForSelector('.gameWon');assert.equal((await g.saved()).T.s,1);
  await g.act('memory');await p.waitForSelector('.caseSay');assert.equal(await p.locator('.gameTurns').count(),0);await g.turns(m);await p.waitForSelector('.gameWon');assert.equal((await g.saved()).T.s,2);await g.act('all');assert.equal(await p.locator('.caseRow').count(),6);await p.click('[data-do=gameBack]');assert.match(await g.text(),/1 of 6 from memory/);
  await p.click('[data-do=gameBack]');await p.waitForSelector('[data-do=learnLastLayer]');await g.done()},
 'one from every group can be done on the cube':async()=>{const g=await open(),{p}=g,groups=[...new Set(all.map(e=>e.group))];assert.equal(groups.length,9);for(const k of groups){const e=all.filter(e=>e.group===k).at(-1);await g.act('group-'+k);await g.act('case-'+e.id);await g.act('memory');await p.waitForSelector('.caseSay');await g.turns(e.moves);await p.waitForSelector('.gameWon');assert.equal((await g.saved())[e.id].s,2);await g.act('all');await p.click('[data-do=gameBack]')}await g.done()},
 'mixed up, the top’s turned to find it and turned to finish it':async()=>{const g=await open({save:{version:1,cases:{H:{s:2,at:Date.now()-2*day},T:{s:2,at:Date.now()-2*day}}}}),{p}=g;await g.act('test');await p.waitForSelector('.caseSay');let won=false;
  for(const id of ['H','T'])for(let u=0;u<4&&!won;u++){await g.turns([...Array(u).fill('U'),...g.moves(id)]);for(let k=0;k<4&&!won;k++){await p.waitForTimeout(400);won=!!await p.locator('.gameWon').count();if(!won)await g.turns(['U'])}if(!won)await g.act('restart')}assert(won);assert(Object.values(await g.saved()).some(v=>v.s===3));await g.done()},
 'the two puzzles’ cases are kept apart':async()=>{const g=await open(),{p}=g;await g.act('up');await g.act('memory');await p.waitForSelector('.caseSay');await g.turns(g.moves('Ua'));await p.waitForSelector('.gameWon');assert.deepEqual(Object.keys(await g.saved()),['Ua']);assert.equal(await p.evaluate(()=>localStorage['cubeQuest.game.cases.2x2.v1']),undefined);await g.done()},
 'it fits a small phone in every language':async()=>{await Promise.all([undefined,'cy','es','zh-Hans','ja'].map(async lang=>{const g=await open({width:320,height:568,lang}),{p}=g,fits=async w=>assert.deepEqual(await p.evaluate(()=>[document.documentElement.scrollWidth>innerWidth,[...document.querySelectorAll('#solo button')].filter(b=>b.scrollWidth>b.clientWidth+1).map(b=>b.textContent)]),[false,[]],lang+' '+w);
  await fits('home');await g.act('group-double-cycle');await fits('group');await g.act('case-Ga');await fits('look');await g.act('follow');await p.waitForSelector('.gameTurns .now');await fits('turns');await g.done()}))}
};
let bad=0;for(const [n,f] of Object.entries(tests))if(!process.env.ONLY||n.includes(process.env.ONLY))try{await f();console.log('ok  ',n)}catch(e){bad++;console.log('FAIL',n,'|',e.stack)}
await browser.close();server.close();console.log(bad?bad+' failed':'all passed');process.exit(bad?1:0);
