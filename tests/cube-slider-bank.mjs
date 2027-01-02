// Independent proof: exact reverse BFS on 3x3, bounded A* on 4x4/5x5.
// Run node tests/cube-slider-bank.mjs. No production solver required.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const ctx=vm.createContext({});
vm.runInContext(fs.readFileSync(new URL('../games/cube-slider-core.js',import.meta.url),'utf8'),ctx);
const E=ctx.CubeSliderCore;
const corner=(s,n)=>Array.from({length:n},(_,j)=>s.slice(j*(n+1),j*(n+1)+n)).join('');
const adj=(s,w)=>{let i=s.indexOf('.'),out=[];for(let d of [-w,w,-1,1]){let j=i+d;if(j>=0&&j<s.length&&(Math.abs(d)===w||(i/w|0)===(j/w|0)))out.push(j)}return out};
const slide=(s,i)=>{let g=s.indexOf('.'),a=[...s];[a[g],a[i]]=[a[i],a[g]];return a.join('')};
const queue=[],dist=new Map();
for(let gap=0;gap<5;gap++)for(let a=0;a<5;a++)for(let b=a+1;b<5;b++){
 if(a===gap||b===gap)continue;
 const spare=Array(5).fill('B');spare[gap]='.';spare[a]=spare[b]='O';
 const [x,y,z,v,t]=spare,s='WR'+x+'GY'+y+z+v+t;
 if(!dist.has(s)){queue.push(s);dist.set(s,0)}
}
assert.equal(queue.length,30);
for(let i=0;i<queue.length;i++){let s=queue[i];for(let j of adj(s,3)){let x=slide(s,j);if(!dist.has(x)){dist.set(x,dist.get(s)+1);queue.push(x)}}}
assert.equal(dist.size,90720);
function bounded(p,bound){
 const {n,width:w,target,start}=p,len=w*w;
 const goals=Object.fromEntries([... 'WRGY'].map(c=>[c,[]]));
 for(let i=0;i<target.length;i++)goals[target[i]].push((i/n|0)*w+i%n);
 const memo=Object.fromEntries([... 'WRGY'].map(c=>[c,new Map()]));
 const d=(a,b)=>Math.abs(a%w-b%w)+Math.abs((a/w|0)-(b/w|0));
 // Every move affects exactly one non-gap tile. Required colours need a
 // distinct destination of their colour; each spare must exit the target.
 // The sum is an admissible lower bound, regardless of free spare ordering.
 function heuristic(s){
  let lower=0,positions={W:[],R:[],G:[],Y:[]};
  for(let i=0;i<len;i++){
   const c=s[i];if(c==='O'||c==='B')lower+=Math.min(n-i%w,n-(i/w|0));else if(c!=='.')positions[c].push(i);
  }
  for(const c of 'WRGY'){
   const a=positions[c],key=a.join(',');let cost=memo[c].get(key);
   if(cost===undefined){
    const k=a.length,dp=Array(1<<k).fill(Infinity);dp[0]=0;
    for(let mask=0;mask<dp.length-1;mask++){
     const j=mask.toString(2).replaceAll('0','').length;
     for(let i=0;i<k;i++)if(!(mask>>i&1)){const to=mask|1<<i;dp[to]=Math.min(dp[to],dp[mask]+d(a[j],goals[c][i]))}
    }
    cost=dp.at(-1);memo[c].set(key,cost);
   }lower+=cost
  }return lower
 }
 const h=heuristic(start);if(h>bound)return {found:false,expanded:0};
 const buckets=Array.from({length:bound+1},()=>[]),best=new Map([[start,0]]);buckets[h].push([start,0]);let expanded=0;
 for(let f=h;f<=bound;f++)while(buckets[f].length){
  const [s,g]=buckets[f].pop();if(best.get(s)!==g)continue;
  if(corner(s,n)===target)return {found:true,expanded};
  expanded++;assert.ok(expanded<1200000,'proof budget exceeded');
  for(const j of adj(s,w)){const x=slide(s,j),newG=g+1;if(newG>bound||(best.get(x)??Infinity)<=newG)continue;const newF=newG+heuristic(x);if(newF<=bound){best.set(x,newG);buckets[Math.max(f,newF)].push([x,newG])}}
 }
 return {found:false,expanded};
}
// The first 80 of each size are proved one at a time. The rest are those with colours swapped, or the board flipped over its diagonal. Neither changes
// which slides are legal or how many it takes, so each has to come down to one of the 80, with the same target of moves.
const flip=(s,w)=>Array.from(s,(_,i)=>s[i%w*w+(i/w|0)]).join(''),plain=s=>{const seen=[];return Array.from(s,c=>{if('.|'.includes(c))return c;if(!seen.includes(c))seen.push(c);return 'abcdef'[seen.indexOf(c)]}).join('')};
const shape=(p,n)=>[p.target+'|'+p.start,flip(p.target,n)+'|'+flip(p.start,n+1)].map(plain).sort()[0];
const expected={2:[3,12],3:[5,23],4:[7,34]},all=new Set();let expanded=0,proved=0;
for(const n of E.SIZES){
 let last=0,bandCounts=new Map();
 const size=E.bankSize(n),shapes=new Map();assert.ok(size>3000);
 for(let i=0;i<80;i++){
  const p=E.bankPuzzle(n,i),key=n+p.target+p.start;
  assert.ok(!all.has(key));all.add(key);
  assert.ok(p.minimum>=last);last=p.minimum;
  bandCounts.set(last,(bandCounts.get(last)||0)+1);
  shapes.set(shape(p,n),p.minimum);assert.notEqual(corner(p.start,n),p.target);
  const sort=s=>[...s].sort().join('');
  assert.equal(sort(p.start),sort(p.target+'O'.repeat(n)+'B'.repeat(n)+'.'));
  assert.equal(sort(p.target),sort(Array.from({length:n*n},(_,i)=>'WRGY'[i%4]).join('')));
  let s=p.start;
  p.solution.forEach((j,k)=>{assert.ok(adj(s,n+1).includes(j));assert.notEqual(corner(s,n),p.target);s=slide(s,j);if(k===p.minimum-1)assert.equal(corner(s,n),p.target)});
  if(n===2){let mapping=Object.fromEntries([...p.target].map((c,i)=>[c,'WRGY'[i]])),canonical=[...p.start].map(c=>mapping[c]??c).join('');assert.equal(dist.get(canonical),p.minimum)}
  else{let r=bounded(p,p.minimum-1);assert.equal(r.found,false,'shorter solution for '+key);expanded+=r.expanded}
  let a=E.createBank(n,i);assert.ok(E.validAttempt(a,n));for(const j of p.solution){a=E.step(a,j,p);assert.ok(a)}assert.ok(a.finished);assert.ok(E.validAttempt(a,n));assert.equal(a.moves,p.minimum);
  const next=E.nextAttempt(n,a,'new'),retry=E.nextAttempt(n,a,'restart');assert.equal(retry.bankIndex,i);assert.equal(retry.board,p.start);assert.notEqual(next.bankIndex,i);assert.ok(E.validAttempt(next,n));
  const invalid={...a,bankIndex:size,seed:size+1};assert.ok(!E.validAttempt(invalid,n));
  assert.ok(!E.validAttempt({...a,bankVersion:2},n));
  assert.ok(!E.validAttempt({...a,seed:9999},n));
  proved++;
 }
 for(let i=80;i<size;i++){
  const p=E.bankPuzzle(n,i),key=n+p.target+p.start;assert.ok(!all.has(key));all.add(key);assert.equal(p.minimum,shapes.get(shape(p,n)),'not one of the proven ones '+key);
  let s=p.start;p.solution.forEach((j,k)=>{assert.ok(adj(s,n+1).includes(j));assert.notEqual(corner(s,n),p.target);s=slide(s,j)});assert.equal(p.solution.length,p.minimum);assert.equal(corner(s,n),p.target);
 }
 assert.deepEqual([...bandCounts.values()],Array(10).fill(8));
 assert.deepEqual([Math.min(...bandCounts.keys()),last],expected[n]);console.log(n+1+'x'+(n+1),'80 proven puzzles, targets',expected[n].join('–')+', and',size-80,'more that come down to them');
}
console.log('Certified',proved,'positions, independent A* expanded',expanded,'states.');
// Existing v1 saves retain every board and history. No accidental collision.
for(const n of E.SIZES){
 const a=E.create(n,1),p=E.puzzleFor(a),j=adj(a.board,n+1)[0],mid=E.step(a,j,p);
 const raw={version:1,active:n,attempts:{[n]:mid}},r=E.restore(raw);
 assert.deepEqual(JSON.parse(JSON.stringify(r.data.attempts[n])),JSON.parse(JSON.stringify(mid)));
 assert.equal(E.nextAttempt(n,mid,'restart').board,p.start);
 assert.ok(E.validAttempt(E.nextAttempt(n,mid,'new'),n));assert.ok(E.nextAttempt(n,mid,'new').bankIndex>=0);
 assert.equal(E.puzzleFor(mid).minimum,undefined);
}
console.log('Legacy saves, stable bank identity, restart, carry-on and hardest-tier rollover passed.');
