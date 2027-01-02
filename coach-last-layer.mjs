// Data only. Use the same first two-layer boundary and starting colour as
// CubeCoach. Match only the OLL and PLL sequences the player can learn.
// Each row gives U R F D L B in the player's original frame.
const frames={U:'URFDLB',D:'DRBULF',R:'RDFLUB',L:'LUFRDB',F:'FRDBLU',B:'BRUFLD'};
const cache=new Map();
const inverse=m=>m.endsWith('2')?m:m.length===1?m+"'":m[0];
const mask=(s,top)=>[...s].flatMap((v,i)=>v===top?[i]:[]).join(',');
function tables(top,C,book){
 if(cache.has(top))return cache.get(top);
 const row=frames[top],map=ms=>ms.map(m=>row['URFDLB'.indexOf(m[0])]+m.slice(1));
 const up=[[],[top],[top+"'"],[top+'2']];
 // The non-top stickers untouched by a turn of the top are the first two layers.
 const spun=C.replay(C.solved,[top]);
 const lower=[...spun].flatMap((v,i)=>v!==top&&v===C.solved[i]?[i]:[]);
 const orientation=new Map(),permutation=new Map();
 for(const lead of up){
  for(const e of book.oll){
   const setup=[...map(e.setup),...lead.map(inverse)];
   const key=mask(C.replay(C.solved,setup),top);
   if(!orientation.has(key))orientation.set(key,{id:e.id,moves:[...lead,...map(e.moves)]});
  }
  for(const e of book.pll)for(const finish of up){
   const setup=[...finish.map(inverse),...map(e.setup),...lead.map(inverse)];
   const key=C.replay(C.solved,setup);
   const moves=[...lead,...map(e.moves),...finish];
   if(!permutation.has(key)||permutation.get(key).moves.length>moves.length)
    permutation.set(key,{id:e.id,moves});
  }
 }
 for(const finish of up)permutation.set(C.replay(C.solved,finish.map(inverse)),{moves:finish});
 const result={lower,orientation,permutation};
 cache.set(top,result);
 return result;
}

// Learn's yellow cross, Gold (orient corners), then Last (place corners
// then edges). Work in the player's hold, allowing a new front for each
// sequence. After every sequence the stickers decide what can come next.
function twoLook(C,top,state,turns){
 const learn=globalThis.CubeLearn;
 if(!learn)return false;
 const {Righty,Backwards,Sune,LeftSune,Finish}=learn;
 const stages=[
  [Righty,Backwards].map(m=>['F',...m,"F'"]),
  [Sune,LeftSune],
  [Finish],
  [[...Sune,'U',...LeftSune],[...LeftSune,"U'",...Sune]]
 ];
 const row=frames[top],sides=[row[1],row[2],row[4],row[5]];
 const ways=stages.map(group=>group.flatMap(seq=>sides.map((_,n)=>seq.map(m=>
  (m[0]==='U'?top:sides[(n+'RFLB'.indexOf(m[0]))%4])+m.slice(1)))));
 const face='URFDLB'.indexOf(top)*9;
 const corners=[...C.solved].flatMap((_,i)=>[0,2,6,8].includes(i%9)?[i]:[]);
 const stage=s=>{
  if(![1,3,5,7].every(i=>s[face+i]===top))return 0;
  if(![0,2,6,8].every(i=>s[face+i]===top))return 1;
  for(const move of [[],[top],[top+"'"],[top+'2']]){
   const aligned=C.replay(s,move);
   if(corners.every(i=>aligned[i]===C.solved[i]))return aligned===C.solved?4:3;
  }
  return 2;
 };
 // A half turn may be one move or two taps in either direction.
 const taps=turns.flatMap(m=>m[1]==='2'?[m[0],m[0]]:[m]);
 function matches(seq,k){
  for(let j=0;j<seq.length;j++){
   if(seq[j]===seq[j+1]){
    if(taps[k+j]!==taps[k+j+1]||taps[k+j]?.[0]!==seq[j][0])return false;
    j++;
   }else if(taps[k+j]!==seq[j])return false;
  }
  return true;
 }
 const counts=[0,0,0,0];
 for(let k=0;k<taps.length;){
  if(taps[k][0]===top){state=C.replay(state,[taps[k++]]);continue}
  const n=stage(state),seq=ways[n]?.find(s=>matches(s,k));
  if(!seq||++counts[n]>(n===0?3:2))return false;
  state=C.replay(state,seq);
  k+=seq.length;
 }
 // A lone OLL and PLL can also look like individual Learn sequences.
 // Require evidence of multiple steps to orient or to place the layer.
 return state===C.solved&&(counts[0]+counts[1]>1||counts[2]+counts[3]>1);
}

// This describes one trace. Only recommendMethod may nominate a lesson.
export function lastLayerFinish(cube,turns){
 const {CubeCheck:C,CubeCoach:coach,LastLayerCases:book}=globalThis;
 if(!C||!coach||!book||!Array.isArray(turns)||turns.length>1000||!C.check(cube).ok)return null;
 const seen=coach.look(cube,turns);
 // Repeated corner twists belong to the earlier Gold and Last lessons.
 if(!seen||seen.twisted)return null;
 const top=frames[seen.colour][3],{lower,orientation,permutation}=tables(top,C,book);
 let state=cube,start=0;
 while(start<turns.length&&!lower.every(i=>state[i]===C.solved[i])){
  state=C.replay(state,[turns[start++]]);
 }
 if(!start||start>=turns.length)return null;
 const at=state;
 for(let i=start;i<turns.length;i++){
  if(state===C.solved)return null;
  state=C.replay(state,[turns[i]]);
 }
 if(state!==C.solved||!twoLook(C,top,at,turns.slice(start)))return null;
 const orient=orientation.get(mask(at,top));
 const place=permutation.get(C.replay(at,orient?.moves||[]));
 if(!place)return null;
 const moves=[...(orient?.moves||[]),...place.moves],cases=[orient?.id,place.id].filter(Boolean);
 return cases.length&&C.solves(at,moves)?{start,cases,moves}:null;
}
