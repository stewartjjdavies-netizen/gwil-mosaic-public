// Exact Pyraminx solver. Core coordinates: even edge permutation (360),
// even edge flip sum (32), four independent axial twists (81).
// Tips are tracked separately. Their required net corrections do not
// depend on which optimal core route is chosen.
import {axes,faceColours,stickers,solved,permutation,turn} from './model.mjs';

export const coreMoves=[...axes].flatMap(a=>[a,a+"'"]);
const edgePositions=[];
for(let a=0;a<4;a++)for(let b=a+1;b<4;b++){
  edgePositions.push(stickers.filter(s=>s.kind==='edge'&&s.bands[a]===1&&s.bands[b]===1).map(s=>s.id));
}
const centrePositions=[],tipPositions=[];
for(const [axis,a] of [...axes].entries()){
  for(const [kind,list] of [['centre',centrePositions],['tip',tipPositions]]){
    const ids=stickers.filter(s=>s.kind===kind&&s.bands[axis]===(kind==='tip'?2:1)).map(s=>s.id);
    const p=permutation(kind==='tip'?a.toLowerCase():a);
    list.push([ids[0],p[ids[0]],p[p[ids[0]]]]);
  }
}
const colourSet=faceColours.split('').sort().join('');
const text=(s,ids)=>ids.map(i=>s[i]).join('');
const sorted=s=>[...s].sort().join('');
const rotated=(s,k)=>s.slice((s.length-k)%s.length)+s.slice(0,(s.length-k)%s.length);
const orientation=(actual,reference)=>[0,1,2].find(k=>rotated(reference,k)===actual);
const edgeNames=edgePositions.map(ids=>sorted(text(solved,ids)));
const evenPerms=[];
function even(p){
  let inversion=0;
  for(let i=0;i<p.length;i++)for(let j=i+1;j<p.length;j++)inversion^=+(p[i]>p[j]);
  return inversion===0;
}
function listPermutations(prefix,rest){
  if(!rest.length){if(even(prefix))evenPerms.push(prefix);return;}
  rest.forEach((v,i)=>listPermutations([...prefix,v],rest.filter((_,j)=>j!==i)));
}
listPermutations([],[0,1,2,3,4,5]);
const permRanks=new Map(evenPerms.map((p,i)=>[p.join(''),i]));
const flipsFrom=i=>Array.from({length:5},(_,j)=>(i>>j)&1).concat([0]).map((v,j,a)=>j<5?v:a.slice(0,5).reduce((s,x)=>s^x,0));
const flipRank=f=>f.slice(0,5).reduce((n,v,i)=>n|(v<<i),0);
const twistsFrom=i=>Array.from({length:4},(_,j)=>Math.floor(i/3**j)%3);
const twistRank=t=>t.reduce((n,v,i)=>n+v*3**i,0);
const pack=(p,f,t)=>(p*32+f)*81+t;
export const STATE_COUNT=360*32*81;

// The axial pieces uniquely determine the four face colours in the
// user's present hold, even when the brand's colour scheme differs.
// Infer that frame first; do not rotate or otherwise alter the input.
export function inspect(state){
  if(typeof state!=='string'||state.length!==36||[...state].some(c=>!faceColours.includes(c)))
    return {ok:false,reason:'Fill all 36 stickers with the four colours.'};
  for(const c of faceColours)if([...state].filter(x=>x===c).length!==9)
    return {ok:false,reason:'Each colour must appear exactly nine times.'};
  const scheme=centrePositions.map(ids=>{
    const colours=sorted(text(state,ids));
    if(new Set(colours).size!==3)return '';
    return [...colourSet].find(c=>!colours.includes(c));
  });
  if(scheme.includes('')||new Set(scheme).size!==4)
    return {ok:false,reason:'The four vertex centres must each have their own missing face colour.'};
  const missingTip=tipPositions.some((ids,i)=>sorted(text(state,ids))!==sorted([...scheme].filter(c=>c!==scheme[i]).join('')));
  if(missingTip)return {ok:false,reason:'A tip has the wrong three colours for its vertex.'};
  const canonical=[...state].map(c=>faceColours[scheme.indexOf(c)]).join('');
  const twist=centrePositions.map(ids=>orientation(text(canonical,ids),text(solved,ids)));
  const tips=tipPositions.map(ids=>orientation(text(canonical,ids),text(solved,ids)));
  if(twist.includes(undefined)||tips.includes(undefined))
    return {ok:false,reason:'A tip or axial centre has its colours in a mirrored order.'};
  const p=[],f=[];
  for(const ids of edgePositions){
    const actual=text(canonical,ids),id=edgeNames.indexOf(sorted(actual));
    if(id<0||p.includes(id))return {ok:false,reason:'An edge is missing, duplicated or has an impossible colour pair.'};
    p.push(id);f.push(+(actual!==text(solved,edgePositions[id])));
  }
  if(!even(p))return {ok:false,reason:'A Pyraminx cannot have an odd edge permutation.'};
  if(f.reduce((a,b)=>a^b,0))return {ok:false,reason:'An odd number of edges is flipped.'};
  return {ok:true,canonical,goal:scheme.map(c=>c.repeat(9)).join(''),scheme,p,f,twist,tips,
    index:pack(permRanks.get(p.join('')),flipRank(f),twistRank(twist))};
}
function transitions(){
  const perm=new Uint16Array(360*8),flip=new Uint8Array(32*8),twist=new Uint8Array(81*8);
  coreMoves.forEach((move,m)=>{
    const p=permutation(move);
    const destination=edgePositions.map(ids=>edgePositions.findIndex(pos=>pos.includes(p[ids[0]])));
    const flips=edgePositions.map((ids,i)=>+(edgePositions[destination[i]][0]!==p[ids[0]]));
    for(let i=0;i<360;i++){
      const n=Array(6);
      destination.forEach((to,from)=>{n[to]=evenPerms[i][from]});
      perm[i*8+m]=permRanks.get(n.join(''));
    }
    for(let i=0;i<32;i++){
      const f=flipsFrom(i),n=Array(6);
      destination.forEach((to,from)=>{n[to]=f[from]^flips[from]});
      flip[i*8+m]=flipRank(n);
    }
    const axis=axes.indexOf(move[0]),change=move.length===1?1:2;
    for(let i=0;i<81;i++){
      const t=twistsFrom(i);t[axis]=(t[axis]+change)%3;
      twist[i*8+m]=twistRank(t);
    }
  });
  return {perm,flip,twist};
}
const table=transitions();
export function nextIndex(index,m){
  const t=index%81,edges=(index-t)/81,f=edges%32,p=(edges-f)/32;
  return pack(table.perm[p*8+m],table.flip[f*8+m],table.twist[t*8+m]);
}
let cached;
export function distances(onProgress=()=>{}){
  if(cached)return cached;
  const d=new Uint8Array(STATE_COUNT);d.fill(255);d[0]=0;
  const q=new Uint32Array(STATE_COUNT);let head=0,tail=1,reported=-1;
  const histogram=[1];
  while(head<tail){
    const i=q[head++],depth=d[i];
    if(depth!==reported){reported=depth;onProgress({depth,visited:tail,total:STATE_COUNT});}
    for(let m=0;m<8;m++){
      const next=nextIndex(i,m);
      if(d[next]!==255)continue;
      const n=depth+1;d[next]=n;q[tail++]=next;histogram[n]=(histogram[n]||0)+1;
    }
  }
  if(tail!==STATE_COUNT)throw Error('Distance table incomplete: '+tail);
  cached={d,histogram};onProgress({depth:reported,visited:tail,total:STATE_COUNT});
  return cached;
}
export function exactSolve(state,onProgress){
  const input=inspect(state);
  if(!input.ok)return input;
  const {d}=distances(onProgress),coreLength=d[input.index];
  let index=input.index,canonical=input.canonical,actual=state;
  const core=[];
  while(index!==0){
    const m=coreMoves.findIndex((_,i)=>d[nextIndex(index,i)]===d[index]-1);
    if(m<0)throw Error('No descending core move');
    const move=coreMoves[m];core.push(move);
    index=nextIndex(index,m);canonical=turn(canonical,move);actual=turn(actual,move);
  }
  const tipMoves=[];
  for(const [i,ids] of tipPositions.entries()){
    const twist=orientation(text(canonical,ids),text(solved,ids));
    if(twist===undefined)throw Error('Tip orientation lost');
    if(twist){
      const move=axes[i].toLowerCase()+(twist===1?"'":'');
      tipMoves.push(move);canonical=turn(canonical,move);actual=turn(actual,move);
    }
  }
  if(canonical!==solved||actual!==input.goal)throw Error('Exact answer failed sticker replay');
  return {ok:true,coreLength,tipLength:tipMoves.length,moves:[...core,...tipMoves],goal:input.goal};
}
