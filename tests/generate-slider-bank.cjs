// Reproducible offline bank v1 generator. Usage: node tests/generate-slider-bank.cjs /tmp/slider-bank.json
// The independent certificate checker is tests/cube-slider-bank.mjs.
const fs=require('fs');
const output=process.argv[2];if(!output)throw Error('Specify the output JSON path');
const E=(()=>{require('../games/cube-slider-core.js');return global.CubeSliderCore})();
let seed=0xa1c9d84f;
function rnd(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n}
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){let j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
function solver(n,target,budget=150000){
 const w=n+1,len=w*w,adj=Array.from({length:len},(_,i)=>E.adjacent(w,i)),dist=Array.from({length:len},(_,i)=>Array.from({length:len},(_,j)=>Math.abs(i%w-j%w)+Math.abs((i/w|0)-(j/w|0))));
 const goal=Object.fromEntries([... 'WRGY'].map(c=>[c,[]]));
 [...target].forEach((c,i)=>goal[c].push((i/n|0)*w+i%n));
 const cache=Object.fromEntries([... 'WRGY'].map(c=>[c,new Map()]));
 const spare=Array.from({length:len},(_,i)=>Math.min(n-i%w,n-(i/w|0)));
 function h(s){
  let total=0;const pos={W:[],R:[],G:[],Y:[]};
  for(let i=0;i<len;i++){const c=s[i];if(c==='O'||c==='B')total+=spare[i];else if(c!=='.')pos[c].push(i)}
  for(const c of 'WRGY'){
   const a=pos[c],k=a.reduce((m,i)=>m|(1<<i),0),cached=cache[c].get(k);if(cached!==undefined){total+=cached;continue}
   let best=Infinity;
   function match(j,mask,sum){if(sum>=best)return;if(j===a.length){best=sum;return}for(let i=0;i<a.length;i++)if(!(mask>>i&1))match(j+1,mask|1<<i,sum+dist[a[j]][goal[c][i]])}
   match(0,0,0);cache[c].set(k,best);total+=best;
  }return total
 }
 function optimal(start,upper){
  let nodes=0,path=[],result;
  for(let bound=h(start);bound<=upper;bound++){
   const seen=new Map();
   function visit(s,gap,prev,remaining){
    if(++nodes>budget)throw Error('budget');
    const lower=h(s);if(lower>remaining)return false;if(E.won(s,n,target)){result=path.slice();return true}
    if(!remaining)return false;
    if((seen.get(s)??-1)>=remaining)return false;seen.set(s,remaining);
    const kids=adj[gap].filter(i=>i!==prev).map(i=>[i,E.slide(s,w,i)]).sort((a,b)=>h(a[1])-h(b[1]));
    for(const [i,ss] of kids){path.push(i);if(visit(ss,i,gap,remaining-1))return true;path.pop()}
    return false
   }
   try{if(visit(start,start.indexOf('.'),-1,bound))return {path:result,nodes,lower:h(start)}}catch(e){if(e.message==='budget')return null;throw e}
  }return null
 }
 return {h,optimal};
}
const tiers={2:[3,4,5,6,7,8,9,10,11,12],3:[5,7,9,11,13,15,17,19,21,23],4:[7,10,13,16,19,22,25,28,31,34]},bank={2:[],3:[],4:[]},each=8,seen=new Set();
for(const n of [2,3,4]){
 const w=n+1;
 for(const depth of tiers[n]){
  let got=0,tries=0;while(got<each&&tries++<4000){
   const target=shuffle(Array.from({length:n*n},(_,i)=>'WRGY'[i%4])).join(''),goal=E.goalFor(n,target),solver0=solver(n,target),h=solver0.h;
   let state=goal,prev=-1,walk=[],states=new Set([goal]);
   let len=depth+2+rnd(5);
   for(let j=0;j<len;j++){
    let gap=state.indexOf('.'),choices=E.adjacent(w,gap).filter(i=>i!==prev).map(i=>({i,s:E.slide(state,w,i)})),fresh=choices.filter(x=>!states.has(x.s));if(fresh.length)choices=fresh;
    if(rnd(100)<(n===4?82:n===3?65:35)){const top=Math.max(...choices.map(x=>h(x.s)));choices=choices.filter(x=>h(x.s)===top)}
    let pick=choices[rnd(choices.length)];state=pick.s;walk.push(gap);prev=gap;states.add(state);
   }
   let lower=h(state);if(lower>depth||lower<depth-7||E.won(state,n,target)||seen.has(n+target+state))continue;
   const proven=solver0.optimal(state,depth);if(!proven||proven.path.length!==depth)continue;
   bank[n].push([target,state,proven.path]);seen.add(n+target+state);got++;
  }
  console.log(n,depth,got,'tries',tries);fs.writeFileSync(output,JSON.stringify(bank));
  if(got<each)throw Error('could not populate '+n+':'+depth);
 }
}
