// Cube Slider: a corner target, one buffer row/column and one gap.
// No dependence on the 3-D cube, its library, the host or the DOM.
(function(root){
 'use strict';
 const VERSION=1, SIZES=[2,3,4], COLOURS='WRGY', BUFFER_ROW='B', BUFFER_COL='O', GAP='.';
 // These are scramble walk lengths, not promised optimal solve distances.
 const SETTINGS=Object.freeze({
  2:Object.freeze({steps:8,minMismatch:2}),
  3:Object.freeze({steps:24,minMismatch:4}),
  4:Object.freeze({steps:48,minMismatch:7})
 });
 const int=(n,a,b)=>Number.isSafeInteger(n)&&n>=a&&n<=b;
 const sizeOK=n=>SIZES.includes(n);
 const seedOK=n=>int(n,1,0xffffffff);
 function rng(seed){
  let x=seed>>>0;
  return n=>{x^=x<<13;x^=x>>>17;x^=x<<5;return (x>>>0)%n;};
 }
 function shuffle(a,random){
  a=a.slice();for(let i=a.length-1;i>0;i--){const j=random(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;
 }
 function adjacent(width,index){
  if(!int(width,3,5)||!int(index,0,width*width-1))return [];
  const x=index%width,y=Math.floor(index/width),out=[];
  if(x>0)out.push(index-1);if(x<width-1)out.push(index+1);
  if(y>0)out.push(index-width);if(y<width-1)out.push(index+width);
  return out;
 }
 function slide(board,width,index){
  if(typeof board!=='string'||board.length!==width*width||!int(index,0,board.length-1))return null;
  const gap=board.indexOf(GAP);if(!adjacent(width,gap).includes(index))return null;
  const a=[...board];[a[gap],a[index]]=[a[index],a[gap]];return a.join('');
 }
 function targetAt(board,n){
  const w=n+1;return Array.from({length:n},(_,r)=>board.slice(r*w,r*w+n)).join('');
 }
 function mismatch(board,n,target){
  const actual=targetAt(board,n);return [...target].reduce((sum,c,i)=>sum+(c!==actual[i]),0);
 }
 function won(board,n,target){return targetAt(board,n)===target;}
 function goalFor(n,target){
  return Array.from({length:n},(_,r)=>target.slice(r*n,r*n+n)+BUFFER_COL).join('')+
   BUFFER_ROW.repeat(n)+GAP;
 }
 function generate(n,seed){
  if(!sizeOK(n)||!seedOK(seed))throw TypeError('Invalid slider puzzle');
  const w=n+1,random=rng(seed),settings=SETTINGS[n];
  // Four target colours occur as evenly as possible; two spare colours are
  // reserved for the buffer only. Even the smallest target uses all four.
  const target=shuffle(Array.from({length:n*n},(_,i)=>COLOURS[i%4]),random).join('');
  const goal=goalFor(n,target);
  let best=null;
  for(let attempt=0;attempt<96;attempt++){
   let board=goal,prev=-1,walk=[],seen=new Set([goal]);
   for(let i=0;i<settings.steps;i++){
    const gap=board.indexOf(GAP),choices=adjacent(w,gap).filter(j=>j!==prev);
    const unseen=choices.filter(j=>!seen.has(slide(board,w,j)));
    const options=unseen.length?unseen:choices;
    const j=options[random(options.length)];
    prev=gap;board=slide(board,w,j);seen.add(board);walk.push(j);
   }
   const score=mismatch(board,n,target);
   if(!best||score>best.score)best={board,walk,score};
   if(score>=settings.minMismatch)return {n,width:w,seed,target,goal,start:board,walk};
  }
  // A seed with unusually repetitive walks still gets a reachable, unsolved
  // board. The deterministic two-step escape moves the gap into the target.
  if(best&&best.score>0)return {n,width:w,seed,target,goal,start:best.board,walk:best.walk};
  const walk=[w*w-1-w,w*w-2-w];
  const start=walk.reduce((s,i)=>slide(s,w,i),goal);
  return {n,width:w,seed,target,goal,start,walk};
 }
 function create(n,seed){
  const p=generate(n,seed);
  return {n,seed,board:p.start,history:[],moves:0,elapsed:0,finished:false};
 }
 function validAttempt(a,n){
  try{
   if(!a||a.n!==n||!sizeOK(n)||!seedOK(a.seed)||typeof a.board!=='string'||
    !Array.isArray(a.history)||a.history.length>100000||!int(a.moves,0,Number.MAX_SAFE_INTEGER)||
    a.moves<a.history.length||(a.moves-a.history.length)%2!==0||!Number.isFinite(a.elapsed)||a.elapsed<0||
    typeof a.finished!=='boolean')return false;
   const p=generate(n,a.seed);let board=p.start;
   for(const index of a.history){
    if(won(board,n,p.target))return false; // no moves after completion
    board=slide(board,p.width,index);if(board===null)return false;
   }
   return board===a.board&&a.finished===won(board,n,p.target);
  }catch{return false;}
 }
 function step(a,index,p){
  if(a.finished||a.history.length>=100000||a.moves>=Number.MAX_SAFE_INTEGER)return null;
  const board=slide(a.board,p.width,index);if(board===null)return null;
  return {...a,board,history:[...a.history,index],moves:a.moves+1,finished:won(board,a.n,p.target)};
 }
 function undo(a,p){
  if(a.finished||!a.history.length||a.moves>=Number.MAX_SAFE_INTEGER)return null;
  const history=a.history.slice(0,-1);
  const priorGap=history.at(-1)??p.start.indexOf(GAP);
  const board=slide(a.board,p.width,priorGap);
  if(board===null)return null;
  return {...a,board,history,moves:a.moves+1,finished:won(board,a.n,p.target)};
 }
 // Independent slots preserve progress when switching sizes. Discard only
 // malformed slots, not other saved attempts, and report them to the UI.
 function restore(raw){
  const data={version:VERSION,active:null,attempts:{}},invalid=[];
  if(raw==null)return {data,invalid};
  if(!raw||raw.version!==VERSION||!raw.attempts||typeof raw.attempts!=='object'||Array.isArray(raw.attempts))return {data,invalid:['all']};
  for(const n of SIZES){
   if(Object.hasOwn(raw.attempts,n)){
    if(validAttempt(raw.attempts[n],n))data.attempts[n]=JSON.parse(JSON.stringify(raw.attempts[n]));
    else invalid.push(n);
   }
  }
  if(sizeOK(raw.active)&&data.attempts[raw.active])data.active=raw.active;
  else if(raw.active!==null&&raw.active!==undefined&&!invalid.length)invalid.push('active');
  return {data,invalid};
 }
 root.CubeSliderCore=Object.freeze({VERSION,SIZES:Object.freeze(SIZES),SETTINGS,GAP,adjacent,slide,targetAt,mismatch,won,goalFor,generate,create,validAttempt,step,undo,restore});
})(globalThis);
