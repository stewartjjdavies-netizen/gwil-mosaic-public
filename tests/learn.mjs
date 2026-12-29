// The lesson rules and the progress sums, checked against a cube written separately from the game's.
import assert from 'node:assert/strict';
import '../learn.js';
const {CubeLearn:L}=globalThis;
// Stickers are points in space. A turn is a rotation of the ones in that layer.
const points=[];for(let x=-2;x<=2;x++)for(let y=-2;y<=2;y++)for(let z=-2;z<=2;z++)if([x,y,z].filter(v=>Math.abs(v)===2).length===1)points.push([x,y,z]);
const at=new Map(points.map((p,i)=>[p.join(),i])),spin={x:([x,y,z])=>[x,z,-y],y:([x,y,z])=>[-z,y,x],z:([x,y,z])=>[y,-x,z]};
const layer={R:['x',p=>p[0]>0,1],L:['x',p=>p[0]<0,3],U:['y',p=>p[1]>0,1],D:['y',p=>p[1]<0,3],F:['z',p=>p[2]>0,1],B:['z',p=>p[2]<0,3],x:['x',()=>true,1],y:['y',()=>true,1],z:['z',()=>true,1]};
function turn(s,m){const [axis,on,n]=layer[m[0]],times=n*(m.endsWith("'")?3:m.endsWith('2')?2:1)%4;for(let k=times;k--;){const out=s.slice();points.forEach((p,i)=>{if(on(p))out[at.get(spin[axis](p).join())]=s[i]});s=out}return s}
const go=(s,moves)=>moves.reduce(turn,s),solved=points.map(p=>{const k=p.findIndex(v=>Math.abs(v)===2);return ['RO','WY','GB'][k][+(p[k]<0)]});
const {corner:c}=L.lessons({points,turn,solved}),R4=L.Righty,Y=["","y","y2","y'"];
let seed=7;const random=()=>(seed=seed*16807%2147483647)/2147483647;
// The marking, written again from scratch: look at the pieces themselves.
const near=(p,v)=>p.every((n,k)=>Math.sign(n)===v[k]),colour=(s,...p)=>s[at.get(p.join())];
const piece=(s,...v)=>points.map((p,i)=>near(p,v)?s[i]:'').join(''),face=(s,p)=>{const k=p.findIndex(v=>Math.abs(v)===2),q=[0,0,0];q[k]=p[k];return colour(s,...q)};
const home=(s,...v)=>points.every((p,i)=>!near(p,v)||s[i]===face(s,p));
const cross=s=>colour(s,0,-2,0)==='W'&&[[1,0],[-1,0],[0,1],[0,-1]].every(([x,z])=>home(s,x,-1,z));
const bottoms=[[1,1],[1,-1],[-1,-1],[-1,1]],corners=s=>bottoms.filter(([x,z])=>home(s,x,-1,z)).map(([x,z])=>[...piece(s,x,-1,z)].sort().join(''));
// A legal cube: the right pieces, once each. (Every example is made by turning a solved one, so it can always be solved.)
const pieces=s=>[-1,0,1].flatMap(x=>[-1,0,1].flatMap(y=>[-1,0,1].map(z=>[...piece(s,x,y,z)].sort().join('')))).sort().join();
const good=(a,b)=>cross(b)&&corners(b).length>corners(a).length&&corners(a).every(k=>corners(b).includes(k));
// Follow the lesson's own advice to the end.
function follow(start){
 let s=start,said=[],n=0;
 while(!c.passed(start,s)){const a=c.advise(s);assert(!['broken','done'].includes(a.say),a.say);assert(n++<14,'goes round in circles');said.push(a);s=go(s,a.moves)}
 assert(good(start,s));return said
}
const tests={
 'yellow is on top, white underneath, red on the right, blue in front':()=>{const {start}=c.make({goes:1},random);assert.equal(colour(start,0,2,0)+colour(start,0,-2,0)+colour(start,2,0,0)+colour(start,0,0,2),'YWRB')},
 'Righty needs one, three or five goes, and says so correctly':()=>{
  for(const goes of [1,3,5])for(let n=30;n--;){const {start}=c.make({goes},random);assert.equal(c.advise(start).goes,goes);let s=start;for(let k=1;k<=goes;k++){assert(!good(start,s));s=go(s,R4)}assert(good(start,s));assert.equal(corners(s).length,4)}},
 'every example starts with a whole cross and a white corner to put in':()=>{
  for(let n=1500;n--;){const {start,target}=c.fresh(n%2,random);assert(cross(start));assert(!corners(start).includes(target));assert.equal(pieces(start),pieces(go(solved,['x2'])));assert(corners(start).length>=2)}},
 'the advice always works, from any example and any way of holding it':()=>{
  const seen=new Set();for(let n=1500;n--;){let {start}=c.fresh(n%3,random);const y=Y[n%4];if(y)start=turn(start,y);for(const a of follow(start))seen.add(a.say)}
  assert.deepEqual([...seen].sort(),['hold','holdStuck','lift','line','righty'])},
 'mixed examples include corners stuck in the bottom, plain ones never do':()=>{
  let stuck=0;for(let n=600;n--;){if(c.advise(c.fresh(true,random).start).say.match(/lift|holdStuck/))stuck++;assert(!c.advise(c.fresh(false,random).start).say.match(/lift|holdStuck/))}assert(stuck>150)},
 'marking agrees with a second opinion through 40,000 random turns':()=>{
  let yes=0;for(let n=400;n--;){const {start}=c.fresh(true,random);let s=start;for(let k=100;k--;){s=random()<.4?go(s,R4):turn(s,'RLUDFBy'[Math.floor(random()*7)]+["","'","2"][Math.floor(random()*3)]);assert.equal(c.cross(s),cross(s));assert.equal(c.passed(start,s),good(start,s));if(k%25===0)s=start;}let end=start;for(const a of follow(start))end=go(end,a.moves);yes+=good(start,end)}assert.equal(yes,400)},
 'other ways of putting the corner in count too':()=>{const {start}=c.make({goes:5},random);assert(c.passed(start,go(start,['U','R',"U'","R'"])));const one=c.make({goes:1},random).start;assert(c.passed(one,go(one,['R','U',"R'"])))},
 'knocking out a finished corner or the cross never counts':()=>{const {start}=c.make({goes:1},random);assert(!c.passed(start,go(start,[...R4,'D'])));assert(!c.passed(start,go(start,[...R4,'y',...R4])))},
 'greying out keeps only what matters':()=>{for(let n=200;n--;){const {start,target}=c.fresh(true,random),on=c.keep(start,target);assert.equal(on.size,6+8+3*corners(start).length+3)}},
 'progress: New, Followed, From memory, Remembered':()=>{
  const day=20000,log=(rows)=>Object.fromEntries(rows.map(([kind,ok,d,on='screen'],i)=>['aaaaaa'+i,{skill:'corner',kind,on,ok,day:day+d,at:(day+d)*86400000+i}])),st=(best,rows,d)=>L.standing({best:best&&{corner:best},log:log(rows)},'corner',day+d);
  assert.equal(st(null,[],0).level,'New');assert.equal(st({step:5,kept:0},[],0).level,'Followed');
  const m={step:6,kept:0,memory:day};assert.equal(st(m,[],0).level,'From memory');assert(!st(m,[],0).due);assert(st(m,[],1).due);
  assert.equal(st(m,[['r',true,1]],1).level,'Remembered');assert.equal(st(m,[['r',true,1]],1).next,day+3);assert.equal(st(m,[['r',true,1],['r',true,3]],3).next,day+6);assert.equal(st(m,[['r',true,1],['r',true,3],['r',true,6]],9).next,null);
  // One late visit is one check. Two on the same day are still one. Too early doesn't count.
  assert.equal(st(m,[['r',true,30]],30).kept,1);assert.equal(st(m,[['r',true,1],['r',true,1]],1).kept,1);assert.equal(st(m,[['r',true,0]],0).kept,0);assert.equal(st(m,[['r',true,1],['r',true,2]],2).kept,1);
  // Forgetting brings the next check forward and takes nothing away.
  const lost=st({...m,kept:2},[['r',true,1],['r',true,3],['r',false,6]],6);assert.equal(lost.level,'Remembered');assert.equal(lost.kept,2);assert.equal(lost.next,day+7);
  assert.equal(st(m,[['r',true,1],['r',true,3],['r',false,6],['r',true,7]],7).next,day+10);
  // A clock that was a year ahead holds nothing up once it's right, and costs nothing earned.
  const ahead=st({...m,kept:1},[['r',true,265]],2);assert(ahead.due);assert.equal(ahead.kept,1);assert.equal(st({...m,memory:day+265},[],2).next,day+3);assert.equal(st(m,[['r',true,1],['r',false,1]],1).kept,0);
  // Practice on a real cube is the player's own word, so it never moves the on-screen level.
  const cube=st(null,[['o',true,0,'cube']],0);assert.equal(cube.level,'New');assert.equal(cube.cube,'done');assert.equal(st(null,[['o',false,0,'cube']],0).cube,'tried')},
 'saves combine in any order, any number of times':()=>{
  const v=(kind,ok,day,at)=>({skill:'corner',kind,on:'screen',ok,day,at}),a={best:{corner:{step:6,memory:100,kept:1}},log:{pass001:v('r',true,103,5),share01:v('g',true,99,1)}},b={best:{corner:{step:3,memory:101,kept:0}},log:{miss001:v('r',false,103,6),share01:v('g',true,99,1)}};
  const ab=L.merge(a,b),ba=L.merge(b,a);assert.deepEqual(ab.best,ba.best);assert.deepEqual(new Set(Object.keys(ab.log)),new Set(['pass001','share01','miss001']));assert.deepEqual(L.merge(ab,ba),ab);assert.deepEqual(L.merge(ab,a).log,ab.log);assert.deepEqual(ab.best.corner,{step:6,kept:1,memory:100});
  // The tab that saw a pass can't hide the other one's miss.
  assert(L.standing(ab,'corner',104).due);assert.equal(L.standing(ab,'corner',104).kept,1)},
 'damaged progress loses only itself':()=>{
  const ok={skill:'corner',kind:'o',on:'screen',ok:true,day:5,at:9};
  for(const bad of [null,1,'x',[],{best:3,log:[]},{best:{corner:null},log:{abcdef:null}}])assert.deepEqual(L.clean(bad),{best:{},log:{}});
  assert.deepEqual(L.clean({best:{corner:{step:-1,memory:'x',kept:9},__proto__:1},log:{abcdef:ok,'BAD ID':ok,abcdeg:{...ok,day:1.5},abcdeh:{...ok,ok:'yes'}}}),{best:{corner:{step:0,kept:0}},log:{abcdef:ok}});
  const many=Object.fromEntries(Array.from({length:900},(_,i)=>['row'+String(i).padStart(5,'0'),{...ok,at:i}]));assert.equal(Object.keys(L.clean({log:many}).log).length,400);assert(L.clean({log:many}).log.row00899)}
};
let bad=0;for(const [name,run] of Object.entries(tests))try{run();console.log('ok '+name)}catch(e){bad++;console.log('FAIL '+name+' | '+(e.stack||e).slice(0,400))}
console.log(bad?bad+' failed':Object.keys(tests).length+' passed');process.exit(bad?1:0);
