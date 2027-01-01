// The shared screen for games in files of their own (#67), with a small made-up game in place of a real one. Also the way into drawing from Home.
// Run: node tests/games.mjs. ONLY=<part of a name> runs some of it.
import {createRequire} from 'node:module';import {createServer} from 'node:http';import {readFile} from 'node:fs/promises';import assert from 'node:assert/strict';
const {chromium}=createRequire(import.meta.url)('playwright'),root=new URL('../',import.meta.url),types={html:'text/html',js:'text/javascript',mjs:'text/javascript',css:'text/css',json:'application/json',svg:'image/svg+xml',woff2:'font/woff2',wasm:'application/wasm'};
const server=createServer(async(q,s)=>{const n=new URL(q.url,'http://x').pathname.slice(1);try{if(n.includes('..'))throw 0;const b=await readFile(new URL(n,root));s.writeHead(200,{'content-type':types[n.split('.').pop()]||'text/plain'});s.end(b)}catch{s.writeHead(404);s.end()}}).listen(0);
await new Promise(r=>server.once('listening',r));const browser=await chromium.launch(),url='http://127.0.0.1:'+server.address().port+'/index.html';
const game=()=>{
 window.log=[];window.cube0=CubeCheck.replay(CubeCheck.solved,['R','U',"F'",'L']);
 CubeGames.add({id:'plotTwist',tint:{page:'#ffe9f3'},open(stage){
  window.stage=stage;const go=(extra={})=>{window.board=stage.board({title:'Plot Twist',cube:cube0,head:'<div class="panel">Head</div>',foot:'<button class="button" data-act="again">Start again</button>',on:{again(){log.push('again')}},
   allow:t=>!window.refuse,turned:t=>log.push([t.turns.join(' '),t.cost,t.undo,String(t.half),t.cube]),...extra});stage.time.start()};
  window.begin=go;stage.page({title:'Plot Twist',html:'<div class="panel"><p>Rules</p></div><button class="pill" data-act="go">Play</button>',on:{go:()=>go()}});return {leave(){log.push('leave '+(stage.time.ms>0))},save(){log.push('save')}}}})
};
const open=async({calm=true,width=390,seed={}}={})=>{const context=await browser.newContext({viewport:{width,height:844},serviceWorkers:'block',reducedMotion:calm?'reduce':'no-preference'}),p=await context.newPage(),errors=[];p.setDefaultTimeout(9000);p.on('pageerror',e=>errors.push(e.message));
 await p.addInitScript(seed=>{localStorage.setItem('cubeQuest.firstMosaic.v1','1');for(const k in seed)localStorage.setItem(k,seed[k])},seed);await p.goto(url);await p.waitForSelector('.newHome [data-action]');await p.evaluate(game);
 return {p,go:async()=>{assert.equal(await p.evaluate(()=>cubeHost.go('plotTwist',{puzzle:'3x3'})),true);await p.waitForSelector('.gamePage .pill')},play:async()=>{await p.click('[data-act=go]');await p.waitForSelector('.solveArena')},
  turn:async(m,ms=260)=>{await p.keyboard.press((m[1]?'Shift+':'')+m[0].toLowerCase());await p.waitForTimeout(ms)},log:()=>p.evaluate(()=>log),done:async()=>{assert.deepEqual(errors,[]);await context.close()}}};
const follow=(p,log)=>p.evaluate(log=>{let q=cube0;for(const l of log)if(Array.isArray(l)){q=CubeCheck.replay(q,l[0].split(' '));if(q!==l[4])return 'wrong cube after '+l[0]}return q===board.cube},log);
const tests={
 'a game can only be opened once its file is there':async()=>{const context=await browser.newContext({serviceWorkers:'block'}),p=await context.newPage();await p.route('**/games/**',r=>r.abort());await p.goto(url);await p.waitForFunction(()=>window.cubeHost);
  assert.deepEqual(await p.evaluate(()=>[cubeHost.can('plotTwist','3x3'),cubeHost.can('plotTwist','2x2'),cubeHost.can('draw','3x3')]),[false,false,true]);await p.evaluate(game);assert.equal(await p.evaluate(()=>cubeHost.can('plotTwist','3x3')),true);await context.close()},
 'turns are named by their colours, counted like the rest of the game, and undo gives back what they cost':async()=>{for(const calm of [true,false]){const g=await open({calm});await g.go();await g.play();
  for(const m of ['R','R','R',"R'",'M','M','E','U','F'])await g.turn(m);for(let i=0;i<2;i++){await g.p.click('[data-do=undo]');await g.p.waitForTimeout(260)}
  const log=await g.log();assert.equal(await follow(g.p,log),true);assert.deepEqual(log.map(l=>l[1]),[1,0,1,1,2,0,2,1,1,1,1]);assert.deepEqual(log.slice(0,3).map(l=>l[3]),['R','null','R']);assert.equal(log[4][0],"R L'");assert.deepEqual(log.map(l=>l[2]),[...Array(9).fill(false),true,true]);await g.done()}},
 'quick turns are never lost, and the game hears of each before the next':async()=>{const g=await open({calm:false});await g.go();await g.play();for(const m of ['R','U','F','L','D','B',"R'",'U'])await g.turn(m,15);await g.p.waitForTimeout(400);const log=await g.log();assert.equal(log.length,8);assert.equal(await follow(g.p,log),true);await g.done()},
 'a refused turn changes nothing':async()=>{const g=await open();await g.go();await g.play();await g.turn('R');await g.p.evaluate(()=>{refuse=true});const was=await g.p.evaluate(()=>board.cube);await g.turn('U');await g.p.click('[data-do=undo]');assert.equal(await g.p.evaluate(()=>board.cube),was);assert.equal((await g.log()).length,1);await g.done()},
 'the cube turns itself, and nobody can turn it meanwhile':async()=>{for(const calm of [true,false]){const g=await open({calm}),p=g.p;await g.go();await g.play();await g.turn('M');
  assert.equal(await p.evaluate(async()=>{const was=board.cube,w=board.play(['D',"L'"]);for(const key of ['r','u'])document.dispatchEvent(new KeyboardEvent('keydown',{key,bubbles:true}));await w;return board.cube===CubeCheck.replay(was,['D',"L'"])}),true);
  assert.equal(await p.isDisabled('[data-do=undo]'),true);assert.equal((await g.log()).length,1);await g.turn('R');assert.equal((await g.log()).at(-1)[0],'R','held the usual way again');
  assert.equal(await p.evaluate(async()=>{await board.show(CubeCheck.solved,{mark:[1,7,28,34],hold:100});return board.cube===CubeCheck.solved}),true);await p.evaluate(()=>board.lock(true));await g.turn('U');assert.equal((await g.log()).length,2);await g.done()}},
 'a game carries on with its undo':async()=>{const g=await open(),p=g.p;await g.go();
  await p.evaluate(()=>{window.first=cube0;cube0=CubeCheck.replay(cube0,['R','U',"L'",'F']);begin({undoHistory:[{turns:['R'],cost:1},{turns:['U',"L'"].slice(0,1),cost:1},{turns:["L'"],cost:1},{turns:['F'],cost:1}]})});await p.waitForSelector('.solveArena');
  assert.equal(await p.evaluate(()=>board.cube===cube0),true);await g.turn('F');assert.equal((await g.log())[0][1],0,'the second half of a half turn is still free');for(let i=0;i<5;i++)await p.click('[data-do=undo]');assert.equal(await p.evaluate(()=>board.cube===first),true);assert.equal(await p.isDisabled('[data-do=undo]'),true);
  await p.evaluate(()=>{cube0=CubeCheck.replay(first,['R',"L'"]);begin({undoHistory:[{turns:['R',"L'"],cost:2}]})});await g.turn('M');assert.equal((await g.log()).at(-1)[1],0);await p.click('[data-do=undo]');await p.click('[data-do=undo]');assert.equal(await p.evaluate(()=>board.cube===first),true);await g.done()},
 'a game can have a 2×2, turned and undone by the same rules, with a save of its own':async()=>{const g=await open(),p=g.p;
  assert.equal(await p.evaluate(()=>cubeHost.can('plotTwist','2x2')),false,'not until it says so');
  await p.evaluate(async()=>{window.two=await import('./two/model.mjs');log.length=0;window.small=two.replay(two.solved,["R","U","F'"]);
   CubeGames.add({id:'plotTwist',puzzles:['3x3','2x2'],tint:{page:'#ffe9f3'},join:(a,b,puzzle)=>({...a,...b,puzzle}),open(stage){window.stage=stage;
    const go=()=>{window.board=stage.board({title:'Plot Twist',cube:small,turned:t=>log.push([t.turns.join(' '),t.cost,t.undo,String(t.half),t.cube]),mask:()=>window.hide||[]})};stage.page({title:'Plot Twist',html:'<button class="pill" data-act="go">Play</button>',on:{go}})}})});
  assert.deepEqual(await p.evaluate(()=>['3x3','2x2','pyraminx'].map(v=>cubeHost.can('plotTwist',v))),[true,true,false]);assert.equal(await p.evaluate(()=>cubeHost.go('plotTwist',{puzzle:'2x2'})),true);await g.play();assert.equal(await p.evaluate(()=>stage.puzzle),'2x2');
  for(const m of ['F','R','R','M','U',"L'",'D','B'])await g.turn(m);await p.click('[data-do=undo]');await p.waitForTimeout(260);
  assert.deepEqual((await g.log()).map(l=>l.slice(0,4)),[['F',1,false,'F'],['R',1,false,'R'],['R',0,false,'null'],['U',1,false,'U'],["L'",1,false,"L'"],['D',1,false,'D'],['B',1,false,'B'],["B'",1,true,'D']],'a 2×2 has no middle layers');
  assert.equal(await p.evaluate(()=>{let q=small;for(const l of log){q=two.replay(q,l[0].split(' '));if(q!==l[4])return 'wrong after '+l[0]}return q===board.cube&&q.length===24}),true);
  assert.equal(await p.evaluate(async()=>{const was=board.cube;await board.play(['D',"L'"]);return board.cube===two.replay(was,['D',"L'"])}),true);
  assert.equal(await p.evaluate(async()=>{await board.show(two.solved,{mark:[0,23],hold:60});return board.cube===two.solved}),true);
  // Colours are hidden on the picture only, and a bad list hides every square rather than giving one away.
  assert.deepEqual(await p.evaluate(()=>{const shown=()=>{const c=document.querySelector('.viewport canvas'),d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let grey=0,colour=0;for(let i=0;i<d.length;i+=4){const k=[d[i],d[i+1],d[i+2]].join();if(k==='156,163,175')grey++;if(k==='31,157,85'||k==='22,163,74'||Math.max(d[i],d[i+1],d[i+2])-Math.min(d[i],d[i+1],d[i+2])>90)colour++}return [grey>500,colour>500]};
   window.hide=[0];document.querySelector('.viewport canvas').getContext('2d');return board.show(two.solved).then(()=>{const one=shown();window.hide=[24];return board.show(two.solved).then(()=>[one,shown(),board.cube===two.solved])})}),[[true,true],[true,false],true]);
  await p.evaluate(()=>stage.save({a:1}));assert.deepEqual(await p.evaluate(()=>Object.keys(localStorage).filter(k=>k.startsWith('cubeQuest.game.'))),['cubeQuest.game.plotTwist.2x2.v1']);await g.done()},
 'each puzzle’s save goes in the backup under its own name':async()=>{const g=await open({seed:{'cubeQuest.game.plotTwist.v1':'{"v":3}','cubeQuest.game.plotTwist.2x2.v1':'{"v":2}'}}),p=g.p;
  await p.evaluate(()=>CubeGames.add({id:'plotTwist',puzzles:['3x3','2x2'],join:(a,b,puzzle)=>a||b?{...b,...a,puzzle}:null,open(){}}));
  const file=await p.evaluate(()=>savedProgress.backup().games);assert.deepEqual(file.plotTwist,{v:3,puzzle:'3x3'});assert.deepEqual(file['plotTwist@2x2'],{v:2,puzzle:'2x2'});
  await p.evaluate(games=>{for(const k of Object.keys(localStorage))if(k.startsWith('cubeQuest.game.'))localStorage.removeItem(k);savedProgress.restore({games})},file);
  assert.deepEqual(await p.evaluate(()=>['','.2x2'].map(v=>JSON.parse(localStorage.getItem('cubeQuest.game.plotTwist'+v+'.v1')).v)),[3,2]);await g.done()},
 'leaving tells the game once, puts Home back, and touches nobody else’s saves':async()=>{const g=await open(),p=g.p,rest=()=>p.evaluate(()=>JSON.stringify(Object.keys(localStorage).filter(k=>!k.startsWith('cubeQuest.game.')&&!k.startsWith('csp.')).sort().map(k=>[k,localStorage[k]])));const was=await rest();await g.go();await g.play();await g.turn('R');
  assert.equal(await p.evaluate(()=>stage.save({a:1})!==false&&stage.load().a),1);await p.click('[data-act=again]');await p.waitForTimeout(50);await p.click('[data-do=gameBack]');await p.waitForSelector('.newHome [data-action]');const log=await g.log();assert.deepEqual(log.slice(-2),['again','leave true']);
  assert.equal(await rest(),was);assert.equal(await p.evaluate(()=>{stage.page({title:'x',html:'late'});board.head('late');return document.body.innerText.includes('late')}),false,'and a game that’s been left can’t draw');await g.done()},
 'the page fits, with buttons or without, on a small phone and a wide screen':async()=>{for(const [width,buttons] of [[320,true],[320,false],[390,false],[1100,true]]){const g=await open({width,seed:{'cubeQuest.solveView.v1':JSON.stringify({buttons,spatial:true})}}),p=g.p;await g.go();
  const fits=()=>p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth);assert.equal(await fits(),true);await g.play();assert.equal(await fits(),true);const c=await p.locator('.viewport canvas').boundingBox();assert.ok(c.width>Math.min(230,width*.6),width+' '+c.width);
  assert.equal(await p.evaluate(()=>getComputedStyle(document.body).backgroundColor),'rgb(255, 233, 243)');await g.done()}},
 'Draw opens an empty picture ready to draw on, and goes back to one that’s been started':async()=>{const g=await open(),p=g.p;await p.evaluate(()=>cubeHost.go('draw',{puzzle:'3x3'}));await p.waitForSelector('#solo',{state:'hidden'});assert.equal(await p.isVisible('#grid'),true);assert.equal(await p.locator('dialog[open]').count(),0);
  const b=await p.locator('#grid').boundingBox();const seen=async()=>(await p.locator('#grid').screenshot()).toString('base64');const empty=await seen();await p.mouse.click(b.x+b.width*.3,b.y+b.height*.3);await p.waitForTimeout(200);const drawn=await seen();assert.notEqual(drawn,empty);
  await p.click('#dailyLaunch');await p.waitForSelector('.newHome [data-action]');await p.evaluate(()=>cubeHost.go('draw',{puzzle:'3x3'}));await p.waitForSelector('#solo',{state:'hidden'});await p.waitForTimeout(200);assert.equal(await seen(),drawn);await g.done()},
};
let bad=0;const list=Object.entries(tests).filter(([n])=>n.includes(process.env.ONLY||''));
const run=async([name,f])=>{try{await f();console.log('ok   '+name)}catch(e){bad++;console.log('FAIL '+name+'\n'+(e.stack||e).toString().slice(0,700))}};
for(let i=0;i<list.length;i+=3)await Promise.all(list.slice(i,i+3).map(run));
await browser.close();server.close();process.exit(bad?1:0);
