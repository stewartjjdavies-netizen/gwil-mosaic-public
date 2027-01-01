// Documentation-only proof; no production game code.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {axes,faceColours,stickers,solved,permutation,apply} from '../pyraminx/model.mjs';
import {inspect,exactSolve,distances} from '../pyraminx/solver.mjs';
const C=[...faceColours],range=n=>Array.from({length:n},(_,i)=>i),parity=a=>a.reduce((n,x,i)=>n+a.slice(i+1).filter(y=>y<x).length,0)%2;
const perms=a=>a.length?a.flatMap(x=>perms(a.filter(y=>x!==y)).map(p=>[x,...p])):[[]];
const key=(face,corners)=>face+':'+corners.map(w=>w.join('')).sort().join('/');
const ids=new Map(stickers.map(s=>[key(s.face,s.corners),s.id]));
const reference=stickers.filter(s=>s.face===0),nonedges=reference.filter(s=>s.kind!=='edge');
const frameList=perms(range(4)).filter(p=>parity(p)===0).map(p=>{
 const map=reference.map(s=>ids.get(key(p[s.face],s.corners.map(w=>{const q=[0,0,0,0];w.forEach((n,i)=>q[p[i]]=n);return q;}))));
 const missing=nonedges.map(s=>({id:s.id,colour:C[p[s.bands.findIndex(n=>n>0)]]}));
 return {p,map,missing};
});
assert.equal(frameList.length,12);assert.equal(new Set(frameList.map(f=>f.map.join(','))).size,12);
const chooseFrame=pattern=>frameList.find(f=>f.missing.every(({id,colour})=>pattern[id]!==colour));
const groups=[];
for(let a=0;a<4;a++)for(let b=a+1;b<4;b++)groups.push(stickers.filter(s=>s.kind==='edge'&&s.bands[a]===1&&s.bands[b]===1).map(s=>s.id));
const edgeColours=groups.map(g=>g.map(i=>solved[i]));
const rotGroups=[];
for(let a=0;a<4;a++)for(const kind of ['tip','centre']){
 const axis=axes[a],ids=stickers.filter(s=>s.kind===kind&&s.bands[a]===(kind==='tip'?2:1)).map(s=>s.id);
 const p=permutation(kind==='tip'?axis.toLowerCase():axis);
 rotGroups.push([ids[0],p[ids[0]],p[p[ids[0]]]]);
}
function witness(pattern,frame=chooseFrame(pattern)){
 if(!frame)return null;
 const target=new Map(frame.map.map((id,i)=>[id,pattern[i]])),state=[...solved];
 for(const group of rotGroups){
  const at=group.findIndex(id=>target.has(id)),home=group.map(id=>solved[id]);
  const shift=at<0?0:((home.indexOf(target.get(group[at]))-at+3)%3);
  group.forEach((id,i)=>state[id]=home[(i+shift)%3]);
 }
 const specified=groups.map((g,i)=>({i,at:g.findIndex(id=>target.has(id))})).filter(x=>x.at>=0);
 const chosen=Array(6).fill(-1),used=new Set(),flips=Array(6).fill(0);
 function match(i){
  if(i===specified.length)return true;
  const {i:pos,at}=specified[i],wanted=target.get(groups[pos][at]);
  for(let j=0;j<6;j++)if(!used.has(j)&&edgeColours[j].includes(wanted)){
   used.add(j);chosen[pos]=j;flips[pos]=+(edgeColours[j][at]!==wanted);
   if(match(i+1))return true;used.delete(j);chosen[pos]=-1;
  }
  return false;
 }
 assert.ok(match(0));
 const rest=range(6).filter(i=>chosen[i]<0),unused=range(6).filter(i=>!used.has(i));
 rest.forEach((i,k)=>chosen[i]=unused[k]);
 if(parity(chosen)){const [i,j]=rest;[chosen[i],chosen[j]]=[chosen[j],chosen[i]];}
 if(flips.reduce((a,b)=>a^b,0))flips[rest.at(-1)]=1;
 groups.forEach((g,i)=>g.forEach((id,k)=>state[id]=edgeColours[chosen[i]][k^flips[i]]));
 const s=state.join('');
 assert.equal(frame.map.map(id=>s[id]).join(''),pattern);
 return {state:s,frame};
}
const patternAt=k=>range(9).map(i=>C[Math.floor(k/4**i)%4]).join('');
function nearest(pattern){
 const exact=chooseFrame(pattern);if(exact)return {pattern,frame:exact,changed:[]};
 // An exact one-sticker search is enough if the exhaustive proof below
 // finds a witness for every excluded pattern. Don't silently guess.
 for(let i=0;i<9;i++)for(const c of C)if(c!==pattern[i]){
  const changed=pattern.slice(0,i)+c+pattern.slice(i+1),f=chooseFrame(changed);
  if(f)return {pattern:changed,frame:f,changed:[i]};
 }
 throw Error('No one-sticker repair for '+pattern);
}
const d=distances().d,full=process.argv.includes('--full'),fixed=frameList[0];let count=0,fixedCount=0,impossible=0,checked=0,repairs=0;
for(let k=0;k<4**9;k++){
 const p=patternAt(k);
 if(fixed.missing.every(({id,colour})=>p[id]!==colour))fixedCount++;
 const w=witness(p);
 if(!w){impossible++;assert.equal(nearest(p).changed.length,1);repairs++;continue;}
 const input=inspect(w.state);assert.ok(input.ok,p+': '+input.reason);assert.notEqual(d[input.index],255);count++;
 // Optional exhaustive actual optimal solution/replay; default checks
 // every constructed sticker state's coordinate legality and reachability
 // in the full table, then samples an exact solver replay.
 if(full||k%97===0){
  const result=exactSolve(w.state);assert.ok(result.ok);assert.equal(apply(w.state,result.moves),result.goal);checked++;
 }
}
assert.equal(count,252928);assert.equal(fixedCount,46656);assert.equal(impossible,9216);assert.equal(repairs,impossible);
const example=reference.map(s=>s.kind==='tip'?'B':s.kind==='centre'?'Y':'G').join('');
assert.equal(chooseFrame(example),undefined);
const repair=nearest(example),proof=witness(repair.pattern,repair.frame),answer=exactSolve(proof.state);
assert.ok(answer.ok);assert.equal(apply(proof.state,answer.moves),answer.goal);
console.log({all:4**9,fixedCount,freeHold:count,impossible,oneStickerRepairs:repairs,actualSolverReplays:checked,example,exampleRepair:repair.pattern});
const N=8,S=Math.sqrt(3)/2,add=(a,b)=>a.map((x,i)=>x+b[i]),unit=i=>range(3).map(j=>+(i===j));
const vertices=[[0,S],[1,S],[.5,0]]; // left, right, top, same winding as reference face
const pathPoint=(w,vs,div)=>[0,1].map(d=>w.reduce((n,x,j)=>n+x*vs[j][d]/div,0));
const tiles=[];
for(const degree of [N-1,N-2])for(let i=0;i<=degree;i++)for(let j=0;j<=degree-i;j++){
 const base=[i,j,degree-i-j],offsets=degree===N-1?[unit(0),unit(1),unit(2)]:[add(unit(0),unit(1)),add(unit(1),unit(2)),add(unit(2),unit(0))];
 const points=offsets.map(v=>pathPoint(add(base,v),vertices,N));
 const cross=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
 if(cross(...points)*cross(...vertices)<0)[points[1],points[2]]=[points[2],points[1]];
 const pixels=reference.map(s=>s.corners.map(w=>pathPoint([w[1],w[2],w[3]],points,3)));
 tiles.push({points,pixels});
}
assert.equal(tiles.length,N*N);
const centre=ps=>[0,1].map(d=>ps.reduce((n,p)=>n+p[d],0)/ps.length);
function scene(x,y,phase){
 const z=y/S;
 if((x-.5)**2+(z-.32)**2<.125**2)return 'Y';
 // Three simple geometric distant peaks.
 const ridge=Math.min(.50+Math.abs(x-.36)*1.55,.46+Math.abs(x-.64)*1.48,.62+Math.abs(x-.50)*1.8)+phase;
 if(z<ridge)return 'B';
 if(z<.69+.055*Math.sin(x*24+phase*7))return 'R';
 const river=.044+(z-.64)*.40,c=.5+.045*Math.sin((z-.64)*12+phase*5);
 if(Math.abs(x-c)<river)return z>.75&&Math.sin(z*67+x*31+phase*13)>.63?'Y':'B';
 return 'G';
}
let sample=null;
for(let phase=0;phase<.09;phase+=.007){
 const cells=tiles.map(t=>{
  const wanted=t.pixels.map(p=>scene(...centre(p),phase)).join(''),adjusted=nearest(wanted);
  return {...t,wanted,adjusted};
 });
 const changed=cells.reduce((n,c)=>n+c.adjusted.changed.length,0);
 if(!sample||changed>sample.changed)sample={cells,changed,phase};
}
for(const t of sample.cells){
 const w=witness(t.adjusted.pattern,t.adjusted.frame),r=exactSolve(w.state);
 assert.ok(r.ok);assert.equal(apply(w.state,r.moves),r.goal);
}
const colours={Y:'#ffe062',B:'#40b4fd',R:'#fe7364',G:'#77e37a'};
const W=1000,H=548,side=440,top=69;
const pathData=(ps,ox,oy,scale)=>'M'+ps.map(([x,y])=>[ox+x*scale,oy+y*scale].map(v=>v.toFixed(1)).join(',')).join('L')+'z';
const drawPath=(d,col,stroke='#fff',sw=.75)=>`<path d="${d}" fill="${col}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/>`;
const text=(x,y,s,size=15,weight=400)=>`<text x="${x}" y="${y}" font-family="Arial,sans-serif" font-size="${size}" font-weight="${weight}" fill="#17252e">${s}</text>`;
let svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="Original triangular landscape and closest physically legal Pyraminx mosaic"><rect width="${W}" height="${H}" rx="12" fill="#f6f8f9"/>`;
svg+=text(30,28,'Proposed triangular picture',20,700)+text(530,28,'Nearest physically legal tile mosaic',20,700);
svg+=text(30,49,`${N*N} triangular puzzle faces · ${N*N*9} stickers`,13)+text(530,49,`${sample.changed} sticker${sample.changed===1?'':'s'} changed · every face has a solver witness`,13);
for(const [ox,actual] of [[30,false],[530,true]]){
 const byColour=Object.fromEntries(C.map(c=>[c,'']));let outlines='';
 for(const t of sample.cells){
  t.pixels.forEach((p,i)=>{byColour[(actual?t.adjusted.pattern:t.wanted)[i]]+=pathData(p,ox,top,side);});
  outlines+=pathData(t.points,ox,top,side);
 }
 for(const c of C)svg+=drawPath(byColour[c],colours[c]);
 svg+=drawPath(outlines,'none','#425866',1.15);
 if(actual)for(const t of sample.cells)for(const i of t.adjusted.changed){
  const [x,y]=centre(t.pixels[i]);svg+=`<circle cx="${(ox+x*side).toFixed(3)}" cy="${(top+y*side).toFixed(3)}" r="4.8" fill="none" stroke="#222" stroke-width="2"/>`;
 }
}
let x=30;for(const [name,c] of [['Yellow','Y'],['Blue','B'],['Red','R'],['Green','G']]){
 svg+=`<rect x="${x}" y="475" width="15" height="15" rx="3" fill="${colours[c]}"/>`+text(x+21,487,name,13);x+=87;
}
svg+=text(530,487,'Dark rings mark changed stickers; dark seams mark individual puzzles.',13);
svg+=text(30,520,'Illustration only — no production drawing or saved-data changes.',14,700)+'</svg>\n';
const out=new URL('pyraminx-mosaic-sample.svg',import.meta.url);
if(process.argv.includes('--generate'))fs.writeFileSync(out,svg);
else assert.equal(fs.readFileSync(out,'utf8'),svg);
console.log('Sample:',{puzzles:N*N,stickers:N*N*9,changed:sample.changed,verifiedSolverReplays:N*N});
