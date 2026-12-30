// The lesson rules and the progress sums, checked against a cube written separately from the game's.
// It can be shared out: PART=1/2 and PART=2/2 between them run everything.
import assert from 'node:assert/strict';
import '../learn.js';
const {CubeLearn:L}=globalThis;
// Stickers are points in space. A turn is a rotation of the ones in that layer.
const points=[];for(let x=-2;x<=2;x++)for(let y=-2;y<=2;y++)for(let z=-2;z<=2;z++)if([x,y,z].filter(v=>Math.abs(v)===2).length===1)points.push([x,y,z]);
const at=new Map(points.map((p,i)=>[p.join(),i])),spin={x:([x,y,z])=>[x,z,-y],y:([x,y,z])=>[-z,y,x],z:([x,y,z])=>[y,-x,z]};
const layer={R:['x',p=>p[0]>0,1],L:['x',p=>p[0]<0,3],U:['y',p=>p[1]>0,1],D:['y',p=>p[1]<0,3],F:['z',p=>p[2]>0,1],B:['z',p=>p[2]<0,3],x:['x',()=>true,1],y:['y',()=>true,1],z:['z',()=>true,1]};
function turn(s,m){const [axis,on,n]=layer[m[0]],times=n*(m.endsWith("'")?3:m.endsWith('2')?2:1)%4;for(let k=times;k--;){const out=s.slice();points.forEach((p,i)=>{if(on(p))out[at.get(spin[axis](p).join())]=s[i]});s=out}return s}
const go=(s,moves)=>moves.reduce(turn,s),solved=points.map(p=>{const k=p.findIndex(v=>Math.abs(v)===2);return ['RO','WY','GB'][k][+(p[k]<0)]});
L.lessons.all=L.lessons({points,turn,solved});const {corner:c,daisy:d,cross:x,middle:m,yellow:y,righty:r,lefty:l,sune:u,edges:g4,place:h4,niklas:n4,twist:w4}=L.lessons.all,R4=L.Righty,Y=["","y","y2","y'"];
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
// The daisy and the cross, marked from the pieces.
const tops=[[0,1],[1,0],[0,-1],[-1,0]],flower=s=>tops.filter(([x,z])=>colour(s,x,2,z)==='W').length,down=s=>tops.filter(([x,z])=>home(s,x,-1,z)).length;
const mixUp=()=>{let s=go(solved,['x2']);for(let n=40;n--;)s=turn(s,'RLUDFBy'[Math.floor(random()*7)]+["","'","2"][Math.floor(random()*3)]);return s};
const c0=(s,rules)=>L.lessons.all.chain(s,rules.advise);
function finish(rules,start,goal=4,most=60){
 let s=start,said=[],turns=0;
 while(!rules.passed(start,s,goal)){const a=rules.advise(s);assert(a.moves.length&&a.say!=='done');assert(turns++<most,'goes round in circles');said.push(a);const list=c0(s,rules);assert(list.length&&list.length<8);assert.equal(list[0].m[0],a.moves[0][0]);if(['find','up','under','low','high'].includes(a.say))assert(a.ring.length===2&&a.ring.some(k=>s[k]==='W'),'points at a white edge');assert(a.moves.every(m=>/^[RFUy]/.test(m)),'only the front, right and top');s=go(s,a.moves)}
 return {s,said,turns}
}
const tests={
 'daisy: the advice makes one from any mixed-up cube and never loses a petal':()=>{
  const seen=new Set();let longest=0;for(let n=4000;n--;){let s=mixUp(),k=flower(s);const r=finish(d,s);for(const a of r.said){seen.add(a.say);s=go(s,a.moves);assert(flower(s)>=k,'lost a petal');k=flower(s);}assert.equal(flower(s),4);assert.equal(colour(s,0,2,0),'Y');longest=Math.max(longest,r.turns)}
  assert.deepEqual([...seen].sort(),['find','high','low','room','under','up']);console.log('  longest daisy',longest)},
 'cross: the advice works from a daisy and from any mixed-up cube':()=>{
  const seen=new Set();let longest=0;for(let n=4000;n--;){const r=finish(x,mixUp());assert(cross(r.s));longest=Math.max(longest,r.turns);for(const a of r.said)seen.add(a.say)}
  for(let n=500;n--;){const {start}=x.fresh(false,random);assert.equal(flower(start),4);assert.equal(down(start),0);const r=finish(x,start,4,12);assert(r.said.every(a=>['match','drop','next'].includes(a.say)))}
  for(const k of ['match','drop','next'])assert(seen.has(k));console.log('  longest cross',longest)},
 'cross: stopping half way down is picked up, whichever way it was turned':()=>{
  for(let n=300;n--;){const {start}=x.make({goal:1},random);assert.equal(x.advise(start).say,'drop');for(const m of ['F',"F'"]){const half=turn(start,m),a=x.advise(half);assert.deepEqual([a.say,a.moves],['again',[m]]);assert(x.passed(start,turn(half,m),1))}}},
 'every led step has the turns it teaches, and yellow on top':()=>{
  const plans=rules=>rules.steps.filter(p=>p.how!=='own').map(p=>{const all=new Set();for(let n=200;n--;){const e=rules.make(p.example,random);assert.equal(colour(e.start,0,2,0)+colour(e.start,0,-2,0),'YW');assert.equal(pieces(e.start),pieces(go(solved,['x2'])));assert(!rules.passed(e.start,e.start,e.goal));if(p.path)assert(rules.passed(e.start,go(e.start,p.path),e.goal));all.add(finish(rules,e.start,e.goal).said.map(a=>a.say).join(' '))}return [...all]});
  assert.deepEqual(plans(d).slice(0,4),[['up'],['room up'],['under'],['low room up']]);const [a,b,g,h]=plans(x);assert.deepEqual([a,b],[['drop'],['match drop']]);assert(g.every(t=>/next/.test(t)&&/match/.test(t)),g.join());assert(h.every(t=>/^match drop/.test(t)&&t.split('drop').length===5),h.join())},
 'a chain is quarter turns that finish one piece, and its rings follow the piece':()=>{
  for(const rules of [d,x])for(let n=1500;n--;){let s=mixUp();if(rules.passed(s,s))continue;const score=s=>flower(s)+2*down(s),list=c0(s,rules),a=flower(s);
   for(const {m,a:say} of list){assert(/^[RFUy]'?$/.test(m));if(say.say==='next'){const [px,,pz]=points[say.ring[0]].map(Math.sign);assert(!home(s,px,-1,pz),'the side marked isn’t done yet')}else if(say.ring&&say.say!=='match'&&say.say!=='drop')assert(say.ring.some(k=>s[k]==='W'),say.say);s=turn(s,m)}
   if(list[0].m[0]==='y')assert.equal(new Set(list.map(v=>v.m[0])).size,1);else assert(rules===d?flower(s)===a+1:flower(s)>a||down(s)>0)}
  const {start}=x.make({goal:1},random);assert.deepEqual(c0(start,x).map(v=>v.m),['F','F'])},
 'the pictures on the Learn pages can always be drawn, whatever the random numbers':()=>{for(const rules of [d,x,r,c,l,m,y,u,g4,h4,n4,w4])for(const v of [0,.3,.5,.99]){const e=rules.make(rules.steps[0].example,()=>v);assert(!rules.passed(e.start,e.start,e.goal))}
  for(const v of [0,.3,.5,.99])for(const shape of ['line','bend','dot'])assert.equal(y.shape(y.make({shape},()=>v).start),shape)},
 'the beginner lessons have full help on every led step':()=>{for(const rules of [d,x,r,c,l,m,y,u,g4,h4,n4,w4])for(const plan of rules.steps)if(plan.how!=='own')assert.deepEqual(plan.help,[1])},
 'Righty and Lefty: four turns each, mirrored, and six bring the cube back':()=>{
  assert.deepEqual(L.Lefty,L.Righty.map(m=>({R:"L'","R'":'L',U:"U'","U'":'U'})[m]));
  for(const [rules,turns] of [[r,L.Righty],[l,L.Lefty]]){
   for(const plan of rules.steps){if(plan.how==='own')continue;const e=rules.make(plan.example);let s=e.start;plan.path.forEach((t,k)=>{assert(!rules.passed(e.start,s,e.goal));const a=rules.advise(s,e.start,e.goal);assert.equal(a.moves[0],t);assert.equal(a.from,k%4);s=turn(s,t)});assert(rules.passed(e.start,s,e.goal))}
   const third=rules.steps[2],e=rules.make(third.example);assert.equal(go(e.start,third.path).join(),go(solved,['x2']).join(),'solved again');
   const own=rules.fresh(true);assert.equal(own.goal,3);let s=go(own.start,turns);assert(!rules.passed(own.start,s,3));assert.equal(rules.advise(turn(s,'F'),own.start,3).say,'lost');assert(rules.passed(own.start,go(s,[...turns,...turns]),3));
   assert(!rules.passed(own.start,go(own.start,rules===r?L.Lefty:L.Righty),1))}},
 'Sune: seven moves, six bring the cube back, and the half turn can go either way':()=>{
  const ready=go(solved,['x2']),six=n=>go(ready,Array(n).fill(L.Sune).flat());assert.equal(L.Sune.join(' '),"R U R' U R U U R'");for(let n=1;n<6;n++)assert.notEqual(six(n).join(),ready.join());assert.equal(six(6).join(),ready.join());
  for(const plan of u.steps){if(plan.how==='own')continue;const e=u.make(plan.example);let s=e.start;plan.path.forEach((t,k)=>{assert(!u.passed(e.start,s,e.goal));const a=u.advise(s,e.start,e.goal,plan.path.slice(0,k));assert.equal(a.moves[0],t);assert.equal(a.from,k%8);s=turn(s,t)});assert(u.passed(e.start,s,e.goal))}
  const e=u.make(u.steps[2].example);assert.equal(go(e.start,u.steps[2].path).join(),ready.join(),'solved again');
  assert.equal(u.fresh(false).goal,1);const own=u.fresh(true);assert.equal(own.goal,2);
  for(const before of [[],L.Sune]){const half=go(own.start,[...before,'R','U',"R'",'U','R',"U'"]),a=u.advise(half,own.start,2,[...before,'R','U',"R'",'U','R',"U'"]);assert.deepEqual([a.say,a.from,a.moves.join(' ')],['pattern',6,"U' R'"]);assert.equal(go(half,a.moves).join(),go(own.start,[...before,...L.Sune]).join())}
  assert.equal(u.advise(turn(own.start,"U'"),own.start,2).say,'lost')},
 'match the edges: works from any yellow cross, in at most two Sunes, and spoils nothing':()=>{
  const two=s=>cross(s)&&corners(s).length===4&&bottoms.every(([x,z])=>home(s,x,0,z)),gold=s=>tops.every(([x,z])=>colour(s,x,2,z)==='Y'),match=s=>tops.filter(([x,z])=>colour(s,2*x,1,2*z)===colour(s,2*x,0,2*z)),seen=new Set(),orders=new Set();
  for(let n=2500;n--;){
   // Any order of the yellow edges, with the corners however they fall.
   let s=go(solved,['x2']);for(let k=9;k--;)s=go(s,[['y'],['U'],L.Sune,["R'","U'",'R',"U'","R'",'U2','R']][Math.floor(random()*4)]);assert(two(s)&&gold(s));orders.add(tops.map(([x,z])=>colour(s,2*x,1,2*z)).join('')+colour(s,0,0,2));
   let sunes=0,steps=0;while(!g4.passed(s,s)){const a=g4.advise(s);seen.add(a.say);assert(steps++<10,'goes round in circles');
    if(a.say==='match')assert(match(go(s,a.moves)).length===(a.all?4:2));
    if(a.say==='sune')assert.deepEqual(match(s),[[1,0],[0,-1]],'on the right and at the back');
    if(a.say==='across'){const [p,q]=match(s);assert(p[0]===-q[0]&&p[1]===-q[1])}
    if(a.from===0){sunes++;let t=s;a.moves.slice(0,-1).forEach((v,k)=>{t=turn(t,v);if(two(t)&&gold(t))return;const b=g4.advise(t,s,4,a.moves.slice(0,k+1));assert.equal(b.say,a.say);assert.equal(b.from,k+1);assert.deepEqual(b.moves,a.moves.slice(k+1))})}
    s=go(s,a.moves);assert(two(s)&&gold(s),a.say);if(a.say==='sune')assert.equal(match(s).length,4)}
   assert(sunes<=2);assert.equal(match(s).length,4)}
  assert.deepEqual([...seen].sort(),['across','hold','match','sune']);assert.equal(orders.size,96,'every order, held every way')},
 'match the edges: a half-finished Sune is always picked up, from any side and either way round':()=>{
  for(let n=300;n--;){const {start}=g4.fresh(true,random);for(const seq of [L.Sune,['R','U',"R'",'U','R',"U'","U'","R'"]])for(let k=1;k<8;k++){let s=go(start,seq.slice(0,k)),steps=0;while(!g4.passed(s,s)){const a=g4.advise(s);assert(a.moves.length,a.say+' after '+k);assert(steps++<12);s=go(s,a.moves)}}}},
 'match the edges: every step starts as it says, and marking agrees with a second opinion':()=>{
  const says=plan=>{const all=new Set();for(let n=80;n--;){const e=g4.make(plan.example,random);if(plan.path)assert(g4.passed(e.start,go(e.start,plan.path)));let s=e.start;const said=[];while(!g4.passed(s,s)){const a=g4.advise(s);said.push(a.say);s=go(s,a.moves)}all.add(said.join(' '))}return [...all]};
  const [a,b,g,h]=g4.steps.filter(p=>p.how!=='own').map(says);assert.deepEqual(a,['sune']);assert.deepEqual(b,['match sune']);assert(g.every(t=>/^match hold sune$/.test(t)),g.join(' | '));assert(h.every(t=>/^across .*sune$/.test(t)),h.join(' | '));
  let across=0;for(let n=300;n--;){const go1=k=>{let s=g4.fresh(k,random).start;assert(!g4.passed(s,s));while(['match','hold'].includes(g4.advise(s).say))s=go(s,g4.advise(s).moves);return g4.advise(s).say};assert.equal(go1(false),'sune');across+=go1(true)==='across'}assert(across>90&&across<210);
  for(let n=3000;n--;){let s=g4.fresh(true,random).start;if(n%2)while(!g4.passed(s,s))s=go(s,g4.advise(s).moves);for(let j=Math.floor(random()*3);j--;)s=turn(s,'RLUDFBy'[Math.floor(random()*7)]);assert.equal(g4.passed(s,s),cross(s)&&corners(s).length===4&&bottoms.every(([x,z])=>home(s,x,0,z))&&tops.every(([x,z])=>home(s,x,1,z)&&colour(s,x,2,z)==='Y'))}
  const {start}=g4.make(g4.steps[1].example,random);assert.equal(c0(start,g4).map(v=>v.m).join(' '),"U R U R' U R U U R' U")},
 'Niklas: eight turns, and three bring the cube back':()=>{
  const ready=go(solved,['x2']),many=n=>go(ready,Array(n).fill(L.Niklas).flat()).join();assert.equal(L.Niklas.join(' '),"U R U' L' U R' U' L");assert.notEqual(many(1),ready.join());assert.notEqual(many(2),ready.join());assert.equal(many(3),ready.join());assert.equal(n4.all,3);assert.equal(u.all,6);
  for(const plan of n4.steps){if(plan.how==='own')continue;const e=n4.make(plan.example);let s=e.start;plan.path.forEach((t,k)=>{const a=n4.advise(s,e.start,e.goal,plan.path.slice(0,k));assert.equal(a.moves[0],t);assert.equal(a.from,k%8);s=turn(s,t)});assert(n4.passed(e.start,s,e.goal))}
  assert.equal(go(n4.make(n4.steps[2].example).start,n4.steps[2].path).join(),ready.join(),'solved again');assert.deepEqual([n4.fresh(false).goal,n4.fresh(true).goal],[1,2])},
 'twisting: solves the whole cube from every set of twisted corners, held any way':()=>{
  const whole=s=>points.every((p,i)=>s[i]===face(s,p)),kinds={};let longest=0,sets=0;
  for(let code=1;code<81;code++){
   const needs=[0,1,2,3].map(k=>Math.floor(code/3**k)%3);if(needs.reduce((a,b)=>a+b)%3)continue;sets++;
   for(let turned=0;turned<4;turned++){
    let {start:s}=w4.make({needs,upright:true,turned}),turns=[],steps=0;assert(h4.passed(s,s),'only twisting is left');assert(!whole(s));assert.equal(pieces(s),pieces(solved));
    while(!w4.passed(0,s)){const a=w4.advise(s,0,4,turns);kinds[a.say+(a.goes??'')]=1;assert(steps++<30,'goes round in circles');
     if(a.from===0){const was=s;a.moves.slice(0,-1).forEach((v,k)=>{s=turn(s,v);turns.push(v);const b=w4.advise(s,0,4,turns);assert.equal(b.say,'twist');assert.equal(b.from,k+1);assert.deepEqual(b.moves,a.moves.slice(k+1));assert.deepEqual(w4.advise(s).moves,b.moves,'even without knowing the turns')});s=was;turns=turns.slice(0,-7);assert.equal(colour(s,...(a.goes===2?[2,-1,1]:[1,-1,2])),'Y')}
     // Turning the whole cube part way through is noticed and turned back.
     if(a.messy&&a.from===0)for(const y of ['y',"y'",'y2']){const b=w4.advise(turn(s,y),0,4,[...turns,y]);assert.equal(b.say,'held');assert.equal(turn(turn(s,y),b.moves[0]).join(),s.join())}
     for(const v of a.moves){s=turn(s,v);turns.push(v)}}
    assert(whole(s));assert.equal(colour(s,0,-2,0),'Y');longest=Math.max(longest,turns.length)}}
  assert.equal(sets,26);assert.deepEqual(Object.keys(kinds).sort(),['line','next','over','twist2','twist4']);console.log('  most turns to twist the corners',longest)},
 'twisting: every step starts as it says, and only a solved cube counts':()=>{
  const whole=s=>points.every((p,i)=>s[i]===face(s,p));for(const [k,goes] of [[0,2],[1,4]]){const plan=w4.steps[k],e=w4.make(plan.example);assert.equal(w4.advise(e.start).goes,goes);assert(whole(go(e.start,plan.path)));assert.equal(w4.keep(e.start).size,26)}
  const e=w4.make(w4.steps[2].example);assert.equal(w4.advise(e.start).say,'over');assert.equal(w4.keep(e.start).size,54);assert.deepEqual(c0(e.start,w4).map(v=>v.m),['x2']);
  for(let n=600;n--;){const {start}=w4.fresh(n%2,random);assert(h4.passed(start,start)&&!whole(start));let s=start;if(n%3===0)while(!w4.passed(0,s))s=go(s,w4.advise(s).moves);for(let j=Math.floor(random()*3);j--;)s=turn(s,'RLUDFBy'[Math.floor(random()*7)]);assert.equal(w4.passed(start,s),whole(s))}
  for(const way of [['x2','F'],['y','x2','F'],['x2','y','F'],['x2',...L.Righty,'F']])assert.equal(w4.advise(go(e.start,way),0,4,way).say,'broken')},
 'every lesson: a hint after any right turn carries on and never takes it back':()=>{
  // White corners isn't here: the screen counts its turns, and tests/learn-screen.mjs covers it.
  for(const [name,rule] of Object.entries(L.lessons.all))if(rule.steps&&name!=='corner')for(let n=name==='twist'?25:60;n--;){
   const e=rule.fresh(n%2===1,random);let s=e.start,turns=[],rest=[];
   while(!rule.passed(e.start,s,e.goal)){
    // rest: what the last hint still had to come. A half turn is two presses, and a hint can come between them.
    const plan=rule.advise(s,e.start,e.goal,turns).moves,v=plan[0],one=v?.[1]==='2'&&v[0]!=='x'?v[0]:v;assert(v,name+' has nothing to say after '+turns);
    // The last turn of a middle layer pattern only tidies the top. The edge is in by then, so the hint can move on.
    if(rest.length>(name==='middle'?1:0))assert.equal(one,rest[0],name+' after '+turns.join(' '));
    s=turn(s,one);turns.push(one);rest=[...(one===v?[]:[one]),...plan.slice(1).flatMap(m=>m[1]==='2'&&m[0]!=='x'?[m[0],m[0]]:[m])];assert(turns.length<120,name+' goes round in circles')}}},
 'real cubes: the way to free a stuck white corner or middle edge does what the page says':()=>{
  const ready=go(solved,['x2']),one=go(ready,L.Righty);assert(cross(one));assert.equal(corners(one).length,3,'only that corner comes out');assert([[1,2,1],[1,1,2],[2,1,1]].some(p=>colour(one,...p)==='W'),'and it is on top at the front right');
  const out=go(ready,['U',...L.Righty,'y',...L.Lefty]);assert(cross(out)&&corners(out).length===4);assert.equal(bottoms.filter(([x,z])=>home(out,x,0,z)).length,3);assert.equal(tops.filter(([x,z])=>colour(out,x,2,z)!=='Y'&&colour(out,x*2,1,z*2)!=='Y').length,1,'the edge is on top');
  // Daisy: white facing outwards on the top or bottom. Turn that side once, and the side next door lifts it with white on top.
  const front=points.map(()=>'.');for(const y of [1,-1]){const s=front.slice();s[at.get([0,y,2].join())]='W';const t=turn(s,'F');assert([go(t,['R']),go(t,["R'"]),go(t,['L']),go(t,["L'"])].some(s=>tops.some(([x,z])=>colour(s,x,2,z)==='W')),'from '+y)}},
 'corners home: works from every arrangement, in at most three swaps, and touches nothing else':()=>{
  const spots=bottoms,rest=s=>points.map((p,i)=>p[1]>0&&p[0]&&p[2]?'':s[i]).join(''),want=(s,x,z)=>[face(s,[2*x,1,z]),face(s,[x,2,z]),face(s,[x,1,2*z])].sort().join(''),in4=s=>spots.filter(([x,z])=>[...piece(s,x,1,z)].sort().join('')===want(s,x,z)),kinds={},orders=new Set(),ready=go(solved,['x2']);
  assert.equal(rest(go(ready,L.Niklas)),rest(ready));assert.equal(go(ready,[...L.Niklas,...L.Niklas,...L.Niklas]).join(),ready.join(),'three bring a solved cube back');
  for(let n=2500;n--;){
   const e=h4.fresh(n%2,random);let s=e.start,swaps=0,steps=0;const edges=rest(s);assert(g4.passed(s,s));assert.equal(pieces(s),pieces(ready));assert.equal(rest(s),rest(Y[[0,1,2,3].find(k=>(k?turn(ready,Y[k]):ready)[at.get('0,0,2')]===colour(s,0,0,2))]?turn(ready,Y[[0,1,2,3].find(k=>(k?turn(ready,Y[k]):ready)[at.get('0,0,2')]===colour(s,0,0,2))]):ready),'only the corners are left');
   orders.add(spots.map(([x,z])=>[...piece(s,x,1,z)].sort().join('')).join()+colour(s,0,0,2));assert(!h4.passed(s,s));
   while(!h4.passed(e.start,s)){const a=h4.advise(s);kinds[a.say+(a.goes??'')]=1;assert(steps++<6,'goes round in circles');const now=in4(s);
    if(a.say==='swap')assert.deepEqual(now,[[1,1]],'at the front right');if(a.say==='none')assert.equal(now.length,0);if(a.say==='hold')assert.equal(now.length,1);
    if(a.from===0){swaps++;let t=s;a.moves.slice(0,-1).forEach((v,k)=>{t=turn(t,v);const b=h4.advise(t,s,4,a.moves.slice(0,k+1));assert.equal(b.say,a.say);assert.equal(b.from,k+1);assert.deepEqual(b.moves,a.moves.slice(k+1));
      if(n%20)return;let q=t,m=0;while(!h4.passed(q,q)){assert(m++<9);q=go(q,h4.advise(q).moves)}})}
    s=go(s,a.moves);if(a.say==='swap'&&a.goes===1)assert.equal(in4(s).length,4);if(a.say==='none')assert.equal(in4(s).length,1)}
   assert(swaps<=3);assert.equal(in4(s).length,4)}
  assert.deepEqual(Object.keys(kinds).sort(),['hold','none','swap1','swap2']);assert.equal(orders.size,44,'eleven arrangements that need work, held every way')},
 'corners home: every step starts as it says, slips are put right, and marking agrees with a second opinion':()=>{
  const says=plan=>{const all=new Set();for(let n=80;n--;){const e=h4.make(plan.example,random);if(plan.path)assert(h4.passed(e.start,go(e.start,plan.path)));let s=e.start;const said=[];while(!h4.passed(s,s)){const a=h4.advise(s);said.push(a.say+(a.goes??''));s=go(s,a.moves)}all.add(said.join(' '))}return [...all]};
  const [a,b,g,h]=h4.steps.filter(p=>p.how!=='own').map(says);assert.deepEqual(a,['swap1']);assert.deepEqual(b,['hold swap1']);assert.deepEqual(g,['hold swap2 swap1']);assert(h.every(t=>/^none .*swap1$/.test(t)),h.join(' | '));
  // A stray turn of the top is turned back. The same turn as the start of a swap is carried on.
  const {start}=h4.make({},random);assert.deepEqual([h4.advise(turn(start,"U'"),start,4,["U'"]).say,h4.advise(turn(start,"U'"),start,4,["U'"]).moves[0]],['slip','U']);assert.deepEqual([h4.advise(turn(start,'U'),start,4,['U']).say,h4.advise(turn(start,'U'),start,4,['U']).from],['swap',1]);
  assert.equal(h4.advise(go(start,['R','F']),start,4,['R','F']).say,'broken');
  const done=s=>g4.passed(s,s)&&bottoms.every(([x,z])=>[...piece(s,x,1,z)].sort().join('')===[face(s,[2*x,1,z]),face(s,[x,2,z]),face(s,[x,1,2*z])].sort().join(''));let yes=0;
  for(let n=3000;n--;){let s=h4.fresh(true,random).start;if(n%2)while(!h4.passed(s,s))s=go(s,h4.advise(s).moves);for(let j=Math.floor(random()*3);j--;)s=turn(s,'RLUDFBy'[Math.floor(random()*7)]);assert.equal(h4.passed(s,s),done(s));yes+=done(s)}assert(yes>300)},
 'middle layer: the advice works from any cube with a white layer, and keeps it':()=>{
  const whole=s=>cross(s)&&corners(s).length===4,four=s=>bottoms.filter(([x,z])=>home(s,x,0,z)).length,seen=new Set();let longest=0;
  for(let n=1000;n--;){
   // Any mixture of the upper two layers: insertions and top turns from random sides never touch the white layer.
   let s=go(solved,['x2']);const any=list=>list[Math.floor(random()*list.length)];
   for(let k=9;k--;)s=go(s,[any(['y',"y'",'y2']),...any([['R','U',"R'","U'","F'","U'",'F'],["F'","U'",'F','U','R','U',"R'"]]),any(['U',"U'",'U2'])]);
   assert(whole(s));let k=four(s),steps=0;
   while(!m.passed(s,s)){assert(whole(s));const a=m.advise(s);seen.add(a.say);assert(steps++<30,'goes round in circles');assert(a.moves.length,a.say);
    if(a.from===0){assert.equal(a.moves.length,10);let t=s;a.moves.slice(0,-1).forEach((v,j)=>{t=turn(t,v);if(j&&whole(t))return;const b=m.advise(t,0,4,a.moves.slice(0,j+1));assert.equal(b.from,j+1,a.say);assert.deepEqual(b.moves,a.moves.slice(j+1))})}
    s=go(s,a.moves);if(a.say==='put'){assert(four(s)>k);}k=four(s)}
   assert(whole(s));assert.equal(four(s),4);longest=Math.max(longest,steps)}
  assert.deepEqual([...seen].sort(),['face','findStuck','meet','out','put']);console.log('  most steps for a middle layer',longest)},
 'middle layer: a chain holds everything up to the edge going in':()=>{for(let n=600;n--;){let s=m.fresh(n%2,random).start;while(!m.passed(s,s)){const list=c0(s,m),a=m.advise(s);assert.equal(list[0].m[0],a.moves[0][0],'starts with the next turn');s=go(s,list.map(v=>v.m));assert(m.layer(s))}}
  const {start}=m.make(m.steps[2].example,random);assert.equal(c0(start,m).map(v=>v.m).join(' '),"U U R U R' U' y L' U' L U")},
 'middle layer: every step teaches what it says, and marking agrees with a second opinion':()=>{
  const whole=s=>cross(s)&&corners(s).length===4,four=s=>bottoms.filter(([x,z])=>home(s,x,0,z)).length,says=plan=>{const all=new Set();for(let n=150;n--;){const e=m.make(plan.example,random);assert(whole(e.start));assert.equal(pieces(e.start),pieces(go(solved,['x2'])));assert.equal(four(e.start),3);let s=e.start;const said=[];while(!m.passed(e.start,s)){const a=m.advise(s);said.push(a.say+(a.way&&a.say==='put'?' '+a.way:''));s=go(s,a.moves);assert(said.length<20)}if(plan.path)assert(m.passed(e.start,go(e.start,plan.path)));all.add(said.join(', '))}return [...all]};
  const [a,b,g,h,k]=m.steps.map(p=>p.how==='own'?[]:says(p));assert.deepEqual(a,['put right']);assert.deepEqual(b,['put left']);assert.deepEqual(g,['meet, put right']);assert(h.every(t=>/face/.test(t)&&/put left$/.test(t)),h.join(' | '));assert(k.every(t=>/^out/.test(t)&&/put/.test(t)),k.join(' | '));
  let stuck=0;for(let n=400;n--;){const e=m.fresh(false,random),f=m.fresh(true,random);assert.equal(four(e.start),3);assert.equal(four(f.start),2);assert(whole(f.start));let t=f.start;while(!m.passed(t,t)){const a=m.advise(t);if(a.say==='out'){stuck++;break}t=go(t,a.moves)}}assert(stuck>40&&stuck<250,'stuck '+stuck);
  for(let n=4000;n--;){let s=m.fresh(true,random).start;for(let j=Math.floor(random()*4);j--;)s=turn(s,'RLUDFBy'[Math.floor(random()*7)]);assert.equal(m.passed(s,s),whole(s)&&four(s)===4);assert.equal(m.layer(s),whole(s));assert.equal(m.mids(s),four(s))}
  assert(m.passed(0,go(solved,['x2','U','y'])),'the top can be anything')},
 'yellow cross: from any shape, in at most three goes, with the lower layers kept':()=>{
  const two=s=>cross(s)&&corners(s).length===4&&bottoms.every(([x,z])=>home(s,x,0,z)),golds=s=>tops.map(([x,z])=>colour(s,x,2,z)==='Y'),seen={},goes={dot:3,bend:2,line:1};
  for(let n=1500;n--;){
   const e=y.fresh(n%2,random);let s=e.start;assert(two(s));assert.equal(pieces(s),pieces(go(solved,['x2'])));assert.equal(colour(s,0,2,0),'Y');const first=y.shape(s);seen[first]=1;let done=0,steps=0;assert(!y.passed(s,s));
   while(!y.passed(e.start,s)){const a=y.advise(s);assert(two(s));assert(steps++<8);
    if(a.say==='crown'){done++;const g=golds(s);if(a.shape==='line')assert.deepEqual(g,[false,true,false,true]);if(a.shape==='bend')assert.deepEqual(g,[false,false,true,true]);
     let t=s;a.moves.slice(0,-1).forEach((v,k)=>{t=turn(t,v);const b=y.advise(t,s,4,a.moves.slice(0,k+1));assert.equal(b.from,k+1);assert.deepEqual(b.moves,a.moves.slice(k+1));
      // Without knowing the turns, one place can look like another. It must still finish the job.
      assert(y.lower(go(t,y.advise(t).moves)))})}
    s=go(s,a.moves)}
   assert.equal(done,goes[first],first);assert(two(s)&&golds(s).every(Boolean))}
  assert.deepEqual(Object.keys(seen).sort(),['bend','dot','line'])},
 'yellow cross: every step starts as it says, and marking agrees with a second opinion':()=>{
  const says=plan=>{const all=new Set();for(let n=80;n--;){const e=y.make(plan.example,random);if(plan.path)assert(y.passed(e.start,go(e.start,plan.path)));let s=e.start;const said=[];while(!y.passed(s,s)){const a=y.advise(s);said.push(a.say+' '+a.shape);s=go(s,a.moves)}all.add(said.join(', '))}return [...all]};
  const [a,b,g,h]=y.steps.filter(p=>p.how!=='own').map(says);assert.deepEqual(a,['crown line']);assert.deepEqual(b,['point line, crown line']);assert(g.every(t=>/^point bend, crown bend.*crown line$/.test(t)),g.join(' | '));assert(h.every(t=>/^crown dot.*crown bend.*crown line$/.test(t)),h.join(' | '));
  for(let n=3000;n--;){let s=y.fresh(true,random).start;for(let j=Math.floor(random()*4);j--;)s=turn(s,'RLUDFBy'[Math.floor(random()*7)]);const two=cross(s)&&corners(s).length===4&&bottoms.every(([x,z])=>home(s,x,0,z));assert.equal(y.lower(s),two);assert.equal(y.passed(s,s),two&&tops.every(([x,z])=>colour(s,x,2,z)==='Y'))}
  assert(y.passed(0,go(solved,['x2','U','y'])))},
 'daisy and cross on your own start from something worth doing':()=>{for(let n=500;n--;){assert.equal(flower(d.fresh(true,random).start),0);const s=x.fresh(true,random).start;assert(!flower(s)&&!cross(s))}},
 'daisy and cross marking agrees with a second opinion':()=>{for(let n=20000;n--;){const s=mixUp();assert.equal(d.petals(s),flower(s));assert.equal(x.feet(s),down(s));assert.equal(d.passed(s,s),flower(s)===4);assert.equal(x.passed(s,s),cross(s))}},
 'daisy and cross grey out all but the white edges and centres':()=>{for(let n=200;n--;)assert.equal(d.keep(mixUp()).size,14)},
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
  for(const bad of [null,1,'x',[],{rate:{place:'Nope!',at:1}},{rate:{place:'daisy',at:-1}},{best:3,log:[]},{best:{corner:null},log:{abcdef:null}}])assert.deepEqual(L.clean(bad),{best:{},log:{}});
  assert.deepEqual(L.clean({best:{corner:{step:-1,memory:'x',kept:9},__proto__:1},log:{abcdef:ok,'BAD ID':ok,abcdeg:{...ok,day:1.5},abcdeh:{...ok,ok:'yes'}}}),{best:{corner:{step:0,kept:0}},log:{abcdef:ok}});
  const many=Object.fromEntries(Array.from({length:900},(_,i)=>['row'+String(i).padStart(5,'0'),{...ok,at:i}]));assert.equal(Object.keys(L.clean({log:many}).log).length,400);assert(L.clean({log:many}).log.row00899)}
};
const [part,parts]=(process.env.PART||'1/1').split('/').map(Number),list=Object.entries(tests).filter((_,k)=>k%parts===part-1);
let bad=0;for(const [name,run] of list)try{run();console.log('ok '+name)}catch(e){bad++;console.log('FAIL '+name+' | '+(e.stack||e).slice(0,400))}
console.log(bad?bad+' failed':list.length+' passed');process.exit(bad?1:0);
