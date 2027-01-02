// One press of Start camera, and then nobody touches the screen until the last face. Someone holds each side up and turns the puzzle when they're told,
// sometimes straight away and sometimes slowly, so the old side is still there when the camera comes back.
// Run: node tests/scan-hands-free.mjs            ONLY=2x2 for one puzzle.
import {createRequire} from 'node:module';import {createServer} from 'node:http';import {readFile} from 'node:fs/promises';
const {chromium}=createRequire(import.meta.url)('playwright'),root=new URL('../',import.meta.url),types={html:'text/html',js:'text/javascript',mjs:'text/javascript'};
const blank='<!doctype html><meta name=viewport content="width=device-width"><body style="margin:0"><div id=box></div><script src=cube-check.js></script><script src=solver/complete.js></script><script src=face-scan.js></script>';
const server=createServer(async(q,s)=>{const n=new URL(q.url,'http://x').pathname.slice(1);try{if(n.includes('..'))throw 0;const b=n?await readFile(new URL(n,root)):blank;s.setHeader('Content-Type',n?types[n.split('.').pop()]||'application/octet-stream':'text/html');s.end(b)}catch{s.statusCode=404;s.end()}}).listen(0,'127.0.0.1');
await new Promise(r=>server.once('listening',r));const browser=await chromium.launch({executablePath:process.env.CHROMIUM});
const people={'turns it straight away':600,'is slow to turn it':4500},sides={'3x3':5,'2x2':5,pyraminx:3};
async function run(puzzle,who,alike){
 const context=await browser.newContext({viewport:{width:412,height:738}}),p=await context.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(6000);await p.goto('http://127.0.0.1:'+server.address().port+'/');
 await p.evaluate(async([puzzle,wait,alike,last])=>{
  const N=360,c=document.createElement('canvas');c.width=c.height=N;const x=c.getContext('2d'),ink={U:'#eef0ef',R:'#1b5fc0',F:'#c9252f',D:'#f2d32c',L:'#16995a',B:'#f4791f'},pyr={R:'#c9252f',G:'#16995a',B:'#1b5fc0',Y:'#f2d32c'};let sides,complete=()=>null;
  const {geometry}=await import('/pyraminx/scan.mjs');
  if(puzzle==='pyraminx'){const {solved,apply}=await import('/pyraminx/model.mjs'),{lastFaces}=await import('/pyraminx/last-face.mjs');let s=apply(solved,['U',"L'",'R','b',"B'",'R','U','L']);while(lastFaces(s).length>1)s=apply(s,['U','R']);sides=[3,1,2].map(f=>({want:[...s.slice(f*9,f*9+9)],draw:()=>geometry(f).map(({id,points})=>[points,pyr[s[id]]])}))}
  else{const n=+puzzle[0],big=CubeCheck.replay(CubeCheck.solved,(alike?"U D'":"R U F' L2 B D' R2 F U2 L").split(' ')),w=262/n;if(n===2)({finish:complete}=await import('/two/pocket.mjs'));
   sides=[...'LFRBU'].map(f=>{const t=(n===3?[0,1,2,3,4,5,6,7,8]:[0,2,6,8]).map(j=>big['URFDLB'.indexOf(f)*9+j]);return {want:t,draw:()=>t.map((v,k)=>{const at=f==='U'?t.length-1-k:k,a=49+w*(at%n),b=49+w*(at/n|0);return [[[a,b],[a+w,b],[a+w,b+w],[a,b+w]],ink[v]]})}})}
  const scan=()=>document.querySelector('#box').firstChild?.shadowRoot,step=()=>{const v=scan();return v?[...v.querySelectorAll('#steps button')].findIndex(b=>b.ariaCurrent==='true'):-1};
  window.scan=scan;window.step=step;window.want=sides.map(s=>s.want);window.live=0;window.buttons=new Set();
  // The person: they hold up one side until the page has moved on, and then turn it after a while. Mid-turn there's nothing to read.
  let showing=0,told=0;const person=setInterval(()=>{const now=step();if(now>showing&&now<last&&!told)told=performance.now();if(told&&performance.now()-told>wait+500){showing++;told=0}
   if(window.pressed&&now>=0&&now<last)for(const b of scan().querySelectorAll('#actions button'))if(b.checkVisibility())window.buttons.add(b.textContent)},50);
  const draw=()=>{x.fillStyle='#77716a';x.fillRect(0,0,N,N);if(told&&performance.now()-told>wait)return;const t=performance.now()/1000;x.save();x.translate(2*Math.sin(t*2),2*Math.cos(t*1.7));for(const [points,col] of sides[showing].draw()){const m=[0,1].map(i=>points.reduce((n,q)=>n+q[i],0)/points.length),d=(vs,f)=>{x.beginPath();vs.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.closePath();x.fillStyle=f;x.fill()};d(points,'#14161a');d(points.map(q=>m.map((v,i)=>v+(q[i]-v)*.9)),col)}x.restore()};
  Object.defineProperty(navigator,'mediaDevices',{value:{getUserMedia:async()=>{window.live++;draw();const s=c.captureStream(20),t=setInterval(()=>s.active?draw():clearInterval(t),50);window.stream=s;return s}}});
  PuzzleScan.mount(document.querySelector('#box'),{puzzle,complete})
 },[puzzle,people[who],alike,sides[puzzle]]);
 await p.locator('#box .go').first().click();await p.evaluate(()=>{window.pressed=true});
 const limit=sides[puzzle]*(people[who]+6000),end=await p.waitForFunction(last=>step()===last&&/check|does/i.test(scan().querySelector('#title').textContent),sides[puzzle],{timeout:limit,polling:100}).then(()=>true,()=>false);
 const at=await p.evaluate(()=>({step:step()+1,title:scan()?.querySelector('#title').textContent,buttons:[...window.buttons],live:window.live,on:!!window.stream?.active}));let wrong=0;
 if(end)for(let k=0;k<sides[puzzle];k++){await p.locator('#box #steps button').nth(k).click();wrong+=await p.evaluate(([k,puzzle])=>{const v=scan(),name={White:'U',Red:puzzle==='pyraminx'?'R':'F',Green:puzzle==='pyraminx'?'G':'L',Yellow:puzzle==='pyraminx'?'Y':'D',Orange:'B',Blue:puzzle==='pyraminx'?'B':'R'},got=[...v.querySelectorAll(puzzle==='pyraminx'?'polygon[role=button]':'.face[aria-hidden=false] button')].map(b=>name[b.getAttribute('aria-label').split(' ').pop()]||'?');return want[k].filter((w,i)=>got[i]!==w).length},[k,puzzle])}
 await context.close();return `${end&&!wrong&&!at.buttons.length&&!at.on&&!errors.length?'ok  ':'FAIL'} ${(puzzle+(alike?', sides alike':'')).padEnd(18)}${who.padEnd(26)}`+(end?`got to the last face, ${wrong} wrong`:`stopped at ${at.step}, “${at.title}”`)+(at.buttons.length?`; buttons while scanning: ${at.buttons.join(', ')}`:'')+`; camera opened ${at.live}×${end&&at.on?' and left on':''}`+(errors.length?'; '+errors[0]:'')
}
const jobs=Object.keys(sides).flatMap(z=>Object.keys(people).map(w=>[z,w])).concat([['2x2','is slow to turn it',true]]).filter(([z])=>!process.env.ONLY||z===process.env.ONLY);
const out=await Promise.all(jobs.map(j=>run(...j).catch(e=>'FAIL '+j.join(' ')+' '+e.message.split('\n')[0])));console.log(out.join('\n'));await browser.close();server.close();if(out.some(l=>l.startsWith('FAIL')))process.exitCode=1;
