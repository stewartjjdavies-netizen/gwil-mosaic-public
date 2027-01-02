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

// This describes one trace. Only recommendMethod may nominate a lesson.
export function lastLayerFinish(cube,turns){
 const {CubeCheck:C,CubeCoach:coach,LastLayerCases:book}=globalThis;
 if(!C||!coach||!book||!Array.isArray(turns)||turns.length>1000||!C.check(cube).ok)return null;
 const seen=coach.look(cube,turns);
 // A complete cube alone is not evidence of the beginner method. Require
 // its characteristic repeated corner twists in the observed last layer.
 if(!seen?.twisted)return null;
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
 if(state!==C.solved)return null;
 const orient=orientation.get(mask(at,top));
 const place=permutation.get(C.replay(at,orient?.moves||[]));
 if(!place)return null;
 const moves=[...(orient?.moves||[]),...place.moves],cases=[orient?.id,place.id].filter(Boolean);
 return cases.length&&C.solves(at,moves)?{start,cases,moves}:null;
}
