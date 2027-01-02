// Mosaics for the 2×2: every four stickers, the pictures, the saves, then the pages in the real game. Run: node tests/mosaic-two.mjs. ONLY=<part of a name> runs some of it.
import {createRequire} from 'node:module';import {createServer} from 'node:http';import {readFile} from 'node:fs/promises';import assert from 'node:assert/strict';
globalThis.CubeGames={add(){}};await import('../games/mosaic-two.js');const M=globalThis.CubeMosaicTwo;import * as two from '../two/model.mjs';
const ways=M.ways(),{chromium}=createRequire(import.meta.url)('playwright'),root=new URL('../',import.meta.url),types={html:'text/html',js:'text/javascript',mjs:'text/javascript',css:'text/css',json:'application/json',svg:'image/svg+xml',woff2:'font/woff2',wasm:'application/wasm'};
const server=createServer(async(q,s)=>{const n=new URL(q.url,'http://x').pathname.slice(1);try{if(n.includes('..'))throw 0;const b=await readFile(new URL(n,root));s.writeHead(200,{'content-type':types[n.split('.').pop()]||'text/plain'});s.end(b)}catch{s.writeHead(404);s.end()}}).listen(0);
await new Promise(r=>server.once('listening',r));const browser=await chromium.launch(),url='http://127.0.0.1:'+server.address().port+'/index.html',key='cubeQuest.game.mosaics.2x2.v1';
const open=async({seed={},width=390,lang}={})=>{const context=await browser.newContext({viewport:{width,height:844},serviceWorkers:'block',reducedMotion:'reduce'}),p=await context.newPage(),errors=[];p.setDefaultTimeout(12000);p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>m.type()==='error'&&!/404/.test(m.text())&&errors.push(m.text()));
 await p.addInitScript(([seed,lang])=>{if(sessionStorage.seeded)return;sessionStorage.seeded=1;localStorage.setItem('cubeQuest.firstMosaic.v1','1');if(lang)localStorage.setItem('studio2.settings',JSON.stringify(lang==='cy'?{cy:true}:{lang:lang==='zh'?'zh-Hans':lang}));for(const k in seed)localStorage.setItem(k,JSON.stringify(seed[k]))},[seed,lang]);
 const go=async()=>{await p.goto(url);await p.waitForSelector('.newHome .ch-door');assert.equal(await p.evaluate(()=>cubeHost.go('mosaics',{puzzle:'2x2'})),true);await p.waitForSelector('.mosaicShelf')};await go();
 const tap=a=>p.click('#solo [data-act="'+a+'"]'),saved=()=>p.evaluate(k=>JSON.parse(localStorage[k]||'null'),key),turn=async m=>{for(let i=0;i<(m[1]==='2'?2:1);i++){await p.keyboard.press((m[1]==="'"?'Shift+':'')+m[0].toLowerCase());await p.waitForTimeout(25)}},goal=async()=>(await p.getAttribute('.mosaicGoal svg','aria-label')).replaceAll(' ',''),make=async()=>{const s=await goal();for(const m of ways.get(M.same(s)))await turn(m);await p.waitForSelector('#solo [data-act=picture]');return s};
 return {p,go,tap,saved,turn,goal,make,done:async()=>{assert.deepEqual(errors,[]);await context.close()}}};
const tests={
 'the 3×3 shelf uses public pictures, their existing levels and the filtered name':async()=>{
  const g=await open(),p=g.p;
  const checked=await p.evaluate(()=>{
   // Exercise the adapter separately from the host navigation.
   const box=document.createElement('div'),names=pictureNames.filter(n=>design(n));let selected;
   const show=()=>MosaicShelf.three({box,card:'',help:'',key:()=>'',drawPage:(_,html)=>box.innerHTML=html,
    refresh:show,open:id=>selected=id});
   show();
   const count=box.querySelectorAll('.mosaicShelf button').length;
   const level=box.querySelector('.mosaicLevel');level.value='2';level.onchange();
   box.querySelector('.mosaicShelf button').click();
   const hard=names.filter(n=>ratings[side][n]===2),matches=box.querySelectorAll('.mosaicShelf button').length;
   return count===names.length&&!names.some(n=>secretNames.includes(n))&&matches===hard.length&&!!selected&&selected===hard[0]
  });
  assert.equal(checked,true);await g.done()
 },
 'small and medium have 24 distinct pictures each, and repeats only cost one solve':()=>{
  for(const n of [6,12])assert.equal(new Set(Object.values(M.art[n])).size,24);
  const face=M.pieces(M.art[6].heart,6).find(k=>!M.plain(k));
  assert.equal(globalThis.MosaicShelf.band([face,face],k=>ways.get(k).length,[ways.get(face).length+1]),0)
 },
 'filtering the 2×2 gallery keeps the right picture and progress':async()=>{
  const g=await open(),p=g.p,level=p.locator('.mosaicLevel'),before=await g.saved();
  for(const [n,count] of [[6,24],[12,24],[18,Object.keys(await p.evaluate(()=>CubeMosaicTwo.pictures(18))).length]]){
   await g.tap('size'+n);let total=0;
   for(let i=0;i<5;i++){
    await level.selectOption(String(i));
    const found=await p.locator('.mosaicShelf button').count();assert(found>0);
    assert.equal(await p.locator('.mosaicShelf .l'+i).count(),found);total+=found
   }
   assert.equal(total,count);await level.selectOption('-1')
  }
  assert.deepEqual(await g.saved(),before);
  await g.tap('size6');await level.selectOption('4');await p.locator('.mosaicShelf button').first().click();
  assert.equal((await g.saved()).now,'6:whale');await g.done()
 },
 'every word is in all five languages':()=>{for(const [k,v] of Object.entries(M.words)){const w=v.split('|');assert.equal(w.length,5,k);assert(w.every(x=>x.trim()),k);const marks=s=>(s.match(/\{\d\}/g)||[]).sort().join();for(const x of w)assert.equal(marks(x),marks(w[0]),k)}},
 'any four stickers can be made, in four turns or fewer':()=>{const all=[...'WRGYOB'].flatMap(a=>[...'WRGYOB'].flatMap(b=>[...'WRGYOB'].flatMap(c=>[...'WRGYOB'].map(d=>a+b+c+d))));assert.equal(all.length,1296);const deep=[0,0,0,0,0];for(const s of all){const w=ways.get(M.same(s));assert(w,s);deep[w.length]++;assert(M.sidesOf(two.replay(two.solved,w)).includes(M.same(s)),s);if(w.length)assert(!M.sidesOf(two.replay(two.solved,w.slice(0,-1))).includes(M.same(s)))}assert.deepEqual(deep,[6,60,312,798,120])},
 'the pictures are the right size, and use more than one colour':()=>{for(const [n,set] of Object.entries(M.art))for(const [name,px] of Object.entries(set)){assert.match(px,new RegExp('^[WRGYOB]{'+n*n+'}$'),n+name);assert(M.words[name],name);assert(new Set(px).size>1);const list=M.pieces(px,+n);assert.equal(list.length,n*n/4);assert(list.some(s=>!M.plain(s)))}},
 'saves are cleaned, and two are joined to the better of each':()=>{const a={version:1,now:'6:heart',pics:{'6:heart':{RRRW:5},'12:cat':{GGGO:4}}},b={version:1,now:'12:cat',pics:{'6:heart':{RRRW:3,RRWW:4}}};const j=M.join(a,b);assert.deepEqual(j,{version:1,now:'6:heart',pics:{'6:heart':{RRRW:3,RRWW:4},'12:cat':{GGGO:4}}});assert.deepEqual(M.join(j,b),j);assert.deepEqual(M.join(null,a),a);assert.equal(M.join(null,undefined),null);
  const bad=M.read({version:1,now:'9:x',pics:{'6:heart':{RRRW:0,WRRR:2,RRRR:1,RRWW:'2',ABCD:1},'7:y':{RRRW:3},'18:New one':{RRRW:3}}});assert.deepEqual(bad,{version:1,now:'',pics:{'18:New one':{RRRW:3}}});assert.deepEqual(M.read({version:2,pics:a.pics}).pics,{});assert.equal(M.same('WRRR'),'RRRW')},
 'a result nobody could get is ignored, so it can’t beat a real one':()=>{for(const [k,w] of ways)if(w.length){const v=n=>({version:1,now:'',pics:{'6:heart':{[k]:n}}});assert.deepEqual(M.read(v(w.length-1)).pics,{},k);assert.equal(M.read(v(w.length)).pics['6:heart'][k],w.length);assert.deepEqual(M.join(v(w.length+2),v(w.length-1)),v(w.length+2));assert.deepEqual(M.join(v(w.length-1),v(w.length+2)),v(w.length+2))}},
 'every picture’s progress is kept, whatever its name':async()=>{const g=await open(),p=g.p,names=await p.evaluate(()=>[6,12,18].flatMap(n=>Object.keys(CubeMosaicTwo.pictures(n)).map(k=>n+':'+k)));assert(names.length>30&&names.some(n=>/[^\x00-\x7f]/.test(n)));
  const all={version:1,now:'18:Café wall',pics:Object.fromEntries(names.map(n=>[n,{RRRW:3,OOWW:2}]))};assert(names.includes(all.now));assert.deepEqual(M.read(all),all);assert.deepEqual(M.join(all,all),all);
  const at=names.filter(n=>n.startsWith('18:')).indexOf(all.now);await g.tap('size18');await g.tap('pic'+at);await g.tap('next');await g.make();await g.tap('picture');const text=await p.innerText('.gameUsed');const s=await g.saved();assert.equal(s.now,all.now);
  const file=await p.evaluate(()=>savedProgress.backup());assert.deepEqual(file.games['mosaics@2x2'],s);await p.evaluate(async f=>{localStorage.removeItem('cubeQuest.game.mosaics.2x2.v1');await savedProgress.restore(f)},file);assert.deepEqual(await g.saved(),s);await g.go();await g.tap('carry');assert.equal(await p.innerText('.gameUsed'),text);await g.done()},
 'a small picture can be built to the end, and it’s kept and backed up':async()=>{const g=await open(),p=g.p;await g.tap('pic0');assert.match(await p.innerText('.gamePage'),/Heart/);await g.tap('next');let n=0;for(;;){await g.make();n++;assert.match(await p.innerText('.gameHead'),/That’s it![^]*Fewest turns!/);if(!await p.locator('#solo [data-act=next]').count())break;await g.tap('next')}
  await g.tap('picture');assert.match(await p.innerText('.gamePage'),/9 \/ 9[^]*You built it!/);const s=await g.saved(),kinds=Object.keys(s.pics['6:heart']);assert.equal(kinds.length,n);const sum=kinds.reduce((a,k)=>a+ways.get(k).length,0);assert.match(await p.innerText('.gamePage'),new RegExp('in '+sum+' turns. The fewest possible is '+sum));assert.equal((await p.evaluate(()=>savedProgress.backup())).games['mosaics@2x2'].pics['6:heart'][kinds[0]],s.pics['6:heart'][kinds[0]]);
  await g.go();assert.equal(await p.locator('[data-act=carry]').count(),0);assert.match(await p.innerText('[data-act=pic0]'),/✓/);await g.done()},
 'one that’s tapped opens, undo is free, watching doesn’t count, and the best try stays':async()=>{const g=await open(),p=g.p;await g.tap('size12');await g.tap('pic1');const px=M.art[12].rocket,c=await p.locator('.mosaicBoard canvas').boundingBox(),at=k=>p.mouse.click(c.x+(k%6+.5)*c.width/6,c.y+(Math.floor(k/6)+.5)*c.height/6);
  await at(0);assert.equal(await p.locator('.mosaicGoal').count(),0,'one colour is there already');await at(2);const s=await g.goal();assert.equal(s,px.slice(4,6)+px.slice(16,18));
  await g.tap('show');await p.waitForSelector('#solo [data-act=try]');assert.deepEqual((await g.saved()).pics,{});await g.tap('try');const way=ways.get(M.same(s)),off='URF'.split('').find(f=>f!==way[0][0]);await g.turn(off);assert.match(await p.innerText('.gameUsed'),/Moves 1/);await p.click('[data-do=undo]');await p.waitForTimeout(60);assert.match(await p.innerText('.gameUsed'),/Moves 0/);
  await g.turn(off);await g.turn(off+"'");await g.make();const row=()=>g.saved().then(v=>v.pics['12:rocket'][M.same(s)]);assert.equal(await row(),way.length+2);assert.doesNotMatch(await p.innerText('.gameHead'),/Fewest turns!/);await g.tap('picture');
  const filled=M.pieces(px,12).filter(k=>M.plain(k)||k===M.same(s)).length;assert.match(await p.innerText('.gameUsed'),new RegExp(filled+' / 36'));await at(2);await g.make();assert.equal(await row(),way.length);await g.go();assert.match(await p.innerText('[data-act=carry]'),new RegExp('Rocket · '+filled+' / 36'));assert.equal(await p.evaluate(()=>cubeHost.note('mosaics','2x2')),filled+' / 36');assert.equal(await p.evaluate(()=>cubeHost.note('mosaics','3x3')),'');await g.done()},
 'no picture is finished before it’s begun':async()=>{const g=await open(),p=g.p;
  const all=await p.evaluate(()=>{const M=CubeMosaicTwo,some=(px,n)=>M.pieces(px,n).some(k=>!M.plain(k));return {ours:[6,12,18].map(n=>Object.values(M.pictures(n)).every(px=>some(px,n))),large:Object.keys(M.pictures(18)),left:Object.entries(artFor(18)).filter(([k,px])=>k!=='Blank'&&!some(px,18)).map(v=>v[0])}});
  assert.deepEqual(all.ours,[true,true,true]);assert.equal(all.left.length,16);assert(all.left.includes('Steps'));assert(all.large.length>500);assert(!all.left.some(n=>all.large.includes(n)));
  // Each is drawn by the time it's scrolled to, however far down.
  await g.tap('size18');const inked=i=>p.evaluate(i=>{const c=document.querySelectorAll('.mosaicShelf canvas')[i];return c.getContext('2d').getImageData(0,0,c.width,c.height).data.some((v,k)=>k%4===3&&v)},i),last=all.large.length-1;
  assert.equal(await inked(last),false);await p.locator('.mosaicShelf canvas').nth(last).scrollIntoViewIfNeeded();await p.waitForTimeout(300);assert.equal(await inked(last),true);assert.equal(await inked(last-1),true);await g.done()},
 'the world map is in both galleries, and named in all five languages':async()=>{for(const [lang,name] of [['en','World map'],['cy','Map o’r byd'],['es','Mapamundi'],['zh','世界地图'],['ja','世界地図']]){const g=await open({lang}),p=g.p;assert.deepEqual(await p.evaluate(()=>[cubeHost.text('World map'),CubeMosaicTwo.words.world.split('|').includes(cubeHost.text('World map')),[9,18,30].map(z=>/^[WRGYOB]+$/.test(artFor(z)['World map'])&&artFor(z)['World map'].length===z*z&&ratings[z]['World map']>=0),!!CubeMosaicTwo.pictures(12).world,!!CubeMosaicTwo.pictures(18)['World map']]),[name,true,[true,true,true],true,true]);await g.done()}},
 'the 3×3’s pictures are used as they are, and nothing of theirs changes':async()=>{const g=await open(),p=g.p,rest=()=>p.evaluate(k=>JSON.stringify(Object.keys(localStorage).filter(v=>v!==k&&!v.startsWith('csp.')).sort().map(v=>[v,localStorage[v]])),key),was=await rest();await g.tap('size18');const names=await p.evaluate(()=>Object.keys(artFor(18)).filter(k=>k!=='Blank'));assert.equal(await p.locator('.mosaicShelf button').count(),names.length-16,'all but the ones with nothing to do');await g.tap('pic2');const n=await p.evaluate(i=>Object.keys(CubeMosaicTwo.pictures(18))[i],2);await g.tap('next');await g.make();assert.equal(Object.keys((await g.saved()).pics)[0],'18:'+n);assert.equal(await rest(),was);await g.done()},
 'Home has it on the 2×2, and shows how far it is':async()=>{const g=await open({seed:{[key]:{version:1,now:'12:rocket',pics:{'12:rocket':{BBBR:3}}}}}),p=g.p;await p.goto(url);await p.waitForSelector('.newHome .ch-door');await p.evaluate(()=>cubeHost.go('mosaics',{puzzle:'2x2'}));assert.equal(await p.evaluate(()=>cubeHost.can('mosaics','2x2')&&cubeHost.can('mosaics','pyraminx')),true);assert.match(await p.innerText('[data-act=carry]'),/Rocket/);await g.done()},
 'two tabs keep everything':async()=>{const g=await open(),p=g.p,b=await p.context().newPage();await g.tap('pic1');await b.goto(url);await b.waitForSelector('.newHome .ch-door');await b.evaluate(k=>localStorage.setItem(k,JSON.stringify({version:1,now:'12:cat',pics:{'12:cat':{GGGO:4}}})),key);await g.tap('next');await g.make();const s=await g.saved();assert.equal(s.pics['12:cat'].GGGO,4);assert.equal(Object.keys(s.pics['6:smile']).length,1);assert.equal(s.now,'6:smile');await g.done()},
 'every page fits a small phone in every language':async()=>{await Promise.all([undefined,'cy','es','zh-Hans','ja'].map(async lang=>{const g=await open({width:320,lang}),p=g.p,fits=async()=>assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true,lang);await fits();await g.tap('size18');await fits();await g.tap('size12');await g.tap('pic4');await fits();await g.tap('next');await fits();await g.make();await fits();if(lang)assert.doesNotMatch(await p.innerText('#solo'),/Moves|That’s|Next cube/);await g.done()}))}
};
let bad=0;const list=Object.entries(tests).filter(([n],i)=>n.includes(process.env.ONLY||'')&&(!process.env.PART||i%+process.env.PART.split('/')[1]===process.env.PART.split('/')[0]-1));
for(const [name,f] of list)try{await f();console.log('ok   '+name)}catch(e){bad++;console.log('FAIL '+name+'\n'+(e.stack||e).toString().slice(0,1000))}
await browser.close();server.close();process.exit(bad?1:0);
