// The scanner in something like a real room: each puzzle is drawn in perspective, a little unsteady, in different light and holds.
// It says how many faces were captured by themselves, how long the slowest took, and how many stickers were misread or left for the player to fill in.
// Start camera is the only thing pressed until the last face, and nothing is put right on the way.
// Run: node tests/scan-room.mjs            ONLY=pyraminx or ONLY=cool for part of it, SEE=folder for pictures of what the camera saw.
import {createRequire} from 'node:module';import {createServer} from 'node:http';import {readFile} from 'node:fs/promises';
const {chromium}=createRequire(import.meta.url)('playwright'),root=new URL('../',import.meta.url),types={html:'text/html',js:'text/javascript',mjs:'text/javascript'};
const blank='<!doctype html><meta name=viewport content="width=device-width"><body style="margin:0"><div id=box></div><script src=cube-check.js></script><script src=solver/complete.js></script><script src=face-scan.js></script>';
const server=createServer(async(q,s)=>{const n=new URL(q.url,'http://x').pathname.slice(1);try{if(n.includes('..'))throw 0;const b=n?await readFile(new URL(n,root)):blank;s.setHeader('Content-Type',n?types[n.split('.').pop()]||'application/octet-stream':'text/html');s.end(b)}catch{s.statusCode=404;s.end()}}).listen(0,'127.0.0.1');
await new Promise(r=>server.once('listening',r));
// light: what's left of red, green and blue. size: 1 is exactly the guide. at: how far off centre, as a part of the picture. Angles are in degrees.
const rooms={
 'plain light, held exactly':{},
 'daylight, held roughly':{light:[.96,.98,1],size:.93,at:[.03,-.025],roll:3,yaw:5,pitch:-4},
 'cool bulb':{light:[.7,.85,1],size:.95,at:[-.02,.02],roll:-2},
 'very cool bulb':{light:[.58,.79,1],size:.95,at:[.02,.01],roll:2},
 'warm bulb':{light:[1,.84,.6],size:.95,at:[.02,-.02],roll:2},
 'dim room':{light:[.45,.42,.38],size:.95,at:[.01,.02],roll:-2},
 'shine on one corner':{glare:true,size:.95,at:[-.02,0]},
 'further away and to one side':{size:.82,at:[.07,-.05],roll:4},
 'tilted':{size:.95,roll:-7,yaw:12,pitch:8},
 'fingers on the edges':{fingers:true,size:.93,at:[.01,.01],roll:2},
 // Two or three things at once, as it usually is.
 'cool bulb, tilted, with fingers':{light:[.66,.83,1],size:.9,at:[-.03,.03],roll:5,yaw:-10,pitch:5,fingers:true},
 'warm and dim, held roughly':{light:[.62,.5,.36],size:.9,at:[.04,.02],roll:-5,yaw:6,pitch:-6},
 'close up':{light:[.95,.97,1],size:1.14,at:[.01,-.02],roll:-3},
 // A maker's name printed on one sticker of every side, and on the middle one of a 3×3. across: 1 reaches the sticker's edges. off: how far from its middle.
 'blue logo':{print:{ink:'#1b5fc0',across:.5}},
 // A white sticker with a blue logo read as blue on a real 2×2.
 'blue logo on white':{print:{ink:'#1b5fc0',across:.6,on:'U'},size:.95,roll:2},
 'very big blue logo on white':{print:{ink:'#1b5fc0',across:.72,on:'U'},size:.95},
 'blue logo on white, cool light':{print:{ink:'#1b5fc0',across:.6,on:'U'},light:[.7,.85,1],size:.94,yaw:6},
 'red logo':{print:{ink:'#c9252f',across:.5},size:.95,at:[.02,-.01],roll:3},
 'black logo':{print:{ink:'#17181b',across:.55},size:.95,roll:-2},
 'white logo':{print:{ink:'#f4f5f4',across:.5},size:.95,at:[-.02,.01],roll:2},
 'yellow logo, off centre':{print:{ink:'#f2d32c',across:.42,off:[.22,-.15]},size:.95},
 'big green logo':{print:{ink:'#16995a',across:.64},size:.95,roll:2},
 'orange logo in cool light':{print:{ink:'#f4791f',across:.5},light:[.7,.85,1],size:.95,at:[.01,.02]},
 'blue logo in a warm, dim room':{print:{ink:'#1b5fc0',across:.5},light:[.62,.5,.36],size:.93,roll:-3},
 'purple logo, off centre, tilted':{print:{ink:'#6b3fa0',across:.45,off:[-.2,.2]},size:.93,roll:-6,yaw:10,pitch:6}
};
const order={'3x3':'LFRBU','2x2':'LFRBU',pyraminx:[3,1,2]},browser=await chromium.launch({executablePath:process.env.CHROMIUM});
async function run(puzzle,name){
 const context=await browser.newContext({viewport:{width:412,height:738},reducedMotion:'reduce'}),p=await context.newPage();p.setDefaultTimeout(8000);await p.goto('http://127.0.0.1:'+server.address().port+'/');
 await p.evaluate(async([puzzle,room,order])=>{
  const N=540,c=document.createElement('canvas');c.width=c.height=N;const x=c.getContext('2d'),seen=window.seen=c;
  const fill={U:'#eef0ef',R:'#1b5fc0',F:'#c9252f',D:'#f2d32c',L:'#16995a',B:'#f4791f',r:'#c9252f',g:'#16995a',b:'#1b5fc0',y:'#f2d32c'};
  const big=CubeCheck.replay(CubeCheck.solved,"R U F' L2 B D' R2 F".split(' '));let faces;
  if(puzzle==='pyraminx'){const {geometry}=await import('/pyraminx/scan.mjs'),{solved,apply}=await import('/pyraminx/model.mjs'),now=apply(solved,['U',"L'",'R','b',"B'",'R']);
   faces=order.map(f=>{const g=geometry(f);return g.map(({id,points})=>({want:now[id],points:points.map(q=>q.map(v=>v/360-.5))}))})}
  else{const n=+puzzle[0],w=.73/n;faces=[...order].map(f=>(n===3?[0,1,2,3,4,5,6,7,8]:[0,2,6,8]).map(j=>big['URFDLB'.indexOf(f)*9+j]).map((want,k,all)=>{const at=f==='U'?all.length-1-k:k,a=-.73/2+w*(at%n),b=-.73/2+w*(at/n|0);return {want,logo:f==='U'&&n===3&&k===4,points:[[a,b],[a+w,b],[a+w,b+w],[a,b+w]]}}))}
  window.want=faces.map(f=>f.map(t=>t.want));
  const rad=a=>(a||0)*Math.PI/180,[lr,lg,lb]=room.light||[1,1,1],grain=document.createElement('canvas');grain.width=grain.height=N;const gx=grain.getContext('2d'),gd=gx.createImageData(N,N);for(let i=0,s=7;i<gd.data.length;i+=4){s=s*16807%2147483647;gd.data[i]=gd.data[i+1]=gd.data[i+2]=s%256;gd.data[i+3]=18}gx.putImageData(gd,0,0);
  const scan=()=>document.querySelector('#box').firstChild?.shadowRoot;window.scan=scan;window.step=()=>{const v=scan();return v?[...v.querySelectorAll('#steps button')].findIndex(b=>b.ariaCurrent==='true'):-1};
  let t0=performance.now();
  let k=0,told=0;const draw=()=>{const now=step();if(now>k&&now<faces.length&&!told)told=performance.now();const gone=told?performance.now()-told:0;if(gone>1100){k++;told=0}const t=(performance.now()-t0)/1000,sway=[.004*Math.sin(t*2.1),.004*Math.cos(t*1.7)],yaw=rad(room.yaw),pitch=rad(room.pitch),roll=rad((room.roll||0)+.4*Math.sin(t*1.3)),z=room.size||1,at=room.at||[0,0];
   const P=([a,b])=>{const X=a*Math.cos(roll)-b*Math.sin(roll),Y=a*Math.sin(roll)+b*Math.cos(roll),X2=X*Math.cos(yaw),Z=X*Math.sin(yaw)+Y*Math.sin(pitch),Y2=Y*Math.cos(pitch),d=2.6/(2.6+Z);return [(X2*d*z+.5+at[0]+sway[0])*N,(Y2*d*z+.5+at[1]+sway[1])*N]};
   const poly=(vs,col)=>{x.beginPath();vs.map(P).forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.closePath();x.fillStyle=col;x.fill()};
   x.globalCompositeOperation='source-over';const back=x.createLinearGradient(0,0,N,N);back.addColorStop(0,'#8d8478');back.addColorStop(1,'#6a6660');x.fillStyle=back;x.fillRect(0,0,N,N);x.fillStyle='#4d4a47';x.fillRect(0,N*.9,N,N*.1);
   if(gone<=600||gone>1100)for(const s of faces[k]){const m=[0,1].map(i=>s.points.reduce((n,q)=>n+q[i],0)/s.points.length),inset=s.points.length===3?.86:.9;poly(s.points.map(q=>m.map((v,i)=>v+(q[i]-v)*1.03)),'#14161a');poly(s.points.map(q=>m.map((v,i)=>v+(q[i]-v)*inset)),fill[s.want.length===1&&puzzle==='pyraminx'?s.want.toLowerCase():s.want]);
    if(s.logo){const r=.045;poly([[m[0]-r,m[1]-r],[m[0]+r,m[1]-r*.4],[m[0]+r*.3,m[1]+r]],'#3157b0')}
    const at=faces[k].indexOf(s),tri=s.points.length===3;if(room.print&&at===(puzzle==='3x3'?4:puzzle==='2x2'?room.print.on&&faces[k].findIndex(t=>t.want===room.print.on)>=0?faces[k].findIndex(t=>t.want===room.print.on):k%4:[2,5,0][k])){const {ink,across,off=[0,0]}=room.print,half=(tri?.26:.45)*Math.hypot(s.points[1][0]-s.points[0][0],s.points[1][1]-s.points[0][1]),o=off.map(v=>v*half);poly(Array.from({length:20},(_,i)=>[m[0]+o[0]+half*across*Math.cos(i*Math.PI/10),m[1]+o[1]+half*across*.8*Math.sin(i*Math.PI/10)]),ink)}}
   if(room.fingers){x.fillStyle='#c99a7c';for(const [a,b] of [[-.5*.73-.02,.06],[.5*.73+.02,.02]]){const [u,v]=P(puzzle==='pyraminx'?[a*.72,b+.02]:[a,b]);x.beginPath();x.ellipse(u,v,N*.055,N*.09,0,0,7);x.fill()}}
   if(room.glare){const [u,v]=P([.2,puzzle==='pyraminx'?.2:-.2]),g=x.createRadialGradient(u,v,0,u,v,N*.16);g.addColorStop(0,'#ffffffd0');g.addColorStop(1,'#ffffff00');x.fillStyle=g;x.fillRect(0,0,N,N)}
   x.globalCompositeOperation='multiply';x.fillStyle=`rgb(${[lr,lg,lb].map(v=>Math.round(v*255))})`;x.fillRect(0,0,N,N);const edge=x.createLinearGradient(0,0,N,0);edge.addColorStop(0,'#fff');edge.addColorStop(1,'#d9d9d9');x.fillStyle=edge;x.fillRect(0,0,N,N);x.globalCompositeOperation='source-over';x.drawImage(grain,0,0)};
  Object.defineProperty(navigator,'mediaDevices',{value:{getUserMedia:async()=>{draw();const s=c.captureStream(20),t=setInterval(()=>s.active?draw():clearInterval(t),50);return s}}});
  window.read=()=>{const v=scan();if(puzzle==='pyraminx')return [...v.querySelectorAll('polygon[role=button]')].map(b=>({Red:'R',Green:'G',Blue:'B',Yellow:'Y'})[b.ariaLabel?.split(': ')[1]??b.getAttribute('aria-label').split(': ')[1]]||'?');return [...v.querySelectorAll('.face[aria-hidden=false] button')].map(b=>({White:'U',Red:'F',Green:'L',Yellow:'D',Orange:'B',Blue:'R'})[b.ariaLabel.split(' ').pop()]||'?')};
  window.ready=()=>{const v=scan();return !!v&&(puzzle==='pyraminx'?v.querySelectorAll('polygon[role=button]').length===9:!!v.querySelector('.face[aria-hidden=false]'))};
  PuzzleScan.mount(document.querySelector('#box'),{puzzle,complete:()=>null})
 },[puzzle,rooms[name],order[puzzle]]);
 const last=order[puzzle].length,out=[],began=Date.now();await p.locator('#box .go').first().click();
 const end=await p.waitForFunction(()=>{const v=scan();return !v.querySelector('#camera').checkVisibility()&&[...v.querySelectorAll('#actions .go,#actions button')].some(b=>b.checkVisibility())&&v.querySelectorAll('#steps button:not(:disabled)').length>=v.querySelectorAll('#steps button').length-2},last,{timeout:45000,polling:100}).then(()=>true,()=>false),time=(Date.now()-began)/last;
 if(process.env.SEE)await p.evaluate(()=>seen.toDataURL()).then(async u=>(await import('node:fs/promises')).writeFile(`${process.env.SEE}/${puzzle} ${name}.png`,Buffer.from(u.split(',')[1],'base64')));
 const where=await p.evaluate(()=>step()+1+' “'+scan().querySelector('#title').textContent+'”');let unread=0,rings=0;
 if(end)for(let k=0;k<last;k++){const dot=p.locator('#box #steps button').nth(k);if(!await dot.isDisabled())await dot.click();
  const [now,want,ringed]=await p.evaluate(k=>[read(),want[k],scan().querySelectorAll('.unsure,[data-unsure],.ring,[data-uncertain=true]').length],k),bad=want.flatMap((w,i)=>now[i]===w?[]:[i]);out.push(bad.length);unread+=bad.filter(i=>now[i]==='?').length;rings+=ringed}
 else{const n=await p.evaluate(()=>step());for(let k=0;k<last;k++)out.push(k<n?0:'–')}
 await context.close();const need=order[puzzle].length,caught=out.filter(v=>v!=='–').length,wrong=out.filter(v=>v!=='–').reduce((a,b)=>a+b,0);return {puzzle,name,need,caught,wrong:wrong-unread,unread,rings,time,out,where}
}
const jobs=Object.keys(order).flatMap(z=>Object.keys(rooms).map(n=>[z,n])).filter(([z,n])=>!process.env.ONLY||z===process.env.ONLY||n.includes(process.env.ONLY)||process.env.ONLY===z+' logo'&&n.includes('logo')),rows=[];
await Promise.all(Array.from({length:+process.env.AT||4},async()=>{for(let j;j=jobs.shift();)rows.push(await run(...j).catch(e=>({puzzle:j[0],name:j[1],error:e.message.split('\n')[0]})))}));
for(const z of Object.keys(order))for(const n of Object.keys(rooms)){const r=rows.find(r=>r.puzzle===z&&r.name===n);if(r)console.log(`${z.padEnd(9)}${n.padEnd(32)}`+(r.error?'broke: '+r.error:`${r.caught}/${r.need} captured, ${r.wrong} misread, ${r.unread} left as ?, ${r.rings} ringed, ${(r.time/1000).toFixed(1)}s a side with the turn  [${r.out.join(' ')}]  ended at ${r.where}`))}
await browser.close();server.close();
