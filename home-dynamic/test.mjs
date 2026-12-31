import fs from 'node:fs';import vm from 'node:vm';
const file=n=>fs.readFileSync(new URL(n,import.meta.url),'utf8'),ctx=vm.createContext({});
new vm.Script(file('./home.js')).runInContext(ctx);new vm.Script(file('../cube-check.js')).runInContext(ctx);
if(process.argv[2])new vm.Script(fs.readFileSync(process.argv[2],'utf8').replace(/^export /gm,'')+'\n;globalThis.oldTwo={turn,replay,solved}').runInContext(ctx);
function runChecks(H,C,T){
 const eq=(a,b)=>{if(a!==b)throw Error(a+" != "+b)};let seed=123456,cases=0;const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed};
 for(const n of [2,3]){const g=H.geometry(n),moves=[..."URFDLBxyz"+(n===3?"MES":"")].flatMap(f=>[f,f+"'",f+"2"]);let s=g.solved;
  for(let i=0;i<2000;i++){const m=moves[rand()%moves.length],next=g.turn(s,m);eq(g.turn(next,m.endsWith("2")?m:m.length===1?m+"'":m[0]),s);eq(g.replay(s,[m,m,m,m]),s);if(n===2&&T)eq(next,T.turn(s,m));
   if(n===3){for(const [f,path] of [["M",["x'","R","L'"]],["E",["y'","U","D'"]],["S",["z","F'","B"]]])eq(g.turn(s,f),g.replay(s,path));const map=Object.fromEntries([..."URFDLB"].map((f,i)=>[next[9*i+4],f]));eq(C.check([...next].map(c=>map[c]).join("")).ok,true)}
   s=next;cases++}
  if(n===3){let a=g.solved,b=C.solved;const ms=[..."URFDLB"].flatMap(f=>[f,f+"'",f+"2"]);for(let i=0;i<2000;i++){const m=ms[rand()%ms.length];a=g.turn(a,m);b=C.replay(b,[m]);eq(a,b);cases++}}
  const q=H.session(n),initial=q.state().position;eq(q.move("R'").done,true);eq(q.undo().position,initial);q.move("x");eq(q.state().turns,0);q.undo();eq(q.destination("challenge").position,initial);eq(q.destination("own").puzzle,n+"x"+n);
  for(const route of ["dailyScramble","dailySolve","learn","faces","mosaic","saved","records"])eq(q.destination(route).destination,route);
  q.next();const c=H.copyContext({resume:{destination:"mosaic",label:"Continue your picture"},dailyScramble:8,dailySolve:-1});eq(c.dailyScramble,5);eq(c.dailySolve,0);eq(H.presentation(q.state(),c)[3],"mosaic");q.move("R");eq(H.presentation(q.state(),c)[3],"challenge");eq(H.copyContext({resume:{destination:"unknown",label:"bad"}}).resume,null);q.size(n===3?2:3);eq(q.state().position.length,n===3?24:54);
 }
 return cases;
}
console.log(runChecks(ctx.CubeQuestHome,ctx.CubeCheck,ctx.oldTwo)+' geometry and replay cases, session/context/routes passed'+(process.argv[2]?' with exact 2x2 comparator':' (external 2x2 comparator omitted)'));
