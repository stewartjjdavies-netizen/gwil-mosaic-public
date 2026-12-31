// Teaches someone to solve the 2×2 in their hands, with the lessons they may already know from the 3×3.
// There are no screens in here. Give it CubeLearn from learn.js:  const {advise}=TwoAdvice(CubeLearn)
//
// advise(start,turns) → {stage,say,moves,at,of,ring,done,back,...}
//  start   24 stickers as held: faces U R F D L B, each read row by row. U is white, R red, F green, D yellow, L orange, B blue.
//  turns   every turn made since, including whole-cube ones: "R", "R'", "R2", "x" and so on.
//  stage   'layer', 'place' or 'twist': what they're working on. '' once it's solved.
//  say     which message fits. The words belong to the screen. See `says` below.
//  moves   the turns left in this group, a quarter turn each, in the player's hold as it is now. at and of: how far through the group.
//  ring    which of the 24 stickers to mark. Only given before the first turn of a group.
//  done    the stages already finished.
//  back    when say is 'lost': the turns that undo what went wrong. Starting again with the cube as it is now works too.
//
// begin(cube) and bare(state) join a 2×2 up with the lessons in quest.js. See them below.
//
// says  layer: hold (turn the cube so white goes underneath), line, spin (bring the gap to the front right), righty (go of goes: 2 of 5),
//              stuck, lift.   place: top (odd: half of all 2×2s need this), hold, swap, none.   twist: over (turn it over), twist, next, line.
//       colours: the two side colours of the white corner in hand, as W R G Y O B.   any: finish (one turn solves it), lost, solved.
(root=>{
root.TwoAdvice=CubeLearn=>{
 const faces='URFDLB',ink={U:'W',R:'R',F:'G',D:'Y',L:'O',B:'B'};
 // The lessons work on 54 stickers, as points in space. A 2×2 is the corners of that, with edges and centres made up to go with it.
 const points=[];for(let x=-2;x<=2;x++)for(let y=-2;y<=2;y++)for(let z=-2;z<=2;z++)if([x,y,z].filter(v=>Math.abs(v)===2).length===1)points.push([x,y,z]);
 const at=new Map(points.map((p,i)=>[p.join(),i])),spin={x:([x,y,z])=>[x,z,-y],y:([x,y,z])=>[-z,y,x],z:([x,y,z])=>[y,-x,z]};
 const layer={R:['x',1,1],L:['x',-1,3],U:['y',1,1],D:['y',-1,3],F:['z',1,1],B:['z',-1,3],x:['x',0,1],y:['y',0,1],z:['z',0,1]},axis={x:0,y:1,z:2},perm={};
 for(const [m,[a,side,n]] of Object.entries(layer)){
  const once=points.map((_,i)=>i);points.forEach((p,i)=>{if(!side||p[axis[a]]*side>0)once[at.get(spin[a](p).join())]=i});
  const then=(p,q)=>q.map(i=>p[i]),two=then(once,once),three=then(two,once);[perm[m],perm[m+'2'],perm[m+"'"]]=n===1?[once,two,three]:[three,two,once]
 }
 const turn=(s,m)=>perm[m].map(i=>s[i]),go=(s,list)=>list.reduce(turn,s);
 const home=points.map(p=>{const k=p.findIndex(v=>Math.abs(v)===2);return ['RO','WY','GB'][k][+(p[k]<0)]}),rules=CubeLearn.lessons({points,turn,solved:home});
 const net={U:[[0,1,0],[0,0,-1],[1,0,0]],R:[[1,0,0],[0,1,0],[0,0,-1]],F:[[0,0,1],[0,1,0],[1,0,0]],D:[[0,-1,0],[0,0,1],[1,0,0]],L:[[-1,0,0],[0,1,0],[0,0,1]],B:[[0,0,-1],[0,1,0],[-1,0,0]]};
 const place=[...faces].flatMap(f=>[0,1,2,3].map(k=>{const [n,up,right]=net[f];return at.get(n.map((v,i)=>2*v+(k<2?1:-1)*up[i]+(k%2?1:-1)*right[i]).join())})),index=new Map(place.map((p,i)=>[p,i]));
 // On 24 stickers, as text. Quicker to compare.
 const small=Object.fromEntries(Object.entries(perm).map(([m,p])=>[m,place.map(i=>index.get(p[i]))])),step=(c,m)=>small[m].map(i=>c[i]).join(''),walk=(c,list)=>list.reduce(step,c),solved=[...faces].map(f=>f.repeat(4)).join('');
 // The 24 ways to hold a cube, shortest first, and where each one sends a face.
 const holds=[{path:[],cube:solved}];for(const h of holds)for(const m of ['x',"x'",'y',"y'",'z',"z'"]){const cube=step(h.cube,m);if(!holds.some(v=>v.cube===cube))holds.push({path:[...h.path,m],cube})}
 for(const h of holds){h.to={};for(const f of faces)h.to[f]=faces[h.cube.indexOf(f)>>2];h.full=go(home,h.path)}
 // The same turn, named for a cube that has been turned over or round. Turning the whole cube about an axis counts as its R, U or F.
 const rename=(m,{to})=>{
  if(faces.includes(m[0]))return to[m[0]]+m.slice(1);
  const f=to[{x:'R',y:'U',z:'F'}[m[0]]],k='RUF'.indexOf(f);return k>=0?'xyz'[k]+m.slice(1):'xyz'['LDB'.indexOf(f)]+(m[1]==="'"?'':"'")
 };
 const undo=m=>m[1]==="'"?m[0]:m+"'",quarters=m=>m[1]==='2'?[m[0],m[0]]:[m];
 const isSolved=c=>holds.some(h=>h.cube===c),same=(a,b)=>holds.find(h=>walk(a,h.path)===b);
 // Dress a 2×2 as a 3×3 whose centres are the way this hold says. Its edges are always finished.
 const dress=(c,h)=>{const s=[...h.full];place.forEach((p,i)=>{s[p]=ink[c[i]]});return s};
 const under=holds.filter(h=>h.to.U==='D'),down=['',"x","x'",'xx','z',"z'"].map(v=>v==='xx'?['x','x']:v?[v]:[]);
 // White corners already where they belong, for this choice of centres. White has to be underneath.
 const placed=(c,h)=>rules.corner.placed(dress(c,h)).length,whole=c=>under.find(h=>placed(c,h)===4);
 const white=c=>{for(const path of down){const v=walk(c,path);if(whole(v))return path}};
 // How much of the white layer there is, held any way.
 const best=c=>Math.max(...down.map(path=>{const v=walk(c,path);return Math.max(...under.map(h=>placed(v,h)))}));
 const marks=list=>[...new Set((list||[]).map(p=>index.get(p)).filter(i=>i!==undefined))];
 // Follow one of the lessons to its end, keeping turns that belong together in one group.
 function lesson(id,stage,full,ends){
  const groups=[],begin=full,past=[];let s=full;
  for(let n=0;n<60;n++){
   const a=rules[id].advise(s,begin,4,past);if(!a.moves.length)return a.say==='done'&&(!ends||ends(s))?{groups,s}:null;
   const moves=a.moves.flatMap(quarters),corner=a.piece||a.say==='righty'||a.say==='lift';
   const ring=id==='corner'?corner?[...a.piece||[],...rules.corner.gapOf(s,a.corner),...['righty','lift'].includes(a.say)?front(s,a.say==='lift'):[]]:[]:a.ring;
   // A corner that takes three or five Rightys is one job, so count them off. On the way it's back in the gap, twisted.
   const goes=a.say==='righty'?a.goes:1;
   for(let k=1;k<=goes;k++){
    groups.push({stage,say:id==='corner'?{hold:'spin',holdStuck:'stuck'}[a.say]||a.say:a.say,moves,ring:k>1?marks(front(s,k%2===0)):marks(ring),...a.goes?{goes:a.goes}:{},...a.say==='righty'?{go:k}:{},...a.corner?{colours:[...a.corner]}:{}});
    for(const m of a.moves){s=turn(s,m);past.push(m)}
   }
  }
  return null
 }
 // The corner at the front right: on top, or underneath.
 const front=(s,low)=>points.flatMap((p,i)=>p[0]>0&&p[2]>0&&(low?p[1]<0:p[1]>0)&&p.every(v=>v)?[i]:[]);
 const count=groups=>groups.reduce((n,g)=>n+g.moves.length,0);
 // The yellow corners: which way to start with the top, then Corners home, then Twist. Both usable starts are tried, and the shorter one kept.
 function last(c){
  let found=null;const h=whole(c);if(!h)return null;
  for(const top of [[],['U'],["U'"],['U','U']]){
   const s=dress(walk(c,top),h),a=lesson('place','place',s);if(!a)continue;
   const b=lesson('twist','twist',a.s,rules.own?s=>rules.own.done('twist',s):undefined);if(!b)continue;
   const groups=[...top.length?[{stage:'place',say:'top',moves:top,ring:[0,1,2,3],odd:top.length===1}]:[],...a.groups,...b.groups];
   if(!found||count(groups)<count(found))found=groups
  }
  return found
 }
 // A real 2×2: eight different corners, each with its colours the right way round, and twists that cancel out.
 const spots=[1,-1].flatMap(y=>[[1,1],[1,-1],[-1,-1],[-1,1]].map(([x,z])=>{
  // The top or bottom sticker first, then the other two clockwise as you look at the corner.
  const side=[[2*x,y,z],[x,y,2*z]],flip=x*y*z>0;return [[x,2*y,z],...flip?side:side.reverse()].map(p=>index.get(at.get(p.join())))
 }));
 const kinds=spots.map(l=>l.map(i=>solved[i]).join(''));
 function real(c){
  if(typeof c!=='string'||!/^[URFDLB]{24}$/.test(c))return false;
  let twist=0;const seen=new Set();
  for(const l of spots){const t=l.map(i=>c[i]).join(''),k=[0,1,2].find(k=>kinds.includes(t.slice(k)+t.slice(0,k)));if(k===undefined)return false;twist+=k;seen.add(t.slice(k)+t.slice(0,k))}
  return seen.size===8&&twist%3===0
 }
 const memo=new Map();
 // Everything from here to solved, in groups. null for a cube that can't be real.
 function plan(c){
  if(memo.has(c))return memo.get(c);
  let out=null;
  if(!real(c));
  else if(isSolved(c))out=[];
  else{
   const one=[...'URFDLB'].flatMap(f=>[f,f+"'",f+'2']).find(m=>isSolved(step(c,m)));
   if(one)out=[{stage:'twist',say:'finish',moves:quarters(one),ring:[]}];
   else{
    const path=white(c),hold=(stage,moves)=>moves.length?[{stage,say:'hold',moves,ring:[]}]:[];
    if(path){const rest=last(walk(c,path));out=rest&&[...hold('place',path),...rest]}
    else{
     // Which corners to build on. Whichever makes the white layer in the fewest turns.
     let pick=null;
     for(const path of down){const v=walk(c,path);for(const h of under){if(!placed(v,h)&&(pick||path.length))continue;const r=lesson('corner','layer',dress(v,h));if(!r)continue;const groups=[...hold('layer',path),...r.groups];if(!pick||count(groups)<count(pick))pick=groups}}
     if(pick){const rest=plan(walk(c,pick.flatMap(g=>g.moves)));out=rest&&[...pick,...rest]}
    }
   }
  }
  if(memo.size>400)memo.clear();memo.set(c,out);return out
 }
 const fresh=c=>({cube:c,groups:plan(c),at:0,off:[]});
 // One quarter turn made by the player.
 function follow(t,m){
  const next=step(t.cube,m);
  if(t.off.length){
   // Back to where it went wrong, by whatever route, and in any hold.
   for(let k=0;k<t.off.length;k++){const h=same(t.off[k].cube,next);if(h)return carry({...t,off:t.off.slice(0,k)},next,h)}
   // Turning the whole cube over is nothing to take back.
   return 'xyz'.includes(m[0])?carry(t,next,same(t.cube,next)):{...t,cube:next,off:[...t.off,{cube:t.cube,m}]}
  }
  const [g]=t.groups;if(!g)return fresh(next);
  // On a 2×2 the left side one way is the same as the right side the other way and a different hold. Either will do.
  const h=same(step(t.cube,g.moves[t.at]),next);
  if(h){const on=carry(t,next,h);return t.at+1<g.moves.length?{...on,at:t.at+1}:{...on,groups:on.groups.slice(1),at:0}}
  const turned='xyz'.includes(m[0]),broken=t.at>0||g.stage!=='layer'&&!white(t.cube);
  if(turned&&broken)return carry(t,next,same(t.cube,next));
  if(turned||!broken&&(g.stage==='layer'?best(next)>=best(t.cube):white(next)))return fresh(next);
  return {...t,cube:next,off:[{cube:t.cube,m}]}
 }
 // The rest of the plan, renamed for a new hold.
 function carry(t,cube,h){
  if(!h.path.length)return {...t,cube};
  const move=h.path.reduce((p,m)=>small[m].map(i=>p[i]),Array.from({length:24},(_,i)=>i)),groups=t.groups.map(g=>({...g,moves:g.moves.map(m=>rename(m,h)),ring:g.ring.map(i=>move.indexOf(i))}));
  // Turns still to be taken back have to be named for the new hold as well.
  return {...t,cube,groups,off:t.off.map(v=>({cube:walk(v.cube,h.path),m:rename(v.m,h)}))}
 }
 let cache=null;
 function advise(start,turns=[]){
  const list=turns.flatMap(quarters),key=start+' ';
  // The usual case is one more turn, or one fewer. Keep every step so neither has to start again.
  if(cache?.key!==key)cache={key,list:[],steps:[fresh(start)]};
  let k=0;while(k<cache.list.length&&k<list.length&&cache.list[k]===list[k])k++;
  cache.list.length=k;cache.steps.length=k+1;
  for(;k<list.length;k++){
   const t=cache.steps[k];if(!t.groups){cache.list.push(list[k]);cache.steps.push(fresh(step(t.cube,list[k])));continue}
   cache.list.push(list[k]);cache.steps.push(follow(t,list[k]))
  }
  return tell(cache.steps.at(-1))
 }
 const order=['layer','place','twist'];
 function tell(t){
  if(!t.groups)return {stage:'',say:'impossible',moves:[],at:0,of:0,ring:[],done:[],back:[]};
  if(isSolved(t.cube))return {stage:'',say:'solved',moves:[],at:0,of:0,ring:[],done:order,back:[]};
  const [g]=t.groups,done=order.slice(0,order.indexOf(g.stage));
  if(t.off.length)return {stage:g.stage,say:'lost',moves:[],at:0,of:0,ring:[],done,back:t.off.map(v=>undo(v.m)).reverse()};
  const {moves,ring,...more}=g;
  return {...more,moves:moves.slice(t.at),at:t.at,of:moves.length,ring:t.at?[]:ring,done,back:[]}
 }
 // For the game's own lessons, which work on 54 stickers: this 2×2 dressed as a 3×3 with every edge and centre finished, held with yellow on top.
 // Only its corners are real. `top` is what the top needs before Corners home, once the white layer is whole. The made-up edges are left that far
 // out, so the lessons see a top to line up. null for a cube that can't be real, or is solved.
 function begin(c){
  if(!real(c)||isSolved(c))return null;
  const path=white(c);
  if(path){
   const v=walk(c,path),h=whole(v),groups=last(v);if(!groups)return null;
   const top=groups[0]?.say==='top'?groups[0].moves:[];
   return {path,top,state:top.map(undo).reverse().reduce(turn,dress(walk(v,top),h))}
  }
  let pick=null;
  for(const path of down){const v=walk(c,path);for(const h of under){if(!placed(v,h))continue;const state=dress(v,h),r=lesson('corner','layer',state);if(!r)continue;const n=path.length+count(r.groups);if(!pick||n<pick.n)pick={n,path,top:[],state}}}
  return pick&&{path:pick.path,top:[],state:pick.state}
 }
 // And back again: the 24 stickers that are really there.
 const back=Object.fromEntries(Object.entries(ink).map(([f,c])=>[c,f])),bare=s=>place.map(p=>back[s[p]]).join('');
 return {advise,real,turn:step,solved,begin,bare,points}
}
})(typeof window==='undefined'?globalThis:window);
