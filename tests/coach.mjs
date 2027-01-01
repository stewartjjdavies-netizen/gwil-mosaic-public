// The coach's rules, on whole solves done the way the lessons teach, with and without the quicker ways. Run: node tests/coach.mjs
import assert from 'node:assert/strict';
import '../cube-check.js';import '../learn.js';import '../coach.js';
const {CubeCheck:C,CubeLearn:L,CubeCoach:K}=globalThis;
// The lessons' own cube: stickers are points in space, and a turn is a rotation of the ones in that layer.
const points=[];for(let x=-2;x<=2;x++)for(let y=-2;y<=2;y++)for(let z=-2;z<=2;z++)if([x,y,z].filter(v=>Math.abs(v)===2).length===1)points.push([x,y,z]);
const at=new Map(points.map((p,i)=>[p.join(),i])),spin={x:([x,y,z])=>[x,z,-y],y:([x,y,z])=>[-z,y,x],z:([x,y,z])=>[y,-x,z]};
const layer={R:['x',p=>p[0]>0,1],L:['x',p=>p[0]<0,3],U:['y',p=>p[1]>0,1],D:['y',p=>p[1]<0,3],F:['z',p=>p[2]>0,1],B:['z',p=>p[2]<0,3],x:['x',()=>true,1],y:['y',()=>true,1],z:['z',()=>true,1]};
function turn(s,m){const [axis,on,n]=layer[m[0]],times=n*(m.endsWith("'")?3:m.endsWith('2')?2:1)%4;for(let k=times;k--;){const out=s.slice();points.forEach((p,i)=>{if(on(p))out[at.get(spin[axis](p).join())]=s[i]});s=out}return s}
const solved=points.map(p=>{const k=p.findIndex(v=>Math.abs(v)===2);return ['RO','WY','GB'][k][+(p[k]<0)]}),rules=L.lessons({points,turn,solved}),own=rules.own;
let seed=7;const random=()=>(seed=seed*16807%2147483647)/2147483647,pick=l=>l[random()*l.length|0],mix=n=>Array.from({length:n},()=>pick([...'URFDLB'])+pick(['',"'",'2']));
// Turning the whole cube changes which centre each letter means. The coach is given turns named by their centre, as the game keeps them.
const after={x:{U:'F',F:'D',D:'B',B:'U'},y:{F:'R',R:'B',B:'L',L:'F'},z:{U:'L',R:'U',D:'R',L:'D'}};
const byCentre=moves=>{let now=Object.fromEntries([...'URFDLB'].map(f=>[f,f]));const out=[];for(const m of moves){if(!'xyz'.includes(m[0])){out.push(now[m[0]]+m.slice(1));continue}for(let n=m.endsWith("'")?3:m.endsWith('2')?2:1;n--;){const was=now;now={...was};for(const [to,from] of Object.entries(after[m[0]]))now[to]=was[from]}}return out};
// Solve a mixed cube with the lessons, using the quicker ways named in `quick`.
function solve(path,quick={}){
 let s=path.reduce(turn,solved);const out=[],did=m=>{s=turn(s,m);out.push(m)};
 for(let k=0;k<9;k++){const m=own.upright(s);if(m)did(m);const skill=own.stage(s);if(!skill)break;const start=s;
  const whole=skill==='daisy'&&quick.daisy?rules.straight:skill==='corner'&&quick.pair?rules.pair:['edges','place','twist'].includes(skill)&&quick.sunny?rules.gold.passed(s,s)?rules.last:rules.gold:null;if(whole){const past=[];while(!whole.passed(start,s))for(const m of whole.advise(s,start,4,past).moves){did(m);past.push(m)}continue}
  while(!own.done(skill,s)){let a=skill==='daisy'&&quick.feet?own.daisy(s):quick[skill]&&rules[quick[skill]].advise(s,start,4,[]);if(!a?.moves?.length)a=rules[skill].advise(s,start,4);assert(a.moves.length);const all=a.say==='righty'?Array(a.goes).fill(a.moves).flat():a.moves; // see the same corner through
   for(const m of all){did(m);if(own.done(skill,s))break}assert(out.length<900,skill+' never ends')}}
 return byCentre(out)
}
const cube=path=>C.replay(C.solved,path),halves=ms=>{const out=[];for(const m of ms)if(out.at(-1)===m&&m.length===1){out.pop();out.push(m+'2')}else out.push(m);return out};
const tally=(quick,count=120,change=ms=>ms)=>{let read=0,daisy=0,paired=0,twisted=0;const sum={facing:[0,0],bend:[0,0],finish:[0,0]};for(let n=0;n<count;n++){const path=mix(25),turns=change(solve(path,quick)),v=K.look(cube(path),turns);assert(C.solves(cube(path),turns));if(!v)continue;read++;assert.equal(v.colour,'U');daisy+=v.daisy;paired+=v.paired;twisted+=v.twisted;for(const k in sum)v.chances[k].forEach((n,i)=>sum[k][i]+=n)}return {read,daisy,paired,twisted,sum}};
const tests={
 'a cross is only called direct when it was seen to be, even with an edge in place before the daisy':()=>{
  // ChatGPT's three: the game's own daisy, finished with three petals because the fourth edge was in already.
  const was=seed;seed=7;const paths=Array.from({length:50},()=>mix(25)),notes=[3,20,49].map(n=>K.look(cube(paths[n]),solve(paths[n],{feet:true})));seed=was;
  for(const v of notes){assert.equal(v.daisy,true);assert.equal(v.direct,false)}
  const seen=K.noticed(notes.reduce((a,b)=>K.note(a,b),[])).find(v=>v.k==='straight');assert.deepEqual([seen.quick,seen.n,seen.of],[false,3,3]);
  const count=quick=>{const n={daisy:0,direct:0,unsure:0};for(let i=0;i<120;i++){const path=mix(25),v=K.look(cube(path),solve(path,quick));if(v)n[v.daisy?'daisy':v.direct?'direct':'unsure']++}return n};
  for(const quick of [{},{feet:true}]){const n=count(quick);console.log('  ',JSON.stringify(n));assert.equal(n.direct,0,'a daisy called direct');assert(n.daisy>90)}
  const n=count({daisy:'straight'});console.log('  ',JSON.stringify(n));assert(n.daisy<3);assert(n.direct>90);
  // Notes kept before this only said there was no daisy, which proves nothing.
  const none=[0,0],old=Array(3).fill({facing:none,bend:none,finish:none,daisy:false,paired:true});assert(!K.noticed(old).some(v=>v.k==='straight'));assert.equal(K.suggest(old),'')},
 'a solve the beginner’s way is recognised, and each quicker way is a chance missed':()=>{const {read,daisy,paired,twisted,sum}=tally({});console.log('  ',read,daisy,paired,JSON.stringify(sum));
  assert(read>114);assert(daisy>read*.85);assert(paired<read*.1,'corners first, then edges');assert(twisted>read*.9,'and the last corners twisted: '+twisted);for(const k in sum){assert(sum[k][0]>(k==='finish'?3:30),k);assert.equal(sum[k][1],0,k+' was never used')}},
 'the same solves with the quicker ways are chances taken':()=>{const {read,daisy,sum}=tally({daisy:'straight',corner:'facing',yellow:'bend',place:'finish'});console.log('  ',read,JSON.stringify(sum));assert(read>114);assert(daisy<=read*.02,'three petals by chance, once in a long while: '+daisy);for(const k in sum){assert(sum[k][1]>(k==='finish'?1:30),k);assert.equal(sum[k][0],0,k+' was never missed')}},
 'a last layer without the twisting is noticed':()=>{const {read,twisted}=tally({sunny:true},60);console.log('  ',read,twisted);assert(read>52);assert.equal(twisted,0)},
 'corners and edges put in together are noticed':()=>{const {read,paired}=tally({pair:true},60);console.log('  ',read,paired);assert(read>52);assert(paired>read*.9)},
 'only the sequences Learn teaches count, and any other way or a slip says nothing untrue':()=>{
  const back=ms=>ms.toReversed().map(m=>m.endsWith('2')?m:m[1]?m[0]:m+"'"),layers=c=>c.slice(0,9)==='U'.repeat(9)&&[...'RF'].every(f=>c.slice(9*'URF'.indexOf(f)).startsWith(f.repeat(6)))&&[...'LB'].every(f=>c.slice(9*'URFDLB'.indexOf(f)).startsWith(f.repeat(6)));
  // White is underneath in these, so U is the first layer and D is yellow. Each solve does two layers as the lessons do, then ends with `end`.
  const ends=(end,with_=end)=>Array.from({length:3},()=>{const path=mix(25),all=solve(path);let c=cube(path),k=0;while(!layers(c))c=C.replay(c,[all[k++]]);const first=all.slice(0,k),from=C.replay(C.solved,[...back(end),...back(first)]);const v=K.look(from,[...first,...with_]);assert(v);return v}),said=v=>JSON.stringify(v.map(x=>x.chances.bend));
  const quick="F D L D' L' F'".split(' '),slow="F L D L' D' F'".split(' '),one="R D R' D' R' B R2 D R' D' B'".split(' '),flat="R2 U R' D2 R U' R' D2 R'".split(' '),none='[[0,0],[0,0],[0,0]]';
  let v=ends(one);assert.equal(said(v),none,'one sequence of their own');assert.equal(K.suggest(v.reduce((a,b)=>K.note(a,b),[]),k=>['facing','straight','pair'].includes(k)),'');
  assert.equal(said(ends(quick)),'[[0,1],[0,1],[0,1]]');assert.equal(said(ends(quick,['R',"R'","B'",'B',...quick])),'[[0,1],[0,1],[0,1]]','slips put right first');
  assert.equal(said(ends(quick,['F','D',"D'",...quick.slice(1)])),none,'a slip in the middle');assert.equal(said(ends([...slow,...slow])),'[[1,0],[1,0],[1,0]]');
  // Nor is a slip with the first layer in a solve that doesn't twist.
  for(let n=0;n<3;n++){const path=mix(25),all=solve(path,{sunny:true});let c=cube(path),k=0;while(!layers(c))c=C.replay(c,[all[k++]]);for(const slip of [[],['U',"U'"],['U','U2','U']]){const v=K.look(cube(path),[...all.slice(0,k),...slip,...all.slice(k)]);assert.equal(v?.twisted,false,'slip '+slip)}}
  // This turns the first layer, but it isn't twisting the corners one by one.
  assert(ends(flat).every(v=>v.twisted===false),'a sequence that borrows the first layer')},
 'half turns read the same as two quarter turns':()=>{seed=99;const a=tally({},40);seed=99;const b=tally({},40,halves);assert.deepEqual(a,b)},
 'a solve that isn’t in layers, isn’t finished or is hardly mixed says nothing':()=>{
  for(let n=0;n<60;n++){const path=mix(25),back=path.toReversed().map(m=>m.endsWith('2')?m:m.length===2?m[0]:m+"'");assert.equal(K.look(cube(path),back),null)}
  const path=mix(25);assert.equal(K.look(cube(path),solve(path).slice(0,-1)),null);assert.equal(K.look(cube(['R']),["R'"]),null)},
 'a tip needs three misses, isn’t given for something they know or have just used, and only the last twelve count':()=>{
  const v=(facing,bend=[0,0],finish=[0,0],daisy=false,paired=true)=>({daisy,direct:!daisy,paired,chances:{facing,bend,finish}}),run=(...l)=>l.reduce((a,b)=>K.note(a,b),[]);
  assert.equal(K.suggest(run(v([1,0]),v([1,0]))),'');assert.equal(K.suggest(run(v([1,0]),v([0,0]),v([2,0]),v([1,0]))),'facing');
  assert.equal(K.suggest(run(v([1,0]),v([1,0]),v([1,0]),v([0,1]))),'');assert.equal(K.suggest(run(v([1,0]),v([1,0]),v([1,0])),k=>k==='facing'),'');
  assert.equal(K.suggest(run(v([1,0]),v([1,0],[1,0]),v([1,0],[1,0]),v([0,0],[1,0]),v([0,0],[1,0]))),'bend');
  const d=n=>v([n,0],[0,0],[0,0],true,false);assert.equal(K.suggest(run(d(0),d(0),d(0))),'straight');assert.equal(K.suggest(run(d(0),d(0),d(1),d(1),d(1))),'facing','the daisy waits its turn');
  const none=[0,0],know=(...l)=>k=>l.includes(k);assert.equal(K.suggest(run(d(0),d(0),d(0)),know('straight')),'pair');assert.equal(K.suggest(run(d(0),d(0),d(0)),know('straight','pair')),'');assert.equal(K.suggest(run(d(0),d(0),d(0),v(none,none,none,false,true))),'','they’ve just done both');
  const t=(...l)=>run(...l.map(twisted=>({...v(none),twisted})));assert.equal(K.suggest(t(true,true,true)),'gold');assert.equal(K.suggest(t(true,true,true),know('gold')),'last');assert.equal(K.suggest(t(true,true,true,false)),'');
  // Notes from before these lessons say what they said, and nothing about the last layer.
  assert.equal(K.suggest(Array(5).fill({facing:none,bend:none,finish:none,daisy:false,paired:true})),'');
  assert.equal(K.suggest(Array(3).fill({facing:none,bend:none,finish:none,daisy:true,paired:false})),'straight');
  assert.equal(run(...Array(30).fill(v([1,0]))).length,12);assert.deepEqual(K.clean('x'),[]);assert.deepEqual(K.clean([null,{facing:[1]},{facing:[-1,0],bend:[0,0],finish:[0,0]}]),[]);assert.deepEqual(K.note([],null),[])}
};
let bad=0;for(const [name,run] of Object.entries(tests)){if(process.env.ONLY&&!name.includes(process.env.ONLY))continue;try{run();console.log('ok '+name)}catch(e){bad++;console.log('FAILED '+name+' | '+e.message.slice(0,400))}}
if(bad){console.log(bad+' failed');process.exit(1)}console.log('all passed');
