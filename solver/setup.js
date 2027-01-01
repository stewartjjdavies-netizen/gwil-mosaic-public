'use strict';
/* Works out turns that make a cube from a solved one without giving away how to solve it. A small worker of its own: it never needs table.bin.
     in:  {cube, best}   the cube, as worker.js takes it, and its shortest known solution, or [] if there isn't one yet
     out: {setup}        turns from solved, or null if none was found
   Reading a set-up backwards always solves the cube. So this goes by way of a random position halfway: a few random turns to get there, then
   the engine's own route on to the cube. Read backwards that is a longer solution, and it doesn't begin like the short one or follow it for long. */
importScripts('min2phase.js','../cube-check.js');
const faces='URFDLB',names=[...faces].flatMap(f=>[f,f+'2',f+"'"]),opposite={U:'D',D:'U',R:'L',L:'R',F:'B',B:'F'};
const inverse=p=>p.map(m=>m.endsWith('2')?m:m.endsWith("'")?m[0]:m+"'").reverse(),quarters=m=>m[1]==='2'?2:m[1]==="'"?3:1;
// Joins turns of the same face, including across a turn of the opposite one.
function tidy(moves){
 const out=[];
 for(const m of moves){
  const i=out.at(-1)?.[0]===m[0]?out.length-1:out.at(-1)?.[0]===opposite[m[0]]&&out.at(-2)?.[0]===m[0]?out.length-2:-1;
  if(i<0){out.push(m);continue}
  const n=(quarters(out[i])+quarters(m))%4;
  if(n)out[i]=m[0]+['','','2',"'"][n];else out.splice(i,1)
 }
 return out
}
// Neighbouring turns of opposite faces can be made in either order, so they're kept together and compared as a pair.
const groups=p=>{const out=[];for(const m of p)if(out.at(-1)?.length===1&&opposite[m[0]]===out.at(-1)[0][0])out.at(-1).push(m);else out.push([m]);return out};
// How many turns two routes share from these groups on, in whichever order suits. Only the first and last groups may match in part.
function shared(a,b,i,j,fromStart){
 let n=0;
 for(let k=0;a[i+k]&&b[j+k];k++){
  const x=a[i+k],y=b[j+k],same=x.filter(m=>y.includes(m)).length;n+=same;
  if(!same||(same<x.length||same<y.length)&&(k||fromStart))break
 }
 return n
}
function tells(setup,best){
 const a=groups(inverse(setup)),b=groups(best),n=best.length;let run=0;
 for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)run=Math.max(run,shared(a,b,i,j));
 return setup.length<Math.max(8,n+2)||shared(a,b,0,0,true)>=Math.min(2,n)||run>=Math.max(2,Math.min(4,n))
}
function wander(n){
 const p=[];
 while(p.length<n){const m=names[Math.random()*18|0],a=p.at(-1)?.[0],b=p.at(-2)?.[0];if(m[0]!==a&&!(opposite[a]===m[0]&&b===m[0]))p.push(m)}
 return p
}
let started=false;
onmessage=({data:{cube,best}})=>{
 if(!started){min2phase.initFull();started=true}
 const begun=performance.now();let win=null;
 if(!best?.length)best=new min2phase.Search().solution(cube,21,1e8,0,0).trim().split(/\s+/).filter(Boolean);
 // Take the shortest of several, so an easy cube isn't a chore to set up. Carry on for longer if there's nothing yet.
 for(let k=0;k<4000;k++){
  const spent=performance.now()-begun;if(k>=400||spent>(win?300:6000))if(win||spent>6000)break;
  const go=wander(2+k%4),route=new min2phase.Search().solution(CubeCheck.replay(cube,go),21,1e8,0,0);if(route.startsWith('Error'))continue;
  const setup=tidy(inverse([...go,...route.trim().split(/\s+/).filter(Boolean)]));
  if(win&&setup.length>=win.length||tells(setup,best)||CubeCheck.replay(CubeCheck.solved,setup)!==cube)continue;
  win=setup
 }
 postMessage({setup:win})
};
