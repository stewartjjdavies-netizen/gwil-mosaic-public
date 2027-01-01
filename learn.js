// Learn: how an example is made and marked, what to do next, and what a player's practice adds up to.
// There are no screens in here, so tests can run it on its own. quest.js draws the lesson.
(root=>{
const Righty=['R','U',"R'","U'"],Lefty=["L'","U'",'L','U'],Sune=['R','U',"R'",'U','R','U','U',"R'"],Niklas=['U','R',"U'","L'",'U',"R'","U'",'L'],Backwards=['U','R',"U'","R'"],LeftSune=["L'","U'",'L',"U'","L'","U'","U'",'L'],Finish=["R'",'F',"R'",'B','B','R',"F'","R'",'B','B','R','R'],undo=m=>m.endsWith("'")?m[0]:m.endsWith('2')?m:m+"'";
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
 // Where Rate me said to start: a lesson, or '' for someone who can solve the whole cube.
 if(plain(raw.rate)&&/^[a-z]{0,20}$/.test(raw.rate.place)&&whole(raw.rate.at,8640000000000000))out.rate={place:raw.rate.place,at:raw.rate.at};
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
 // The latest answer stands. If two tabs saved at the same moment, any fixed choice will do.
 const rate=[a.rate,b.rate].filter(Boolean).sort((x,y)=>y.at-x.at||(x.place<y.place?-1:1))[0];
 return clean({best:a.best,log:{...a.log,...b.log},rate})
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

// Rate me. Each stage is something you can see on a cube, and the lesson to start from if you can't do it yet.
// Any way of doing it counts. Two cubes at the top stage someone reaches settle it, and so does their word that they can do it for real.
const stages=[['cross','daisy'],['corner','righty'],['middle','lefty'],['yellow','yellow'],['edges','sune'],['place','niklas'],['twist','twist']];
// The 2×2 and the Pyraminx have fewer stages, and only need to know how many of theirs were reached.
const rating=(at=2,count=stages.length)=>({at,cubes:0,got:Array(count).fill(0),missed:Array(count).fill(0),real:Array(count).fill(false),place:undefined});
const sure=(r,i)=>r.got[i]>1||r.real[i],lost=(r,i)=>r.missed[i]>1;
// how: 'did', 'another' (wants a different one), 'real' (can do it on their own cube) or 'no' (doesn't know how).
function rate(old,how){
 const r={...old,cubes:old.cubes+1,got:[...old.got],missed:[...old.missed],real:[...old.real]},i=r.at,top=r.got.length-1;
 if(how==='did')r.got[i]++;else if(how==='real')r.real[i]=true;else r.missed[i]=how==='no'?2:r.missed[i]+1;
 const end=n=>{r.place=n>top?'':stages[n][1];r.reached=n;return r};
 if(how==='did'||how==='real'){
  if(i<top&&!lost(r,i+1)){r.at=i+1;return sure(r,i+1)?end(i+2):r}
  return sure(r,i)?end(i+1):r
 }
 if(!lost(r,i))return r;
 if(!i)return end(0);
 if(sure(r,i-1))return end(i);
 r.at=i-1;return lost(r,i-1)?end(i-1):r
}

// The lessons, in the order a new player meets them. The cube is always held with yellow on top.
// Each has steps to be led through, examples, a way of marking the result and advice on what to do next.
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
  if(!top)return k?{say:'holdStuck',corner:c,gap,piece:a,moves:[['',"y","y2","y'"][k]]}:{say:'lift',corner:c,gap,moves:Righty};
  if(away)return {say:'line',corner:c,gap,piece:a,moves:[['','U','U2',"U'"][away]]};
  if(gap)return {say:'hold',corner:c,gap,piece:a,moves:[['',"y","y2","y'"][gap]]};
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

 // Daisy: four white edges round the yellow centre. Then the white cross: line each petal up with its side and turn it down.
 const ways=[[0,1],[1,0],[0,-1],[-1,0]],Y=['','y','y2',"y'"],U=['','U','U2',"U'"]; // Front, then round the way the cube turns to bring each side there.
 const petalAt=ways.map(([x,z])=>[i(x,2,z),i(2*x,1,2*z)]),footAt=ways.map(([x,z])=>[i(x,-2,z),i(2*x,-1,2*z)]);
 const [frontRight,frontLeft]=[1,-1].map(x=>({front:i(x,0,2),side:i(2*x,0,1)}));
 const petal=(s,k)=>s[petalAt[k][0]]===W,petals=s=>ways.filter((_,k)=>petal(s,k)).length;
 const foot=(s,k)=>footAt[k].every(n=>right(s,n)),feet=s=>ways.filter((_,k)=>foot(s,k)).length;
 const edges=[...petalAt,...footAt,...[1,-1].flatMap(x=>[1,-1].map(z=>[i(x,0,2*z),i(2*x,0,z)]))];
 // Every white edge can be brought up with the front, the right side and the top, once the cube is turned the right way round.
 // On a player's own cube the left side is used as well when the right is taken and it isn't, so there's less to move out of the way.
 const adviseDaisy=s=>daisyWay(s,false);
 function daisyWay(s,both){
  if(petals(s)===4)return {say:'done',moves:[]};
  const found=[];
  Y.forEach((y,j)=>{
   const t=y?turn(s,y):s,add=(say,at,move,over,cost)=>{if(t[at[0]]===W)found.push({say,at,move,over,j,cost:cost+(j?1:0)+(over!==null&&petal(t,over)?1:0)})};
   add('up',[frontRight.front,frontRight.side],'R',1,0);
   add('up',[frontRight.side,frontRight.front],"F'",0,0);
   add('up',[frontLeft.side,frontLeft.front],'F',0,0);
   // One that's already where the cross wants it can stay there, unless nothing else is left.
   add('under',footAt[0],'F2',0,both&&foot(t,0)?6:1);
   const left=both&&petal(t,1)&&!petal(t,3),full=both&&petal(t,1)&&petal(t,3)?1:0;
   if(both)add('up',[frontLeft.front,frontLeft.side],"L'",3,0);
   add('low',[footAt[0][1],footAt[0][0]],left?'F':"F'",0,2+full);
   add('high',[petalAt[0][1],petalAt[0][0]],left?"F'":'F',null,2+full)
  });
  const {say,at,move,over,j}=found.sort((a,b)=>a.cost-b.cost||[0,1,3,2].indexOf(a.j)-[0,1,3,2].indexOf(b.j))[0];
  if(j){const from=turn(points.map((_,n)=>n),Y[j]);return {say:'find',ring:at.map(n=>from[n]),moves:[Y[j]]}}
  if(over!==null&&petal(s,over)){
   const away=[1,3,2].find(n=>!petal(s,(over+n)%4));
   return {say:'room',over,ring:at,moves:[U[away]]}
  }
  return {say,ring:at,moves:[move]}
 }
 function adviseCross(s){
  if(cross(s))return {say:'done',moves:[]};
  // Half way down already.
  if(petals(s)+feet(s)===3&&!petal(s,0))for(const [e,move] of [[frontRight,'F'],[frontLeft,"F'"]])
   if(s[e.side]===W&&right(s,e.front))return {say:'again',ring:[e.side,e.front],moves:[move]};
  if(petals(s)+feet(s)<4)return adviseDaisy(s);
  if(foot(s,0)){const k=[1,3,2].find(k=>!foot(s,k)),[x,z]=ways[k];return {say:'next',ring:[i(2*x,0,2*z),footAt[k][1]],moves:[Y[k]]}}
  const mid=i(0,0,2),colour=s[mid],k=ways.findIndex((_,n)=>petal(s,n)&&s[petalAt[n][1]]===colour);
  return {say:k?'match':'drop',colour,ring:[...petalAt[k],mid],moves:[k?U[k]:'F2']}
 }

 // The white cross without the daisy. The bottom can be turned at any time, so the pieces only have to be in the right order round it.
 // Each one: bring its gap underneath, then turn it in. When all four are down, one turn of the bottom lines them up.
 const sideways=[...'FRBLD'].flatMap(f=>[f,f+'2',f+"'"]),goes=Object.fromEntries(sideways.map(m=>{const g=[];turn(points.map((_,n)=>n),m).forEach((from,to)=>g[from]=to);return [m,g]}));
 const downs=['','D','D2',"D'"],feetAt=(e,d)=>e.map(([a,b],n)=>(d?goes[d][a]:a)===footAt[n][0]&&(d?goes[d][b]:b)===footAt[n][1]),many=o=>o.filter(Boolean).length;
 // Each white edge as its two stickers, white first, in the order of the sides they belong to: front, right, back, left.
 const whiteEdges=s=>ways.map(([x,z])=>{const c=s[i(2*x,0,2*z)],e=edges.find(e=>e.some(k=>s[k]===W)&&e.some(k=>s[k]===c));return s[e[0]]===W?e:[e[1],e[0]]});
 // Every shortest way to have one more down in the right order, without losing the others.
 function straightWays(e){
  const sets=downs.map(d=>feetAt(e,d)),most=Math.max(...sets.map(many)),had=sets.filter(o=>many(o)===most),seen=new Set([e.join()]);let edge=[{e,path:[]}];
  for(;;){
   const out=[],found=[];
   for(const v of edge)for(const m of sideways){
    if(v.path.at(-1)?.[0]===m[0])continue;
    const q=v.e.map(([a,b])=>[goes[m][a],goes[m][b]]),k=q.join();
    for(const d of downs){const o=feetAt(q,d);if(many(o)>most){const was=had.find(w=>!most||w.every((b,j)=>!b||o[j]));if(was)found.push({path:[...v.path,m],n:o.findIndex((b,j)=>b&&!(most&&was[j])),d})}}
    if(!seen.has(k)){seen.add(k);out.push({e:q,path:[...v.path,m]})}
   }
   if(found.length)return found;edge=out
  }
 }
 // What to do next: line up a finished cross, turn the cube, or the turns that put one piece in, a quarter turn at a time.
 const planned=new Map();
 function straightPlan(s){
  const e=whiteEdges(s),key=e.join();if(planned.has(key))return planned.get(key);
  let out;const line=downs.find(d=>many(feetAt(e,d))===4);
  if(line!==undefined)out={say:line?'line':'done',ring:footAt.map(f=>f[1]),path:line?[line]:[]};
  else{
   // The piece goes in at the front. Turn the cube as little as possible, keep away from the back, and turn the bottom before anything else.
   const face=v=>'FRBL'.indexOf(v.path.at(-1)[0]),cost=v=>(face(v)?10+(face(v)===2?1:0):0)+(v.path.some(m=>m[0]==='B')&&!face(v)?5:0)+v.path.filter(m=>m[1]==='2').length+(v.path.length>1&&v.path[0][0]!=='D'?.5:0);
   const best=straightWays(e).map((v,k)=>({...v,c:cost(v)+k/1e4})).sort((a,b)=>a.c-b.c)[0],j=face(best),[x,z]=ways[best.n];
   out={say:j?'turnTo':'piece',n:best.n,ring:e[best.n],colour:s[i(2*x,0,2*z)],first:!Math.max(...downs.map(d=>many(feetAt(e,d)))),path:j?[Y[j]]:best.path.flatMap(m=>m[1]==='2'?[m[0],m[0]]:[m])}
  }
  if(planned.size>400)planned.clear();planned.set(key,out);return out
 }
 // Some pieces only go in if one that's down is moved aside for a turn, and that can't be told from the cube alone.
 // So follow the player's turns from the start, and see each piece through unless they do something else.
 function adviseStraight(s,start=s,goal,turns=[]){
  let now=start,plan=null,k=0;
  for(const m of turns.flatMap(m=>m[1]==='2'?[m[0],m[0]]:[m])){
   if(!plan){plan=straightPlan(now);k=0}
   now=turn(now,m);if(plan.path[k]===m&&++k<plan.path.length)continue;plan=null
  }
  if(!now.every((c,n)=>c===s[n]))plan=null;
  if(!plan){plan=straightPlan(s);k=0}
  const {say,path,colour,first,n}=plan;
  if(say==='done'||cross(s))return {say:'done',moves:[]};
  if(say!=='piece')return {say,ring:plan.ring,colour,moves:path};
  // Where the piece's gap is now: the front, before the turns of the bottom that are still to come.
  const piece=whiteEdges(s)[n],left=path.slice(k),gap=first?[]:footAt[0].map(p=>left.filter(m=>m[0]==='D').reduceRight((q,m)=>goes[undo(m)][q],p));
  return {say,ring:[...piece,...gap],colour,first,own:goes[left[0]][piece[0]]!==piece[0],from:k,path,moves:left}
 }
 const straightLeft=s=>4-Math.max(...downs.map(d=>many(feetAt(whiteEdges(s),d))));
 // left: how many pieces still to go in. turns: how many turns the next one takes.
 function straightMake({left=4,turns=0},random=Math.random){
  // Some cubes don't suit, so there may be many goes. The lesson's picture is made with the same number every time, so each go is mixed its own way.
  for(let n=0;;n++){
   let x=1+Math.floor((random()+n*.618034)%1*2147483645);const own=()=>(x=x*16807%2147483647)/2147483647;
   let s=mixed(own);while(straightLeft(s)>left)s=go(s,adviseStraight(s).moves);
   if(adviseStraight(s).say==='turnTo')s=go(s,adviseStraight(s).moves);
   if(straightLeft(s)!==left||petals(s)===4||cross(s))continue;
   const way=straightWays(whiteEdges(s))[0].path;if(turns&&way.length!==turns||!turns&&left===4&&petals(s))continue;
   return {start:s,target:'',goal:4}
  }
 }
 const mixed=random=>{let s=home;for(let n=30;n--;)s=turn(s,'RLUDFB'[Math.floor(random()*6)]+['',"'",'2'][Math.floor(random()*3)]);return s};
 const until=(s,advise,done)=>{while(!done(s))s=go(s,advise(s).moves);return s};
 const daisy=random=>until(mixed(random),adviseDaisy,s=>petals(s)===4);
 const whites=s=>new Set([...edges.filter(e=>e.some(k=>s[k]===W)).flat(),...points.flatMap((p,k)=>centre(p)===k?[k]:[])]);
 // `undoes` takes a finished daisy or cross apart again, so the example needs exactly those turns put right.
 const daisyMake=({undoes=[]},random=Math.random)=>({start:undoes?go(daisy(random),undoes):mixedDaisy(random),target:'',goal:4});
 const mixedDaisy=random=>{for(;;){const s=mixed(random);if(!petals(s))return s}};
 function crossMake({undoes,goal=4},random=Math.random){
  let s=daisy(random);
  if(undoes)s=go(until(s,adviseCross,cross),undoes);
  else if(goal===1)while(adviseCross(s).say!=='drop')s=turn(s,'U');
  else while(adviseCross(s).say!=='match')s=turn(s,'U');
  return {start:s,target:'',goal}
 }
 // The turns still to come for the piece being worked on, a quarter turn at a time, each with the advice that goes with it.
 // Turning the whole cube is a chain of its own.
 function chain(s,advise){
  const out=[];
  for(;;){
   const a=advise(s),[m]=a.moves;if(!m)return out;
   // Several turns that belong together, each knowing its place.
   if(a.from!==undefined)return [...out,...a.moves.map((m,k)=>({m,a:{...a,at:a.from+k},twice:false}))];
   const whole=m[0]==='y'||m[0]==='x';if(whole&&out.length)return out;
   if(m==='x2')return [{m,a,twice:false}]; // Turning the cube over is one move.
   const one=m[0]+(m.endsWith("'")?"'":''),twice=m.endsWith('2');
   out.push({m:one,a,twice});s=turn(s,one);
   if(twice){
    const from=turn(points.map((_,n)=>n),one);
    out.push({m:one,a:{...a,ring:a.ring?.map(n=>from.indexOf(n)),half:true},twice:false});s=turn(s,one)
   }
   if(whole||['up','under','drop','again'].includes(a.say))return out
  }
 }
 // How much help each chain in a led step gets, in order. The last number carries on. The daisy, the cross and
 // Righty are for complete beginners, so they have full help all the way through. The rest is for later lessons. 1: the cube shows the turn, with its letter.
 // 2: the side is marked, with its letter. 3: only the letter. 4: only the chain, marking where you are. 5: only the chain.

 // Righty, Lefty, Sune and Niklas by themselves, on a cube that starts solved. Six of the first three bring it back to solved, or three of Niklas.
 // rest: how many are left to do in the last led step. more: how many in a row the second time alone. all: how many bring it back.
 const pattern=(turns,rest,more,all=6)=>{
  const times=n=>Array(n).fill(turns).flat(),size=turns.length,same=(a,b)=>a.every((c,n)=>c===b[n]);
  return {
   all,steps:[
    {how:'follow',example:{},path:turns,help:[1]},
    {how:'follow',example:{before:1},path:turns,help:[1]},
    {how:'follow',example:{before:all-rest,goal:rest},path:times(rest),size,help:[1]},
    {how:'own'}
   ],
   make:({before=0,goal=1})=>({start:go(home,times(before)),target:'',goal}),
   fresh:again=>({start:home,target:'',goal:again?more:1}),
   passed:(start,s,goal=1)=>go(start,times(goal)).every((c,k)=>c===s[k]),
   // Where the player has got to is wherever the pattern, from the start, looks like this. Sune ends by undoing the turn it starts with,
   // so one place can look like another. The number of turns made settles it.
   advise(s,start=home,goal=1,turns=[]){
    const all=times(goal),found=[];let t=start;
    for(let k=0;k<all.length;k++){
     const at=k%size,left=all.slice(k,k-at+size);if(same(t,s))found.push({k,a:{say:'pattern',from:at,moves:left}});
     // Half of a half turn, made the other way. It comes to the same thing once it's finished.
     if(left[0]===left[1]&&same(turn(t,undo(left[0])),s))found.push({k:k+1,a:{say:'pattern',from:at+1,moves:[undo(left[0]),...left.slice(2)]}});
     t=turn(t,all[k])
    }
    const far=v=>Math.abs(v.k-turns.length);
    return found.sort((a,b)=>far(a)-far(b))[0]?.a||{say:same(t,s)?'done':'lost',moves:[]}
   },
   keep:()=>new Set(points.map((_,k)=>k))
  }
 };

 // Middle layer. The white layer is finished underneath. An edge with no yellow is lined up at the front, and goes down to the right or the left.
 const Yellow=home[i(0,2,0)],put={right:['U',...Righty,'y',...Lefty],left:["U'",...Lefty,"y'",...Righty]};
 const midAt=sides.map(([x,z])=>[i(x,0,2*z),i(2*x,0,z)]),midRight=(s,k)=>midAt[k].every(n=>right(s,n));
 const layer=s=>cross(s)&&below.every(b=>b.every(k=>right(s,k))),mids=s=>sides.filter((_,k)=>midRight(s,k)).length;
 const plain=(s,at)=>at.every(k=>s[k]!==Yellow),centreAt=ways.map(([x,z])=>i(2*x,0,2*z));
 function ready(s){
  const [top,front]=petalAt[0];
  return layer(s)&&plain(s,petalAt[0])&&s[front]===s[centreAt[0]]?s[top]===s[centreAt[1]]?'right':s[top]===s[centreAt[3]]?'left':'':''
 }
 // How far through a set of turns the player is: undo that many and the cube is back where they started it. `began` gives the advice
 // for that place, if it was a sensible one to start from. One cube can fit in two places, so the turns just made choose between them.
 function along(s,seq,began,turns=[]){
  let best=null;
  for(let k=1;k<seq.length;k++){
   let t=s;for(let n=k-1;n>=0;n--)t=turn(t,undo(seq[n]));
   const a=began(t);if(!a)continue;
   let agree=0;while(agree<k&&turns.at(-1-agree)===seq[k-1-agree])agree++;
   if(!best||agree>best.agree)best={agree,a:{...a,from:k,moves:seq.slice(k)}}
  }
  return best
 }
 function adviseMiddle(s,start,goal,turns=[]){
  if(!layer(s)){
   // Part way through putting one in or taking one out: go back to where it started, to see how far along it is.
   const tries=['right','left'].map(way=>along(s,put[way],t=>{const a=layer(t)&&adviseMiddle(t);return a&&['put','out'].includes(a.say)&&a.way===way&&a},turns)).filter(Boolean);
   return tries.sort((a,b)=>b.agree-a.agree)[0]?.a||{say:'broken',moves:[]}
  }
  // The first turn only moves the top, so the white layer still looks whole. If it was the start of one of these, carry on with it.
  const last=turns.at(-1);
  if(last==='U'||last==="U'"){
   const before=turn(s,undo(last)),a=adviseMiddle(before);
   if(a.from===0&&a.moves[0]===last)return {...a,from:1,moves:a.moves.slice(1)}
  }
  const tops=petalAt.map((at,k)=>({at,k})).filter(({at})=>plain(s,at)).map(({at,k})=>{
   const gap=centreAt.findIndex(n=>s[n]===s[at[1]]),away=(k-gap+4)%4;return {at,gap,away,cost:(gap?1:0)+(away?1:0)}
  }).sort((a,b)=>a.cost-b.cost||a.gap-b.gap);
  if(tops.length){
   const {at,gap,away}=tops[0],pair=[s[at[1]],s[at[0]]];
   if(gap)return {say:'face',pair,ring:at,moves:[Y[gap]]};
   if(away)return {say:'meet',pair,ring:[...at,centreAt[0]],moves:[U[away]]};
   return {say:'put',pair,way:ready(s),from:0,ring:at,moves:put[ready(s)]}
  }
  const k=[0,3,1,2].find(k=>!midRight(s,k));if(k===undefined)return {say:'done',moves:[]};
  return k?{say:'findStuck',ring:midAt[k],moves:[Y[k]]}:{say:'out',way:'right',from:0,ring:midAt[0],moves:put.right}
 }

 // Yellow cross. Both lower layers are finished. The yellow edges on top make a dot, an L, a line or the cross,
 // and the same six turns take each one to the next.
 const crown=['F',...Righty,"F'"],lower=s=>layer(s)&&mids(s)===4,gold=s=>ways.map((_,k)=>s[petalAt[k][0]]===Yellow);
 const shape=s=>{const g=gold(s),n=g.filter(Boolean).length;return n===4?'cross':n<2?'dot':g[0]===g[2]?'line':'bend'};
 function adviseYellow(s,start,goal,turns){
  if(!lower(s)){
   return along(s,crown,t=>{const a=lower(t)&&adviseYellow(t);return a&&a.from===0&&a},turns)?.a||{say:'broken',moves:[]}
  }
  const now=shape(s),g=gold(s),ring=[i(0,2,0),...petalAt.filter((_,k)=>g[k]).map(at=>at[0])];
  if(now==='cross')return {say:'done',moves:[]};
  // The line goes from left to right. The L goes to the back and the left.
  const away=now==='line'?Number(!g[1]):now==='bend'?[0,1,3,2].find(n=>g[(2+n)%4]&&g[(3+n)%4]):0;
  return away?{say:'point',shape:now,ring,moves:[U[away]]}:{say:'crown',shape:now,ring,from:0,moves:crown}
 }
 // Two quicker ways, for people who know the lesson already. Both use Righty backwards, and both have a case that looks similar where they're no use.
 // An L goes straight to the cross. The same turns on a line only make an L, so a line still wants Righty.
 const quick=['F',...Backwards,"F'"],flat=m=>!'Uyx'.includes(m[0]);
 function adviseBend(s,start,goal,turns){
  const one=t=>{const a=lower(t)&&adviseYellow(t);return !a||a.from!==0?false:a.shape==='bend'?{...a,say:'quick',moves:quick}:a};
  if(lower(s))return one(s)||adviseYellow(s);
  const found=[quick,crown].map(seq=>along(s,seq,t=>{const a=one(t);return a&&a.moves===seq&&a},turns)).filter(Boolean).sort((a,b)=>b.agree-a.agree)[0];
  return found?.a||{say:'broken',moves:[]}
 }
 // A white corner over its gap, with white facing the front. Righty takes five goes, and Righty backwards takes one.
 function adviseFacing(s,start,goal,turns=[]){
  const one=t=>{
   if(!cross(t))return false;const a=advise(t),ring=[...above[0],...below[0]];
   return a.say==='righty'?a.goes===5?{...a,say:'quick',ring,from:0,moves:Backwards}:{...a,ring,from:0}:a.say==='lift'?{...a,ring:below[0],from:0}:false
  };
  // The first turn of it only moves the top, so the corner looks out of line again. Remember that it was in line.
  if(turns.at(-1)==='U'){const a=one(turn(s,"U'"));if(a?.say==='quick')return {...a,from:1,moves:Backwards.slice(1)}}
  if(cross(s)){
   const a=one(s)||advise(s);if(a.from!==undefined||!a.piece)return a;
   const gap=gapOf(s,a.corner);return {...a,ring:a.say==='holdStuck'?a.piece:[...a.piece,...gap]}
  }
  const found=[Backwards,Righty].map(seq=>along(s,seq,t=>{const a=one(t);return a&&a.moves===seq&&a},turns)).filter(Boolean).sort((a,b)=>b.agree-a.agree)[0];
  return found?.a||{say:'broken',moves:[]}
 }
 // shape: what to start from. top and turned as below.
 function yellowMake({shape:want,top=0,turned=0},random=Math.random){
  const pick=n=>Math.floor(random()*n);
  // Mix the top without tipping an edge over, then take the shortest way from the cross to the shape. Nothing here is left to luck.
  let s=home;for(let n=10;n--;)s=go(s,spin(pick(4),[tops[0],['U'],["U'"],['U2']][pick(4)]));
  s=wayTo(s,s=>shape(s)===want,s=>gold(s).join(),[crown,['U']]);while(adviseYellow(s).say==='point')s=turn(s,'U');
  return {start:go(s,[...Array(top).fill('U'),...Array(turned).fill('y')]),target:'',goal:4}
 }
 // The nearest cube that's the kind wanted, using only the turns given. `id` says which cubes count as the same.
 function wayTo(from,wanted,id,steps){
  const seen=new Set();let edge=[from];
  while(edge.length){
   const next=[];
   for(const s of edge){
    if(wanted(s))return s;
    if(seen.has(id(s)))continue;seen.add(id(s));
    for(const m of steps)next.push(go(s,m))
   }
   edge=next
  }
  return from
 }

 // Match the edges. The yellow cross is made, and its four sides have to match their centres. The top can always be turned so at least
 // two do. If those two are at the back and on the right, one Sune and a turn of the top does all four. If they're opposite, one Sune puts them side by side.
 const crossed=s=>lower(s)&&shape(s)==='cross',finish=[...Sune,'U'],otherWay=['R','U',"R'",'U','R',"U'","U'","R'"];
 // Which edges would match after n turns of the top, by where they'd be.
 const pairs=(s,n)=>ways.map((_,k)=>k).filter(k=>s[petalAt[(k+n)%4][1]]===s[centreAt[k]]);
 function adviseEdges(s,start,goal,turns){
  if(!crossed(s)){
   // A Sune from the wrong place does no harm, so help to finish it, even with its half turn made the other way.
   const tries=[along(s,finish,t=>{const a=crossed(t)&&adviseEdges(t);return a&&a.say==='sune'&&a},turns),...[Sune,otherWay].map(seq=>along(s,seq,t=>crossed(t)&&{say:'across'},turns))].filter(Boolean);
   return tries.sort((a,b)=>b.agree-a.agree)[0]?.a||{say:'broken',moves:[]}
  }
  const n=[0,1,3,2].sort((a,b)=>pairs(s,b).length-pairs(s,a).length)[0],good=pairs(s,n);
  if(n)return {say:'match',all:good.length===4,pair:good.slice(0,2).map(k=>s[centreAt[k]]),ring:good.flatMap(k=>[petalAt[(k+n)%4][1],centreAt[k]]),moves:[U[n]]};
  if(good.length===4)return {say:'done',moves:[]};
  const ring=good.flatMap(k=>[petalAt[k][1],centreAt[k]]),first=good.find(k=>good.includes((k+1)%4));
  if(first===undefined)return {say:'across',ring,from:0,moves:Sune};
  return first===1?{say:'sune',ring,from:0,moves:finish}:{say:'hold',ring,moves:[Y[(first+3)%4]]}
 }
 // kind: 'next' has its two matching sides next to each other, 'across' has them opposite. top and turned as above.
 function edgesMake({kind='next',top=0,turned=0},random=Math.random){
  const pick=n=>Math.floor(random()*n),settle=s=>{while(['match','hold'].includes(adviseEdges(s).say))s=go(s,adviseEdges(s).moves);return s};
  let s=home;for(let n=8;n--;)s=go(s,spin(pick(4),[Sune,['U'],["U'"]][pick(3)]));
  s=settle(wayTo(s,s=>adviseEdges(settle(s)).say===(kind==='next'?'sune':'across'),s=>petalAt.map(at=>s[at[1]]).join(),[0,1,2,3].map(k=>spin(k,Sune))));
  return {start:go(s,[...Array(top).fill('U'),...Array(turned).fill('y')]),target:'',goal:4}
 }
 // Corners home. The edges are finished, and the four yellow corners go to their own places. Being twisted doesn't matter yet.
 // The swap moves three of them round and leaves the front right one alone, along with everything else on the cube.
 const matched=s=>crossed(s)&&pairs(s,0).length===4;
 const housed=s=>above.map((_,k)=>k).filter(k=>{const has=above[k].map(n=>s[n]).sort().join();return has===above[k].map(n=>s[centre(points[n])]).sort().join()});
 function advisePlace(s,start,goal,turns=[]){
  if(!matched(s)){
   const found=along(s,Niklas,t=>{if(!matched(t))return null;const a=advisePlace(t);return a.say==='swap'||a.say==='none'?a:{say:'swap',goes:0}},turns);
   // The swap starts with a turn of the top, so that alone could be a slip or a start. The turn just made says which.
   const slip=crossed(s)&&[1,3,2].find(n=>pairs(s,n).length===4);
   if(found&&(!slip||found.agree===found.a.from))return found.a;
   return slip?{say:'slip',moves:[U[slip]]}:{say:'broken',moves:[]}
  }
  const at=housed(s);if(at.length===4)return {say:'done',moves:[]};
  if(!at.length)return {say:'none',from:0,moves:Niklas};
  const ring=above[at[0]];if(at[0])return {say:'hold',ring,moves:[Y[at[0]]]};
  return {say:'swap',goes:housed(go(s,Niklas)).length===4?1:2,ring,from:0,moves:Niklas}
 }
 // The top is all yellow, but corners are in each other's places. One pattern moves three of them round and keeps yellow on top, so there's
 // nothing left to twist. The one that's home is held at the front left. If any corner isn't yellow on top, it's no use, and it's Niklas as before.
 const golden=s=>above.every(c=>s[c[0]]===Yellow),left=above.findIndex(c=>points[c[0]][0]<0&&points[c[0]][2]>0);
 function adviseFinish(s,start,goal,turns=[]){
  const one=t=>{
   if(!matched(t)||!golden(t))return null;const at=housed(t);if(at.length===4)return null;
   if(!at.length)return {say:'quick',goes:0,from:0,moves:Finish};
   const ring=above[at[0]],y=(at[0]-left+4)%4;if(y)return {say:'holdLeft',ring,moves:[Y[y]]};
   return {say:'quick',goes:housed(go(t,Finish)).length===4?1:2,ring,from:0,moves:Finish}
  };
  if(matched(s))return one(s)||advisePlace(s,start,goal,turns);
  // Part way through one pattern or the other. The turns made say which.
  const found=along(s,Finish,t=>{const a=one(t);return a?.say==='quick'&&a},turns),usual=advisePlace(s,start,goal,turns);
  return found&&(found.agree||usual.say==='broken')?found.a:usual
 }
 // goes: how many it needs, or 0 for none home. gold: whether the top is all yellow. turned as above.
 function finishMake({goes=1,gold=true,turned=0},random=Math.random){
  const pick=n=>Math.floor(random()*n);
  if(!gold)for(;;){const e=placeMake({goes:1+pick(2),turned},random);if(!golden(e.start))return e}
  let s=go(home,spin(pick(4),goes===1?[...Finish,...Finish]:Finish));
  if(!goes)s=wayTo(s,s=>!housed(s).length,s=>above.flat().map(n=>s[n]).join(''),[0,1,2,3].map(k=>spin(k,Finish)));
  const a=adviseFinish(s);if(a.say==='holdLeft')s=go(s,a.moves);
  return {start:go(s,Array(turned).fill('y')),target:'',goal:4}
 }
 // goes: how many swaps it needs with the right corner at the front right, or 0 for none home. turned as above.
 function placeMake({goes=1,turned=0},random=Math.random){
  const pick=n=>Math.floor(random()*n);
  // Sunes twist and move the corners. Then the edges are put back, and the corners taken the shortest way to the kind wanted.
  let s=home;for(let n=8;n--;)s=go(s,spin(pick(4),[Sune,['U'],Niklas][pick(3)]));
  while(!matched(s))s=go(s,adviseEdges(s).moves);
  const settle=s=>{const a=advisePlace(s);return a.say==='hold'?go(s,a.moves):s},kind=s=>{const a=advisePlace(settle(s));return a.say==='none'?0:a.goes};
  s=settle(wayTo(s,s=>kind(s)===goes,s=>above.flat().map(n=>s[n]).join(''),[0,1,2,3].map(k=>spin(k,Niklas))));
  return {start:go(s,Array(turned).fill('y')),target:'',goal:4}
 }
 // Twist the corners. Everything is in place, and Righty twice at a time twists the corner at the bottom front right, so the cube is turned
 // over to put yellow there. The layers above get mixed up on the way. They come back by themselves, as every sixth Righty puts them right.
 const pair=[...Righty,...Righty],over=turn(home,'x2'),D=['','D','D2',"D'"],down=i(0,-2,0),all=s=>s.every((_,k)=>right(s,k));
 // With yellow underneath: whether all is well but for twisted corners and a turn of the bottom layer.
 const tidy=s=>points.every((p,k)=>p[1]<0||right(s,k))&&D.some(d=>{const t=d?turn(s,d):s;return points.every((p,k)=>p[1]>=0||p[0]&&p[2]||right(t,k))&&below.every(b=>b.map(n=>t[n]).sort().join()===b.map(n=>t[centre(points[n])]).sort().join())});
 // How many Rightys have been done since it was tidy, and how many turns into the next one.
 function rightys(s,turns=[]){
  let best=null;
  for(let part=0;part<4;part++){
   let t=s;for(let n=part-1;n>=0;n--)t=turn(t,undo(Righty[n]));
   let agree=0;while(agree<part&&turns.at(-1-agree)===Righty[part-1-agree])agree++;
   for(let n=0;n<6;n++){
    if((!best||agree>best.agree)&&tidy(t))best={n,part,agree};
    for(let k=3;k>=0;k--)t=turn(t,undo(Righty[k]))
   }
  }
  return best
 }
 function adviseTwist(s,start,goal,turns=[]){
  if(all(s))return {say:'done',moves:[]};
  if(s[i(0,2,0)]===Yellow)return matched(s)&&housed(s).length===4?{say:'over',moves:['x2']}:{say:'broken',moves:[]};
  const found=s[down]===Yellow&&rightys(s,turns);
  if(!found){
   // The usual mistake: turning the whole cube part way through instead of the bottom layer.
   // F from one side looks like R from another, so only say so if they did turn it.
   const since=turns.slice(turns.lastIndexOf('x2')+1),begun=since.findIndex(m=>!'yD'.includes(m[0]));
   const back=begun>=0&&since.slice(begun).some(m=>m[0]==='y')&&s[down]===Yellow&&[1,3,2].find(k=>rightys(turn(s,Y[k])));
   return back?{say:'held',moves:[Y[back]]}:{say:'broken',moves:[]}
  }
  const from=found.n%2*4+found.part,messy=found.n>0;
  if(from)return {say:'twist',from,messy,moves:pair.slice(from)};
  const [under,side]=below[0],good=s=>s[under]===Yellow;
  if(!good(s))return {say:'twist',goes:s[side]===Yellow?2:4,from:0,messy,ring:below[0],moves:pair};
  const turnTo=[1,3,2].find(k=>!good(turn(s,D[k])));
  if(turnTo)return {say:'next',messy,ring:below[[0,1,2,3].find(k=>turn(points.map((_,n)=>n),D[turnTo])[under]===below[k][0])],moves:[D[turnTo]]};
  const line=[1,3,2].find(k=>all(turn(s,D[k])));return line?{say:'line',moves:[D[line]]}:{say:'broken',moves:[]}
 }
 // needs: how many pairs of Rightys each bottom corner needs, going round from the front right. A real cube always needs three or six altogether,
 // so the first two steps start part way through, with one corner left. upright: start with yellow on top. turned as above.
 function twistMake({needs=[1,0,0,0],upright=false,turned=0}){
  const untwist=[...pair].reverse().map(undo);let s=over;
  needs.forEach((n,k)=>{const d=D[k];s=go(s,[...(d?[d]:[]),...Array(n).fill(untwist).flat(),...(d?[undo(d)]:[])])});
  return {start:go(s,[...(upright?['x2']:[]),...Array(turned).fill('y')]),target:'',goal:4}
 }
 const back=way=>put[way].map(undo).reverse();
 const tops=["R U R' U R U2 R'","F R U R' U' F'",'U',"U'",'U2'].map(m=>m.split(' '));
 // way: which side the edge goes to. top and turned: extra turns of the top and of the whole cube. flip: in its own place, the wrong way round.
 function middleMake({way='right',top=0,turned=0,flip,more=0},random=Math.random){
  const pick=n=>Math.floor(random()*n);
  for(;;){
   let s=home;for(let n=12;n--;)s=go(s,spin(pick(4),tops[pick(tops.length)]));
   for(let n=more;n--;)s=go(s,spin(pick(4),[...back(['right','left'][pick(2)]),...Array(pick(4)).fill('U')]));
   s=go(s,back(way));
   if(flip)s=go(s,way==='right'?["U'",'y',...put.left]:['U',"y'",...put.right]);
   s=go(s,[...Array(top).fill('U'),...Array(turned).fill('y')]);
   if(layer(s)&&mids(s)===3-more&&(!flip||more||/out|findStuck/.test(adviseMiddle(s).say)))return {start:s,target:'',goal:4}
  }
 }
 // Solving a cube of your own is the lessons one after another. Each stage is finished when this says so, and includes all the ones before it.
 const ends={daisy:s=>petals(s)+feet(s)>3,cross,corner:layer,middle:lower,yellow:crossed,edges:matched,place:s=>matched(s)&&housed(s).length===4,twist:all};
 // The stickers of each corner and edge piece, together.
 const cubies=[...points.reduce((all,p,n)=>{const k=p.map(v=>Math.sign(v)).join();return all.set(k,[...all.get(k)||[],n])},new Map).values()].filter(c=>c.length>1);
 const own={
  daisy:s=>daisyWay(s,true),stages:Object.keys(ends),done:(skill,s)=>ends[skill](s),
  // The first stage still to do, or '' for a solved cube. Yellow has to be on top.
  stage:s=>all(s)?'':Object.keys(ends).find(k=>!ends[k](s)),
  // The pieces a stage is about that are in, each as its colours. Nothing for the stages that do everything at once.
  pieces:(skill,s)=>{
   const colours=at=>at.map(n=>s[n]).sort().join(''),edges=(list,ok)=>list.filter((_,k)=>ok(s,k)).map(colours);
   if(skill==='daisy')return edges(petalAt,petal);
   if(skill==='cross')return edges(footAt,foot);
   if(skill==='corner')return below.filter(b=>b.every(k=>right(s,k))).map(colours);
   if(skill==='middle')return edges(midAt,midRight);
   // Yellow on the same side as the yellow centre, wherever the corner is for now.
   if(skill==='twist'){const side=points[points.findIndex((p,n)=>p.filter(v=>!v).length===2&&s[n]===Yellow)];return cubies.filter(c=>c.length===3&&c.some(n=>s[n]===Yellow&&side.every((v,k)=>!v||points[n][k]===v))).map(colours)}
   return []
  },
  // Where a piece is now, and the place its colours belong.
  find:(s,colours)=>cubies.find(c=>c.length===colours.length&&c.map(n=>s[n]).sort().join('')===colours)||[],
  home:(s,colours)=>cubies.find(c=>c.length===colours.length&&c.map(n=>s[centre(points[n])]).sort().join('')===colours)||[],
  // The turn of the whole cube that puts yellow on top.
  upright:s=>['','x2','x',"x'",'z',"z'"].find(m=>(m?turn(s,m):s)[i(0,2,0)]===Yellow)
 };
 // Corner and edge together. The gap being filled is held at the front right. A dip opens it, slides the top across and closes it again,
 // which never disturbs the cross or the other pairs, and three dips at most put any corner and its edge in.
 const slides=['U',"U'",'U2'],dips=[...slides.map(u=>['R',u,"R'"]),...slides.map(u=>["F'",u,'F'])],acts=['',...slides].flatMap(u=>dips.map(d=>[...(u?[u]:[]),...d]));
 const moved=Object.fromEntries(['U',"U'",'U2','R',"R'",'F',"F'",'y',"y'",'y2'].map(m=>{const g=[];turn(points.map((_,n)=>n),m).forEach((from,to)=>g[from]=to);return [m,g]}));
 const quarters=ms=>ms.flatMap(m=>m[1]==='2'?[m[0],m[0]]:[m]),shift=(at,ms)=>ms.reduce((v,m)=>v.map(k=>moved[m][k]),at),length=ms=>quarters(ms).length;
 const pairAt=sides.map((_,k)=>[...below[k],midAt[k][1],midAt[k][0]]),pairIn=(s,k)=>pairAt[k].every(n=>right(s,n)),pairsIn=s=>sides.filter((_,k)=>pairIn(s,k)).length;
 // The corner and edge that belong in a gap, sticker by sticker: white, then the colours that are on the right and the front once the gap is at the front right.
 const pairOf=(s,k)=>{
  const [,x,z]=below[k].map(n=>s[centre(points[n])]),[a,b]=k%2?[z,x]:[x,z],has=(at,...c)=>at.length===c.length&&c.every(v=>at.some(n=>s[n]===v)),find=(at,c)=>at.find(n=>s[n]===c);
  const c=[...above,...below].find(at=>has(at,W,a,b)),e=edges.find(at=>has(at,a,b));return [find(c,W),find(c,a),find(c,b),find(e,a),find(e,b)]
 };
 // Every place the two can be with the rest kept, worked back from both being in: how many dips it takes, and the shortest way.
 let known;
 function dipsFrom(){
  if(known)return known;known=new Map([[pairAt[0].join(),{dips:0,cost:0}]]);
  for(let edge=[pairAt[0]],n=1;edge.length;n++){
   const next=new Map();
   for(const at of edge)for(const act of acts){
    const from=shift(at,[...act].reverse().map(undo)),key=from.join(),cost=known.get(at.join()).cost+length(act),was=known.get(key)||next.get(key);
    if(!known.has(key)&&(!was||cost<was.cost))next.set(key,{dips:n,cost,path:act,at:from})
   }
   for(const [key,v] of next)known.set(key,v);edge=[...next.values()].map(v=>v.at)
  }
  return known
 }
 const inFront=(at,k)=>k?shift(at,[Y[k]]):at,easy=(s,k)=>dipsFrom().get(inFront(pairOf(s,k),k).join());
 // Side by side and matching, both ways round.
 const joined=(s,[w,a,b,c,d])=>{const spot=[w,a,b].filter(n=>n!==w),touch=(m,n)=>points[m].filter((v,k)=>Math.abs(v-points[n][k])===1).length===1&&points[m].every((v,k)=>Math.abs(v-points[n][k])<2)&&points[m].some((v,k)=>Math.abs(v)===2&&v===points[n][k]);return touch(spot[0],c)&&touch(spot[1],d)};
 // What to do next with the cross whole: the pair that takes fewest dips, or a dip to free one that's stuck in somebody else's gap.
 function pairPlan(s){
  const gaps=[0,1,2,3].filter(k=>!pairIn(s,k));if(!gaps.length)return {say:'done',path:[]};
  const best=gaps.map(k=>({k,v:easy(s,k)})).filter(o=>o.v).sort((a,b)=>a.v.dips-b.v.dips||a.v.cost+(a.k?1:0)-b.v.cost-(b.k?1:0)||a.k-b.k)[0];
  if(best){
   const {k,v}=best,at=pairOf(s,k),colours=[s[at[1]],s[at[2]]];if(k)return {say:'turnTo',ring:at,colours,path:[Y[k]]};
   const after=shift(at,v.path);
   return {say:v.dips===1?'in':at.every(n=>points[n][1]>0)?'join':'out',ring:at,colours,dips:v.dips,together:joined(s,v.dips===1?at:after),stuck:['corner','edge'].filter((_,n)=>(n?at.slice(3):at.slice(0,3)).every(q=>points[q][1]<=0)),path:v.path}
  }
  const deep=(at,k)=>[at.slice(0,3),at.slice(3)].flatMap((p,n)=>{const h=(n?midAt:below).findIndex(g=>g.includes(p[0]));return h<0||h===k?[]:[{h,p}]});
  const tries=gaps.flatMap(h=>{
   if(!gaps.some(k=>deep(pairOf(s,k),k).some(d=>d.h===h)))return [];
   const front=h?turn(s,Y[h]):s,spare=[0,1,2,3].filter(k=>!pairIn(front,k));
   return acts.map(path=>{const t=go(front,path),left=Math.min(...spare.map(k=>deep(pairOf(t,k),k).length)),then=Math.min(9,...spare.map(k=>easy(t,k)?.dips??9));return {h,path,left,then,cost:length(path)+(h?1:0)}})
  }).sort((a,b)=>a.left-b.left||a.then-b.then||a.cost-b.cost||a.h-b.h);
  const {h,path}=tries[0],front=h?turn(s,Y[h]):s,mine=gaps.map(k=>deep(pairOf(s,k),k)).flat().filter(d=>d.h===h);
  return h?{say:'turnTo',stuck:true,ring:mine.flatMap(d=>d.p),path:[Y[h]]}:{say:'free',ring:mine.flatMap(d=>d.p),path}
 }
 // For lessons that plan one go at a time: see each go through, and plan again whenever the cube is `sound`.
 // If something else was turned and it isn't, go back the way they came.
 function follow(plans,sound,s,start,turns){
  let now=start,plan=null,k=0,since=[];
  for(const m of quarters(turns)){
   if(!plan&&!since.length){plan=plans(now);plan.path=quarters(plan.path);k=0}
   now=turn(now,m);
   if(plan&&plan.path[k]===m){if(++k===plan.path.length){plan=null;k=0}continue}
   since=[...(plan?plan.path.slice(0,k):[]),...since,m];plan=null;k=0;
   if(sound(now))since=[]
  }
  if(!now.every((c,n)=>c===s[n])||!plan&&!since.length){
   if(!sound(s))return {say:'broken',moves:[]};
   plan=plans(s);plan.path=quarters(plan.path);k=0;since=[]
  }
  if(since.length){
   const back=[];for(const m of since)if(back.at(-1)===undo(m))back.pop();else back.push(m);
   return {say:'back',moves:back.reverse().map(undo)}
  }
  return plan.say==='done'?{say:'done',moves:[]}:{...plan,from:k,moves:plan.path.slice(k)}
 }
 function advisePair(s,start=s,goal,turns=[]){
  const plan=follow(pairPlan,t=>cross(t)&&pairsIn(t)>=pairsIn(start),s,start,turns);if(!plan.path)return plan;
  // The two pieces as they are now, corner first, and their gap while they're on the way in.
  const done=plan.path.slice(0,plan.from),ring=shift(plan.say==='in'?[...plan.ring,...pairAt[0]]:plan.ring,done);
  return {...plan,ring}
 }
 const lids=[...slides.map(u=>[u]),Sune,crown];
 // left: pairs still to go in. say, together, stuck: what the first one should look like.
 function pairMake({left=1,say,together,stuck,turns}={},random=Math.random){
  for(let n=0;;n++){
   let x=1+Math.floor((random()+n*.618034)%1*2147483645);const own=()=>(x=x*16807%2147483647)/2147483647,pick=l=>l[Math.floor(own()*l.length)];
   const open=[0,1,2,3];while(open.length>left)open.splice(Math.floor(own()*open.length),1);
   let s=home;for(let j=0;j<12;j++){s=go(s,spin(pick([0,1,2,3]),pick(lids)));s=go(s,spin(pick(open),pick(acts)))}
   if(pairsIn(s)!==4-left)continue;
   if(say){const k=[0,1,2,3].find(k=>!pairIn(s,k));if(k)s=turn(s,Y[k]);const p=pairPlan(s);if(p.say!==say||together!==undefined&&p.together!==together||stuck&&p.stuck.join()!==stuck||p.dips>2||turns&&length(p.path)!==turns)continue}
   return {start:s,target:'',goal:4}
  }
 }
 // The last layer with nothing new but Sune's mirror. First every yellow sticker on top, which takes two goes at most.
 // Then the corners, with the quick finish, and then the edges: Sune and its mirror one after the other move three of them and nothing else.
 const topped=s=>lower(s)&&crossed(s)&&golden(s),spun=(s,f)=>['',...slides].find(u=>f(u?turn(s,u):s)),lined=s=>housed(s).length===4;
 const runs={sune:Sune,left:LeftSune,corners:Finish,round:[...Sune,'U',...LeftSune],over:[...LeftSune,"U'",...Sune]};
 // The fewest goes, then the fewest turns. The top can be turned before each one. If it takes two, the first is always the first in `names`.
 function fewest(s,names,done,most){
  let edge=[{s,path:[],first:'',top:''}];
  for(let n=0;n<=most;n++){
   const hit=edge.filter(v=>done(v.s)&&(n<2||v.first===names[0])).sort((a,b)=>length(a.path)-length(b.path))[0];if(hit)return {...hit,goes:n};
   edge=edge.flatMap(v=>names.flatMap(name=>['',...slides].map(u=>{const path=[...(u?[u]:[]),...runs[name]];return {s:go(v.s,path),path:[...v.path,...path],first:v.first||name,top:n?v.top:u}})))
  }
 }
 const kept=new Map(),keepPlan=(kind,make)=>s=>{const key=kind+s.join('');let v=kept.get(key);if(!v){v=make(s);if(kept.size>300)kept.clear();kept.set(key,v)}return {...v}};
 const go1=(v,more,ring)=>({say:v.first,...ring&&{ring:ring(v)},goes:v.goes,path:[...(v.top?[v.top]:[]),...runs[v.first]],...more});
 const yellows=s=>above.filter(c=>s[c[0]]===Yellow);
 const goldPlan=keepPlan('g',s=>topped(s)?{say:'done',path:[]}:go1(fewest(s,['sune','left'],t=>above.every(c=>t[c[0]]===Yellow),2),{count:yellows(s).length},v=>above.map(c=>c.find(n=>s[n]===Yellow)).filter(n=>above[v.first==='left'?0:left].includes(v.top?moved[v.top][n]:n))));
 // Corners that go round together: two on one side are the same colour.
 const twins=s=>sides.map((_,k)=>[above[k],above[(k+1)%4]]).map(([a,b])=>a.flatMap(m=>b.filter(n=>points[m].findIndex(v=>Math.abs(v)===2)===points[n].findIndex(v=>Math.abs(v)===2)&&points[m][1]<2&&points[n][1]<2&&points[m].some((v,q)=>Math.abs(v)===2&&v===points[n][q])).map(n=>[m,n]))[0]).filter(p=>p&&s[p[0]]===s[p[1]]);
 const lastPlan=keepPlan('l',s=>{
  if(all(s))return {say:'done',path:[]};
  const line=spun(s,all);if(line)return {say:'line',path:[line]};
  if(spun(s,lined)===undefined){const two=twins(s)[0];return go1(fewest(s,['corners'],t=>spun(t,lined)!==undefined,2),{same:!!two,ring:two||[]})}
  const u=spun(s,lined),t=u?turn(s,u):s,k=ways.findIndex((_,k)=>petalAt[k].every(n=>right(t,n)));
  // The side that's finished already, before the top is turned.
  const side=k<0?[]:[petalAt[k][1],...above.flat().filter(n=>points[n].some((v,q)=>Math.abs(v)===2&&v===points[petalAt[k][1]][q]))],back=u?shift(side,[undo(u)]):side;
  return go1(fewest(s,['round','over'],t=>spun(t,all)!==undefined,2),{same:k>=0,ring:back})
 });
 const adviseGold=(s,start=s,goal,turns=[])=>follow(goldPlan,t=>lower(t)&&crossed(t),s,start,turns),adviseLast=(s,start=s,goal,turns=[])=>follow(goal===1?t=>spun(t,lined)===undefined?lastPlan(t):{say:'done',path:[]}:lastPlan,topped,s,start,turns);
 // Any last layer with a yellow cross, or with the whole top yellow. `say` and the rest are what the first go should be.
 const lasts=(from,plans,ok)=>({goal=4,...want}={},random=Math.random)=>{
  for(let n=0;;n++){
   let x=1+Math.floor((random()+n*.618034)%1*2147483645);const own=()=>(x=x*16807%2147483647)/2147483647,pick=l=>l[Math.floor(own()*l.length)];
   let s=home;for(let j=0;j<7;j++)s=go(s,[pick(slides),...runs[pick(from)]]);s=go(s,spin(0,[pick(slides)]));const y=pick(Y);if(y)s=turn(s,y);
   if(ok(s))continue;const p=plans(s);if(!Object.entries(want).every(([k,v])=>p[k]===v))continue;
   // An example that stops at the corners has to leave some edges to do.
   if(goal===1){let t=s;while(spun(t,lined)===undefined)t=go(t,plans(t).path);if(spun(t,all)!==undefined)continue}
   return {start:s,target:'',goal}
  }
 };
 const goldMake=lasts(['sune','left','corners'],goldPlan,topped),lastMake=lasts(['corners','round','over'],lastPlan,s=>spun(s,all)!==undefined);
 // The usual way to twist the corners is the only one that turns the bottom.
 const twisted=turns=>turns.some(m=>m[0]==='D'),whole=()=>new Set(points.map((_,k)=>k));
 const rules={chain,own,righty:pattern(Righty,4,3),lefty:pattern(Lefty,4,3),sune:pattern(Sune,2,2),niklas:pattern(Niklas,2,2,3),twist:{
  steps:[
   {how:'follow',example:{},path:pair,size:4,help:[1]},
   {how:'follow',example:{needs:[2,0,0,0]},path:[...pair,...pair],size:4,help:[1]},
   {how:'coach',example:{needs:[1,2,0,0],upright:true},help:[1]},
   {how:'own'}
  ],make:twistMake,
  // Two corners first, then two or three.
  fresh(more,random=Math.random){
   const pick=n=>Math.floor(random()*n),needs=more&&pick(2)?[1,1,1,0]:[[1,2,0,0],[1,0,2,0],[2,1,0,0]][pick(3)],k=pick(4);
   return twistMake({needs:[...needs.slice(k),...needs.slice(0,k)],upright:true,turned:pick(4)})
  },
  passed:(start,s)=>all(s),advise:adviseTwist,
  // The first two steps show only the yellow layer, so the player isn't put off by the rest.
  keep:s=>new Set(points.flatMap((p,k)=>s[down]!==Yellow||centre(p)===k||p[1]<0?[k]:[]))
 },place:{
  steps:[
   {how:'follow',example:{},path:Niklas,help:[1]},
   {how:'coach',example:{turned:1},help:[1]},
   {how:'coach',example:{goes:2,turned:3},help:[1]},
   {how:'coach',example:{goes:0},help:[1]},
   {how:'own'}
  ],make:placeMake,
  // One corner home first. After that there might be none.
  fresh(more,random=Math.random){const pick=n=>Math.floor(random()*n);return placeMake({goes:more?pick(3):1+pick(2),turned:pick(4)},random)},
  passed:(start,s)=>matched(s)&&housed(s).length===4,advise:advisePlace,
  keep:()=>new Set(points.map((_,k)=>k))
 },edges:{
  steps:[
   {how:'follow',example:{},path:finish,help:[1]},
   {how:'coach',example:{top:3},help:[1]},
   {how:'coach',example:{top:2,turned:3},help:[1]},
   {how:'coach',example:{kind:'across'},help:[1]},
   {how:'own'}
  ],make:edgesMake,
  // Two side by side first. After that they could be opposite.
  fresh(more,random=Math.random){const pick=n=>Math.floor(random()*n);return edgesMake({kind:more&&pick(2)?'across':'next',top:pick(4),turned:pick(4)},random)},
  passed:(start,s)=>matched(s),advise:adviseEdges,
  keep:()=>new Set([...points.flatMap((p,k)=>centre(p)===k||p[1]<=0?[k]:[]),...petalAt.flat()])
 },yellow:{
  steps:[
   {how:'follow',example:{shape:'line'},path:crown,help:[1]},
   {how:'coach',example:{shape:'line',top:1},help:[1]},
   {how:'coach',example:{shape:'bend',top:3},help:[1]},
   {how:'coach',example:{shape:'dot'},help:[1]},
   {how:'own'}
  ],make:yellowMake,
  // A line or an L first. After that it could be anything.
  fresh(more,random=Math.random){const pick=n=>Math.floor(random()*n);return yellowMake({shape:['line','bend','dot','bend'][pick(more?4:2)],top:pick(4),turned:pick(4)},random)},
  passed:(start,s)=>lower(s)&&shape(s)==='cross',advise:adviseYellow,lower,shape,
  keep:s=>new Set([...points.flatMap((p,k)=>centre(p)===k||p[1]<=0?[k]:[]),...petalAt.flat().filter(k=>s[k]===Yellow)])
 },middle:{
  steps:[
   {how:'follow',example:{},path:put.right,help:[1]},
   {how:'follow',example:{way:'left'},path:put.left,help:[1]},
   {how:'coach',example:{top:3},help:[1]},
   {how:'coach',example:{way:'left',top:2,turned:1},help:[1]},
   {how:'coach',example:{flip:true},help:[1]},
   {how:'own'}
  ],make:middleMake,
  // One edge to put in, then two, and sometimes one of them is stuck.
  fresh(more,random=Math.random){const pick=n=>Math.floor(random()*n),way=['right','left'][pick(2)];return middleMake(more?{way,more:1,top:pick(4),turned:pick(4),flip:!pick(3)}:{way,top:1+pick(3),turned:pick(4)},random)},
  passed:(start,s)=>layer(s)&&mids(s)===4,advise:adviseMiddle,layer,mids,
  keep:s=>new Set([...points.flatMap((p,k)=>centre(p)===k||p[1]<0?[k]:[]),...edges.filter(e=>plain(s,e)).flat()])
 },daisy:{
  steps:[
   {how:'follow',example:{undoes:["R'"]},path:['R'],help:[1]},
   {how:'coach',example:{undoes:["R'","U"]},help:[1]},
   {how:'coach',example:{undoes:['F2']},help:[1]},
   {how:'coach',example:{undoes:["R'",'U','F']},help:[1]},
   {how:'coach',example:{undoes:null},help:[1]},
   {how:'own'}
  ],make:daisyMake,fresh:(more,random)=>daisyMake({undoes:null},random),passed:(start,s,goal=4)=>petals(s)>=goal,advise:adviseDaisy,keep:whites,petals},
 cross:{
  steps:[
   {how:'follow',example:{goal:1},path:['F','F'],help:[1]},
   {how:'coach',example:{undoes:['F2','U']},help:[1]},
   {how:'coach',example:{undoes:['F2','U','R2','U','y']},help:[1]},
   {how:'coach',example:{},help:[1]},
   {how:'own'}
  ],make:crossMake,
  // The first is a daisy ready to turn down. After that the cube is properly mixed up, so it's daisy and cross together.
  fresh(more,random=Math.random){for(;;){const s=more?mixedDaisy(random):crossMake({},random).start;if(!feet(s))return {start:s,target:'',goal:4}}},
  passed:(start,s,goal=4)=>goal===4?cross(s):feet(s)>=goal,advise:adviseCross,keep:whites,cross,petals,feet},
 finish:{
  steps:[
   {how:'follow',example:{goes:1},path:Finish,help:[1]},
   {how:'coach',example:{goes:1,turned:2},help:[1]},
   {how:'coach',example:{gold:false},help:[1]},
   {how:'coach',example:{goes:2,turned:1},help:[1]},
   {how:'own'}
  ],make:finishMake,golden,
  // All yellow first. After that it might not be, so they have to look.
  fresh(more,random=Math.random){const pick=n=>Math.floor(random()*n);return finishMake({goes:[1,2,1,2,0][pick(5)],gold:!(more&&pick(2)),turned:pick(4)},random)},
  passed:(start,s)=>matched(s)&&housed(s).length===4,advise:adviseFinish,
  // Niklas gets the corners home as well, but leaves them twisted.
  long:(turns,start,s)=>golden(start)&&!golden(s),keep:s=>rules.place.keep(s)
 },
 bend:{
  steps:[
   {how:'follow',example:{shape:'bend'},path:quick,help:[1]},
   {how:'coach',example:{shape:'bend',top:2},help:[1]},
   {how:'coach',example:{shape:'line',top:1},help:[1]},
   {how:'coach',example:{shape:'bend',top:1,turned:1},help:[1]},
   {how:'own'}
  ],make:yellowMake,
  // An L first. After that it might be a line, so they have to look.
  fresh(more,random=Math.random){const pick=n=>Math.floor(random()*n);return yellowMake({shape:more&&pick(2)?'line':'bend',top:pick(4),turned:pick(4)},random)},
  passed:(start,s)=>lower(s)&&shape(s)==='cross',advise:adviseBend,lower,shape,long:turns=>turns.filter(flat).length>6,
  keep:s=>rules.yellow.keep(s)

 },
 gold:{
  steps:[
   {how:'coach',example:{say:'sune',goes:1},help:[1]},
   {how:'coach',example:{say:'left',goes:1},help:[1]},
   {how:'coach',example:{count:2,goes:2},help:[1]},
   {how:'coach',example:{count:0,goes:2},help:[1]},
   {how:'own'}
  ],make:goldMake,
  // One yellow corner first. After that it could be any.
  fresh:(more,random=Math.random)=>goldMake(more?{}:{goes:1},random),
  passed:(start,s)=>topped(s),advise:adviseGold,long:twisted,
  keep:s=>new Set(points.flatMap((p,k)=>p[1]<=0||centre(p)===k||s[k]===Yellow?[k]:[]))
 },
 last:{
  steps:[
   {how:'coach',example:{say:'corners',same:true,goes:1,goal:1},help:[1]},
   {how:'coach',example:{say:'corners',same:false,goal:1},help:[1]},
   {how:'coach',example:{say:'round',goes:1},help:[1]},
   {how:'coach',example:{say:'over',goes:1},help:[1]},
   {how:'own'}
  ],make:lastMake,
  // Corners in place first, so there are only edges to do. After that it could be anything.
  fresh:(more,random=Math.random)=>lastMake(more?{}:{same:true},random),
  passed:(start,s,goal)=>goal===1?topped(s)&&spun(s,lined)!==undefined:all(s),advise:adviseLast,long:twisted,keep:whole
 },
 // The white layer and the middle layer at once. There are over a hundred places the two could be, so there's nothing to remember, only what to look for.
 pair:{
  steps:[
   {how:'coach',example:{say:'in',together:true,turns:4},help:[1]},
   {how:'coach',example:{say:'in',together:false,turns:4},help:[1]},
   {how:'coach',example:{say:'join'},help:[1]},
   {how:'coach',example:{say:'out',stuck:'corner'},help:[1]},
   {how:'coach',example:{left:2},help:[1]},
   {how:'own'}
  ],make:pairMake,
  // Two to go first. After that only the cross is there.
  fresh:(more,random=Math.random)=>pairMake({left:more?4:2},random),
  passed:(start,s)=>cross(s)&&pairsIn(s)===4,advise:advisePair,cross,pairs:pairsIn,
  // A corner that went in without its edge was done the long way. Most of them have to go in together.
  long(turns,start){
   const alone=s=>new Set(cross(s)?[0,1,2,3].filter(k=>below[k].every(n=>right(s,n))&&!pairIn(s,k)).map(k=>name(s,below[k])):[]),was=alone(start),seen=new Set();let s=start;
   for(const m of quarters(turns)){s=turn(s,m);for(const c of alone(s))if(!was.has(c))seen.add(c)}
   return seen.size*2>4-pairsIn(start)
  },
  keep:s=>{const gold=new Set([...above,...below,...edges].filter(at=>at.some(k=>s[k]===Yellow)).flat());return new Set(points.flatMap((_,k)=>gold.has(k)?[]:[k]))}
 },
 // Not a pattern to learn but a way of looking, so there's a piece at a time with help and then whole crosses.
 straight:{
  steps:[
   {how:'coach',example:{left:1,turns:1},help:[1]},
   {how:'coach',example:{left:1,turns:2},help:[1]},
   {how:'coach',example:{left:2},help:[1]},
   {how:'coach',example:{left:4},help:[1]},
   {how:'own'}
  ],make:straightMake,fresh:(more,random=Math.random)=>straightMake({left:4},random),
  passed:(start,s)=>cross(s),advise:adviseStraight,keep:whites,left:straightLeft,
  // Four petals round the yellow centre is the daisy.
  long:(turns,start)=>{let s=start;return turns.some(m=>petals(s=turn(s,m))===4)}
 },facing:{
  steps:[
   {how:'follow',example:{goes:5},path:Backwards,help:[1]},
   {how:'coach',example:{goes:5,top:1},help:[1]},
   {how:'coach',example:{goes:1,top:3},help:[1]},
   {how:'coach',example:{goes:5,slot:1,top:2},help:[1]},
   {how:'own'}
  ],make,cross,placed,keep,gapOf,passed,advise:adviseFacing,long:turns=>turns.filter(flat).length>4,
  fresh(more,random=Math.random){
   const pick=n=>Math.floor(random()*n);
   for(;;){const e=make({slot:pick(4),goes:more&&pick(2)?1:5,top:pick(4)},random);if(cross(e.start)&&!placed(e.start).includes(e.target))return e}
  }
 },
 corner:{
  steps:[
   {how:'follow',example:{goes:1},path:Righty,help:[1]},
   {how:'follow',example:{goes:3},path:[...Righty,...Righty,...Righty],size:4,help:[1]},
   {how:'coach',example:{goes:1,top:1},help:[1]},
   {how:'coach',example:{goes:1,slot:3,top:0},help:[1]},
   {how:'coach',example:{goes:2},help:[1]},
   {how:'own'}
  ],make,fresh,passed,cross,placed,advise,keep,gapOf}};
 // A hint can come between the two presses of a half turn. Finish what was started, rather than finding another way from there.
 for(const [name,rule] of Object.entries(rules)){
  if(!rule.steps||name==='corner')continue;
  const plain=rule.advise;
  rule.advise=(s,start,goal,turns=[])=>{
   const last=turns.at(-1);
   if(last?.length===1||last==="F'"){
    const a=plain(turn(s,undo(last)),start,goal,turns.slice(0,-1)),from=a.from===undefined&&a.moves[0]===last[0]+'2'&&turn(points.map((_,n)=>n),last);
    if(from)return {...a,ring:a.ring?.map(n=>from.indexOf(n)),half:true,moves:[last,...a.moves.slice(1)]}
   }
   return plain(s,start,goal,turns)
  }
 }
 return rules
}
root.CubeLearn={clean,merge,standing,stages,rating,rate,lessons,Righty,Lefty,Sune,Niklas,Backwards,LeftSune,Finish}
})(typeof window==='undefined'?globalThis:window);
