// Learn: how an example is made and marked, what to do next, and what a player's practice adds up to.
// There are no screens in here, so tests can run it on its own. quest.js draws the lesson.
(root=>{
const Righty=['R','U',"R'","U'"],undo=m=>m.endsWith("'")?m[0]:m.endsWith('2')?m:m+"'";
const gaps=[1,2,3]; // Days between checks, so they fall on days 1, 3 and 6.
const plain=v=>!!v&&typeof v==='object'&&!Array.isArray(v);
const whole=(v,max)=>Number.isSafeInteger(v)&&v>=0&&v<=max;

// Saved progress. `best` only ever goes up. `log` holds single attempts under their own IDs,
// so tabs and backups can be combined in any order and any number of times.
// kind: g guided, o on your own, r a check on a later day. on: screen or cube. ok: done without help.
function clean(raw){
 const out={best:{},log:{}};
 if(!plain(raw))return out;
 for(const [skill,b] of Object.entries(plain(raw.best)?raw.best:{})){
  if(!/^[a-z]{2,20}$/.test(skill)||!plain(b))continue;
  const v={step:whole(b.step,50)?b.step:0,kept:whole(b.kept,3)?b.kept:0};
  if(whole(b.memory,9999999))v.memory=b.memory;
  out.best[skill]=v
 }
 const rows=Object.entries(plain(raw.log)?raw.log:{}).filter(([id,v])=>/^[a-z0-9]{6,24}$/.test(id)&&plain(v)&&/^[a-z]{2,20}$/.test(v.skill)&&
  ['g','o','r'].includes(v.kind)&&['screen','cube'].includes(v.on)&&typeof v.ok==='boolean'&&whole(v.day,9999999)&&whole(v.at,8640000000000000));
 for(const [id,{skill,kind,on,ok,day,at}] of rows.sort((a,b)=>b[1].at-a[1].at||(a[0]<b[0]?1:-1)).slice(0,400))out.log[id]={skill,kind,on,ok,day,at};
 return out
}
function merge(a,b){
 a=clean(a);b=clean(b);
 for(const [skill,v] of Object.entries(b.best)){
  const old=a.best[skill];
  if(!old){a.best[skill]=v;continue}
  old.step=Math.max(old.step,v.step);old.kept=Math.max(old.kept,v.kept);
  const days=[old.memory,v.memory].filter(d=>d!==undefined);
  if(days.length)old.memory=Math.min(...days)
 }
 return clean({best:a.best,log:{...a.log,...b.log}})
}
// The highest point reached is kept apart from what is due now. Forgetting something brings practice forward and removes nothing.
function standing(all,skill,today){
 const {best,log}=clean(all),mine=Object.values(log).filter(v=>v.skill===skill),b=best[skill]||{step:0,kept:0};
 const screen=mine.filter(v=>v.on==='screen'),cube=mine.filter(v=>v.on==='cube').sort((x,y)=>x.at-y.at);
 let stage=0,gap=gaps[0],last=b.memory===undefined?undefined:Math.min(b.memory,today),kept=b.kept;
 if(last!==undefined){
  const days=new Map();
  // Days still to come are left out: they were saved while the clock was wrong.
  // One check a day at most, however many tabs are open. If any of them went wrong, it went wrong.
  for(const v of screen)if(v.kind==='r'&&v.day>last&&v.day<=today)days.set(v.day,(days.get(v.day)??true)&&v.ok);
  for(const day of [...days.keys()].sort((x,y)=>x-y)){
   if(stage>=gaps.length||day<last+gap)continue;
   // After a miss the next check is always the following day.
   if(days.get(day)){stage++;gap=gaps[stage]}else{stage=Math.max(0,stage-1);gap=1}
   last=day;kept=Math.max(kept,stage)
  }
 }
 const next=last===undefined||stage>=gaps.length?null:last+gap;
 return {step:b.step,own:screen.filter(v=>v.kind==='o'&&v.ok).length,memory:b.memory!==undefined,kept,next,due:next!==null&&today>=next,
  cube:cube.some(v=>v.ok)?'done':cube.length?'tried':'',level:kept?'Remembered':b.memory!==undefined?'From memory':b.step?'Followed':'New'}
}

// The white corner lesson. The cube is held with yellow on top and the white cross finished underneath.
function lessons({points,turn,solved}){
 const at=new Map(points.map((p,i)=>[p.join(),i])),i=(...p)=>at.get(p.join());
 const go=(s,moves)=>moves.reduce(turn,s),home=turn(solved,'x2'),W=home[i(0,-2,0)];
 const centre=p=>i(...p.map(v=>Math.abs(v)===2?v:0));
 const corner=(x,y,z)=>[[x,2*y,z],[2*x,y,z],[x,y,2*z]].map(p=>i(...p)); // First its top or bottom sticker, then the x side, then the z side.
 const sides=[[1,1],[1,-1],[-1,-1],[-1,1]]; // Front right, then round the way the cube turns to bring each one there.
 const below=sides.map(([x,z])=>corner(x,-1,z)),above=sides.map(([x,z])=>corner(x,1,z));
 const crossAt=[[0,1],[1,0],[0,-1],[-1,0]].flatMap(([x,z])=>[i(x,-2,z),i(2*x,-1,2*z)]).concat(i(0,-2,0));
 const right=(s,k)=>s[k]===s[centre(points[k])];
 const cross=s=>s[i(0,-2,0)]===W&&crossAt.every(k=>right(s,k));
 const name=(s,at)=>at.map(k=>s[k]).filter(c=>c!==W).sort().join('');
 const white=(s,at)=>at.some(k=>s[k]===W);
 const placed=s=>below.filter(b=>b.every(k=>right(s,k))).map(b=>name(s,b));
 // Marked on the result alone, so any way of doing it counts: one more corner home, and nothing lost that was there at the start.
 const passed=(start,s)=>{const was=placed(start),now=placed(s);return cross(s)&&now.length>was.length&&was.every(c=>now.includes(c))};
 const spin=(k,moves)=>{const y=['',"y","y2","y'"][k];return y?[y,...moves,undo(y)]:moves};

 // The next sensible thing to do from a position where the cross is whole.
 function advise(s){
  if(!cross(s))return {say:'broken',moves:[]};
  const rest=[...above.map((a,k)=>({a,k,top:true})),...below.map((a,k)=>({a,k,top:false}))]
   .filter(({a,top})=>white(s,a)&&(top||!a.every(k=>right(s,k))));
  if(!rest.length)return {say:'done',moves:[]};
  const slot=c=>below.findIndex(b=>name(s,b.map(k=>centre(points[k])))===c);
  const choices=rest.map(r=>{
   const c=name(s,r.a),gap=slot(c),away=(r.k-gap+4)%4;
   return {...r,c,gap,away,cost:r.top?(away?1:0)+(gap?1:0):5+(r.k?1:0)}
  }).sort((x,y)=>x.cost-y.cost||x.k-y.k);
  const {a,k,top,c,gap,away}=choices[0];
  if(!top)return k?{say:'holdStuck',corner:c,gap,moves:[['',"y","y2","y'"][k]]}:{say:'lift',corner:c,gap,moves:Righty};
  if(away)return {say:'line',corner:c,gap,moves:[['','U','U2',"U'"][away]]};
  if(gap)return {say:'hold',corner:c,gap,moves:[['',"y","y2","y'"][gap]]};
  const goes=s[a[1]]===W?1:s[a[0]]===W?3:5;
  return {say:'righty',corner:c,gap,goes,moves:Righty}
 }

 const mixers=['U',"U'",'U2',"U R U' R' U' F' U F","U' L' U L U F U' F'","R U R' U R U2 R'","F R U R' U' F'"].map(m=>m.split(' '));
 const pull=n=>Array(n).fill(["U","R","U'","R'"]).flat(); // Righty backwards, n times.
 // slot: which gap, counted from the front right. goes: how many Rightys it needs once lined up. top: extra turns of the top.
 // spare: other corners taken out first. wrong: push the corner into this other gap.
 function make({slot=0,goes=1,top=0,spare=[],wrong},random=Math.random){
  let s=home;const pick=n=>Math.floor(random()*n);
  for(let n=14;n--;)s=go(s,spin(pick(4),mixers[pick(mixers.length)]));
  for(const k of spare)s=go(s,spin(k,pull(1+2*pick(3))));
  const target=name(s,below[slot]);
  s=go(s,spin(slot,pull(goes)));
  if(wrong!==undefined){
   const from=above.findIndex(a=>white(s,a)&&name(s,a)===target);
   s=go(s,Array((from-wrong+4)%4).fill('U'));s=go(s,spin(wrong,Righty))
  }
  s=go(s,Array(top).fill('U'));
  return {start:s,target}
 }
 // Two kinds for working alone. The plain one starts with the corner on top. The mixed one could be anything, so the player has to choose.
 function fresh(mixed,random=Math.random){
  const pick=n=>Math.floor(random()*n);
  for(;;){
   const slot=pick(4),goes=1+2*pick(3),top=pick(4);
   const e=!mixed?make({slot,goes,top:1+pick(3)},random):
    [()=>make({slot,goes:2+2*pick(2)},random),()=>make({slot,goes:1,wrong:(slot+1+pick(3))%4,top},random),()=>make({slot,goes,top,spare:[(slot+1+pick(3))%4]},random)][pick(3)]();
   if(cross(e.start)&&!placed(e.start).includes(e.target))return e
  }
 }
 // Which stickers matter: the cross, the centres, corners already home and the corner being worked on. The rest can be greyed out.
 function keep(s,target){
  const on=new Set([...crossAt]);
  points.forEach((p,k)=>{if(centre(p)===k)on.add(k)});
  for(const b of below)if(b.every(k=>right(s,k))||white(s,b)&&name(s,b)===target)b.forEach(k=>on.add(k));
  for(const a of above)if(white(s,a)&&name(s,a)===target)a.forEach(k=>on.add(k));
  return on
 }
 const gapOf=(s,c)=>below.find(b=>name(s,b.map(k=>centre(points[k])))===c)||[];
 return {corner:{
  steps:[
   {how:'follow',example:{goes:1}},
   {how:'follow',example:{goes:3}},
   {how:'coach',example:{goes:1,top:1}},
   {how:'coach',example:{goes:1,slot:3,top:0}},
   {how:'coach',example:{goes:2}},
   {how:'own'}
  ],make,fresh,passed,cross,placed,advise,keep,gapOf}}
}
root.CubeLearn={clean,merge,standing,lessons,Righty}
})(typeof window==='undefined'?globalThis:window);
