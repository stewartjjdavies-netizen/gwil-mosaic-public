import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {solved,moves,apply,stickers,permutation,inverse,axes} from '../pyraminx/model.mjs';
import {inspect,exactSolve} from '../pyraminx/solver.mjs';
const root=new URL('../',import.meta.url),read=p=>fs.readFileSync(new URL(p,root),'utf8'),file=new URL('games/blind-spot-pyraminx-bank.js',root);
const ctx=vm.createContext({});for(const p of ['games/unfolded-pyraminx-model.js','games/blind-spot-pyraminx-math.js'])vm.runInContext(read(p),ctx);
const M=ctx.BlindSpotPyraminxMath,S=ctx.UnfoldedPyraminxModel,mins=[2,6,10,14,18],maxs=[4,8,12,16,21];
const edges=[],centre=[],tips=[];
for(let a=0;a<4;a++){
 for(let b=a+1;b<4;b++)edges.push(stickers.filter(s=>s.kind==='edge'&&s.bands[a]===1&&s.bands[b]===1).map(s=>s.id));
 for(const [kind,list,move] of [['centre',centre,axes[a]],['tip',tips,axes[a].toLowerCase()]]){
  const ids=stickers.filter(s=>s.kind===kind&&s.bands[a]===(kind==='tip'?2:1)).map(s=>s.id),p=permutation(move);list.push([ids[0],p[ids[0]],p[p[ids[0]]]]);
 }
}
const groups={edges,centres:centre,tips};
assert.deepEqual(JSON.parse(JSON.stringify(M.groups)),groups);
// Independent physical identity map (uses ESM barycentric group extraction).
const key=(s,ids,i,kind)=>kind+':'+ids.map(j=>s[j]).sort().join('')+':'+s[i];
const idsOf=s=>Object.fromEntries(Object.entries(groups).flatMap(([kind,g])=>g.flatMap(ids=>ids.map(i=>[key(s,ids,i,kind),i]))));
const solveIds=idsOf(solved);
function goalMask(s,mask){const start=idsOf(s),rev=Object.fromEntries(Object.entries(start).map(([k,v])=>[v,k]));return [...mask].map(i=>solveIds[rev[i]]).sort((a,b)=>a-b);}
const combinations=(a,n)=>n===0?[[]]:a.flatMap((x,i)=>combinations(a.slice(i+1),n-1).map(r=>[x,...r]));
const edgeIds=edges.flat(),five=combinations(edgeIds,5);
let seed=0x424c4450;const random=n=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n;};
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=random(i+1);[a[i],a[j]]=[a[j],a[i]]}return a;}
if(process.argv.includes('--generate')){
 const seen=new Set(),levels=mins.map((min,l)=>{
  const rows=[];while(rows.length<30){
   const route=[];while(route.length<l+2){const m=moves[random(moves.length)];if(route.at(-1)?.[0]!==m[0])route.push(m);}
   const cube=apply(solved,route);if(seen.has(cube)||exactSolve(cube).moves.length!==l+2)continue;
   // Find maximally hidden certified mask: 5 edge stickers, plus 2 in
   // each of 8 fixed tip/centre pieces. Use an arbitrary subset for level.
   const ax=[...centre,...tips].flatMap(ids=>shuffle(ids).slice(0,2));
   const e=shuffle(five).find(ids=>{
    const mask=[...ax,...ids];
    return M.analyze(M.partial(cube,mask)).count===1n&&M.analyze(M.partial(solved,goalMask(cube,mask))).count===1n;
   });
   if(!e)continue;
   const n=min+rows.length%(maxs[l]-min+1),mask=shuffle([...ax,...e]).slice(0,n).sort((a,b)=>a-b);
   seen.add(cube);rows.push({cube,mask,route:route.join(' ')});
  }return rows;
 });
 fs.writeFileSync(file,"// Pyraminx Blind Spot: certified exact starts and unambiguous physical sticker masks.\n(function(root){'use strict';root.BlindSpotPyraminxBank="+JSON.stringify({version:1,levels},null,1)+";})(globalThis);\n");
}
// Independent exhaustive edge-permutation/flip enumeration; combine with
// explicit compatible cyclic orientations for the eight fixed pieces.
const even=p=>p.reduce((n,x,i)=>n+p.slice(i+1).filter(y=>y<x).length,0)%2===0;
const perms=[];function gen(a,rest){if(!rest.length){if(even(a))perms.push(a);return;}rest.forEach((v,i)=>gen([...a,v],rest.filter((_,j)=>i!==j)))}gen([],[0,1,2,3,4,5]);
const pieces=edges.map(g=>g.map(i=>solved[i]).join('')),edgeRows=[];
for(const p of perms)for(let f=0;f<64;f++){
 if(f.toString(2).split('1').length%2===0)continue;
 const row=p.map((j,i)=>f&(1<<i)?pieces[j][1]+pieces[j][0]:pieces[j]).join('');
 edgeRows.push(row);
}
assert.equal(edgeRows.length,11520);
function brute(p){
 const row=edgeIds.map(i=>p[i]).join('');let ec=0;
 for(const v of edgeRows){let ok=true;for(let i=0;i<12;i++)if(row[i]!=='?'&&row[i]!==v[i]){ok=false;break}if(ok)ec++;}
 let n=BigInt(ec);
 for(const ids of [...centre,...tips]){
  const r=ids.map(i=>solved[i]).join('');let count=0;
  for(let k=0;k<3;k++)if(ids.every((id,i)=>p[id]==='?'||p[id]===r[(i+k)%3]))count++;
  n*=BigInt(count);
 }
 return n;
}
assert.equal(M.analyze('?'.repeat(36)).count,75582720n);assert.equal(brute('?'.repeat(36)),75582720n);
assert.equal(M.analyze(solved).count,1n);
vm.runInContext(fs.readFileSync(file,'utf8'),ctx);
let n=0,checks=0;const seen=new Set();
for(const [l,rows] of ctx.BlindSpotPyraminxBank.levels.entries()){
 assert.equal(rows.length,30);
 for(const r of rows){
  const seq=r.route.split(' '),answer=exactSolve(r.cube);
  assert.ok(inspect(r.cube).ok);assert.equal(answer.goal,solved);assert.equal(seq.length,l+2);assert.equal(answer.moves.length,l+2);
  assert.equal(apply(solved,seq),r.cube);assert.equal(S.replay(solved,seq),r.cube);assert.ok(!seen.has(r.cube));seen.add(r.cube);
  assert.ok(r.mask.length>=mins[l]&&r.mask.length<=maxs[l]);
  const mask=M.makeMask(r.cube,r.mask),start=M.partial(r.cube,r.mask),goal=M.partial(solved,goalMask(r.cube,r.mask));
  assert.equal(brute(start),1n);assert.equal(brute(goal),1n);assert.deepEqual([...mask(solved)],goalMask(r.cube,r.mask));
  let cube=r.cube,physical=[...r.mask];
  // Verify each move permutes the very same physical sticker mask, including
  // the other tip/layer directions, and remains exactly one completion.
  for(const m of [...shuffle(moves),...answer.moves]){
   cube=apply(cube,[m]);physical=physical.map(i=>permutation(m)[i]).sort((a,b)=>a-b);
   const got=[...mask(cube)],p=M.partial(cube,got);
   assert.deepEqual(got,physical);assert.equal(M.analyze(p).count,1n);assert.equal(M.visibleSolved(p),cube===solved);checks++;
  }
  // Separate exact answer replay returns the unambiguous goal.
  let state=r.cube;for(const m of answer.moves)state=apply(state,[m]);assert.equal(state,solved);
  n++;
 }
}
for(let k=0;k<80;k++){
 const pos=apply(solved,Array.from({length:12},()=>moves[random(moves.length)])),mask=shuffle(Array.from({length:36},(_,i)=>i)).slice(0,random(37)),part=M.partial(pos,mask);
 assert.equal(M.analyze(part).count,brute(part));
}
console.log(n,'unique exact Pyraminx starts, 300 independent brute-force endpoint counts,',checks,'tracked-mask checks, 80 ambiguous/random cross-checks.');
