import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import * as model from '../pyraminx/model.mjs';
import {inspect,exactSolve} from '../pyraminx/solver.mjs';
const root=new URL('../',import.meta.url),read=p=>fs.readFileSync(new URL(p,root),'utf8');
let game;const ctx=vm.createContext({console,CubeGames:{add:g=>game=g}});
for(const p of ['games/unfolded-pyraminx-model.js','games/unfolded-pyraminx.js','games/unfolded.js'])vm.runInContext(read(p),ctx);
const E=ctx.UnfoldedPyraminx,M=ctx.UnfoldedPyraminxModel,C=ctx.Unfolded;
assert.deepEqual([...game.puzzles],['3x3','2x2','pyraminx']);
const copy=x=>JSON.parse(JSON.stringify(x)),same=(a,b)=>assert.deepEqual(copy(a),copy(b));
let seed=198311;const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32);
let states=0;
for(let r=0;r<=8;r++)for(let k=0;k<100;k++){
 const a=E.fresh(r,random);assert.ok(E.restore(a));assert.equal(E.done(a),false);
 let s=E.stateOf(a);assert.equal(s,model.apply(model.solved,a.scramble));assert.ok(inspect(s).ok);
 for(let i=0;i<20&&s!==model.solved;i++){const m=model.moves[Math.floor(random()*model.moves.length)];a.history.push(m);s=model.turn(s,m);}
 assert.equal(E.stateOf(a),s);assert.ok(inspect(s).ok);assert.equal(model.apply(s,E.solvePath(a)),model.solved);
 assert.ok(E.restore(a));const best=exactSolve(s);assert.ok(best.ok);assert.equal(model.apply(s,best.moves),model.solved);states++;
}
class Element{
 constructor(){this.children=[];this.dataset={};this.events={};this.attrs={};this.marks=new Set();this.classList={toggle:(k,v)=>{if(v)this.marks.add(k);else this.marks.delete(k);}};}
 append(e){this.children.push(e);e.parent=this;}
 remove(){this.parent.children.splice(this.parent.children.indexOf(this),1);}
 setAttribute(k,v){this.attrs[k]=String(v);}addEventListener(k,v){this.events[k]=v;}setPointerCapture(){}
 closest(q){return q==='[data-i]'&&this.dataset.i!==undefined?this:null;}
}
function fixture(storage={value:null},opts={}){
 const parts=Object.fromEntries(['net','hint','count','state','undo','reset','mix','ccw','cw','layers','tips','solve','warning'].map(k=>[k,new Element()]));
 const box=new Element();box.ownerDocument={createElement:()=>new Element(),createElementNS:()=>new Element()};box.querySelector=q=>parts[q.match(/"([^"]+)"/)[1]];
 const tabs=['2','3','pyraminx'].map(size=>{const el=new Element();el.dataset.size=size;return el;});
 box.querySelectorAll=q=>q==='[data-size]'?tabs:[];
 const saves=[];const session=E.mount(box,{load:()=>storage.value,save:v=>{saves.push(copy(v));if(storage.fail)return false;storage.value=copy(v);return true},random,reduce:()=>true,sleep:()=>Promise.resolve(),...opts});
 const key=m=>[...parts.layers.children,...parts.tips.children].find(e=>e.dataset.move===m);
 return {parts,tabs,session,saves,s:()=>session.snapshot(),click:m=>key(m).onclick(),storage};
}
let f=fixture();assert.equal(f.parts.net.children.length,40);assert.equal(f.parts.layers.children.length,8);assert.equal(f.parts.tips.children.length,8);
let before=E.stateOf(f.s());await f.click('U');assert.equal(E.stateOf(f.s()),model.turn(before,'U'));await f.parts.undo.onclick();assert.equal(E.stateOf(f.s()),before);
await f.click("u'");assert.equal(f.s().history.length,1);
const original=copy(f.s()),shown=await f.parts.solve.onclick();assert.equal(f.s().shown,true);assert.equal(f.s().assisted,true);assert.ok(E.done(f.s()));same(game.join(null,f.s(),'pyraminx'),f.s());
f.session.leave();f=fixture(f.storage);assert.equal(f.parts.state.textContent,'Solution shown');assert.ok(E.done(f.s()));
const r=f.s().round;f.parts.solve.onclick();assert.equal(f.s().round,r);assert.equal(f.s().assisted,false);assert.notEqual(f.s().id,original.id);
for(const m of E.solvePath(f.s()))await f.click(m);
assert.ok(E.done(f.s()));f.parts.solve.onclick();assert.equal(f.s().round,r+1);
// Rescue a partial demonstration and prevent stale timer callbacks.
let release;
f=fixture({value:null},{sleep:()=>new Promise(r=>{release=r})});
before=E.stateOf(f.s());const watch=f.parts.solve.onclick();
assert.equal(f.s().assisted,true);assert.equal(f.s().shown,false);await Promise.resolve();f.parts.solve.onclick();release();await watch;
assert.equal(E.stateOf(f.s()),before);assert.equal(f.s().shown,false);assert.equal(f.s().assisted,true);
let stale;
f=fixture({value:null},{reduce:()=>false,sleep:()=>new Promise(r=>{stale=r})});
const delayed=f.click('L'),saved=copy(f.storage.value);f.session.leave();stale();await delayed;same(f.storage.value,saved);
// Stale open tabs must not erase a newer save on idle leave or a later turn.
// Both windows can continue, but the stale first action reloads rather than replacing.
const shared={value:null},a=fixture(shared),b=fixture(shared);assert.equal(b.saves.length,0);await a.click('B');const latest=copy(shared.value);b.session.leave();same(shared.value,latest);
const c=fixture(shared);await a.click("U'");const newest=copy(shared.value);await c.click('R');same(shared.value,newest);same(c.s(),newest);assert.match(c.parts.warning.textContent,/another tab/);
await c.click('R');assert.notDeepEqual(shared.value,newest);const played=copy(shared.value);a.session.leave();same(shared.value,played);
// Failed saves retain local work, recover on the next action if no external save.
const full={value:null,fail:true},d=fixture(full);assert.match(d.parts.warning.textContent,/could not be saved/);await d.click('B');assert.equal(full.value,null);full.fail=false;await d.click('U');assert.equal(full.value.history.length,2);
// Physical gesture selection, pointer identity, cancellation, short tap and actual move.
const g=fixture(),net=g.parts.net,cell=net.children[0],gesture=M.gestures[0][0],xy=gesture.vector.map(v=>v*40);
function event(id,x,y){return {target:cell,pointerId:id,button:0,clientX:x,clientY:y,preventDefault(){}};}
net.events.pointerdown(event(1,0,0));net.events.pointermove(event(2,...xy));net.events.pointerup(event(2,...xy));assert.equal(g.s().history.length,0);
net.events.pointercancel(event(2,0,0));net.events.pointerup(event(1,...xy));await Promise.resolve();
assert.equal(g.s().history.at(-1),gesture.move);
net.events.pointerdown(event(3,0,0));net.events.lostpointercapture(event(3,0,0));net.events.pointerup(event(3,...xy));assert.equal(g.s().history.length,1);
net.events.pointerdown(event(4,0,0));net.events.pointerup(event(4,0,0));await g.parts.cw.onclick();assert.equal(g.s().history.at(-1),gesture.move);
// Backup conflicts and malformed payloads, separate from original shared 2×2/3×3 format.
const local=E.fresh(1,random),incoming=E.fresh(2,random),completed={...copy(local),history:E.solvePath(local)};
assert.ok(E.done(completed));same(game.join(local,incoming,'pyraminx'),local);same(game.join(completed,incoming,'pyraminx'),incoming);
same(game.join(completed,local,'pyraminx'),completed);same(game.join(game.join(local,incoming,'pyraminx'),incoming,'pyraminx'),local);
for(const bad of [{...local,history:[['U']]},{...local,scramble:['U','U','U']},{...local,round:99},{...local,shown:true},{...local,puzzle:'2x2'},{...local,id:''},{...completed,history:[...completed.history,'U']}])assert.equal(E.restore(bad),null);
const old={version:1,size:3,attempts:{3:C.newPuzzle(3,0,random),2:C.newPuzzle(2,1,random)}};
same(game.join(old,null,'3x3'),old);same(game.join(old,null,'2x2'),old);assert.equal(game.join(old,null,'pyraminx'),null);assert.equal(game.join(local,null,'3x3'),null);
for(const lang of ['en','cy','es','zh','ja']){const t=E.words(lang),markup=E.markup(t);assert.ok(markup.includes(t('intro')));assert.ok(markup.includes('viewBox="'+E.layout.viewBox+'"'));assert.ok(markup.includes(t('buttons')));assert.notEqual(t('tip'),undefined);}
assert.equal(E.words('cy')('intro'),'Swipia ar hyd rhes i droi haen. Swipia’r pwynt i droi’r pwynt yn unig. Gwna bob un o’r pedwar wyneb yn un lliw.');
assert.equal(E.words('cy')('showing'),'Gwylia’r troeon');
assert.equal(E.words('en')('showing'),'Watch the turns');
console.log(states,'legal generated sessions and exact real-model inverse/solver replays; gesture, saved state, multi-tab, old-file joins, stop/leave and five languages passed.');

// Identical palette, four independently separated triangles, unchanged
// local sticker geometry and the new 3-way selector.
const layout=E.layout,nearly=(a,b)=>assert.ok(Math.abs(a-b)<1e-5);
const [vx,vy,vw,vh]=layout.viewBox.split(' ').map(Number);
assert.equal(layout.cells.length,36);assert.equal(layout.outlines.length,4);
for(const [i,cell] of layout.cells.entries()){
 const source=M.net[i];assert.equal(cell.id,source.id);assert.equal(cell.face,source.face);
 for(const [j,point] of cell.points.entries()){
  nearly(point[0]-source.points[j][0],layout.offsets[cell.face][0]);
  nearly(point[1]-source.points[j][1],layout.offsets[cell.face][1]);
  assert.ok(point[0]>vx&&point[0]<vx+vw&&point[1]>vy&&point[1]<vy+vh);
 }
}
for(let f=0;f<3;f++){
 const [a,b]=M.outlines[f],d=layout.offsets[f];
 const normalGap=Math.abs((b[0]-a[0])*d[1]-(b[1]-a[1])*d[0])/Math.hypot(b[0]-a[0],b[1]-a[1]);
 nearly(normalGap,22);
}
const requests=[],select=fixture({value:null},{switchPuzzle:p=>requests.push(p),paint:{Y:'#000',R:'#000',G:'#000',B:'#000'}});
assert.equal(select.tabs[2].attrs['aria-pressed'],'true');assert.equal(select.tabs[0].attrs['aria-pressed'],'false');
const ink=E.palette();for(const [c,n] of Object.entries({Y:'yellow',B:'blue',R:'red',G:'green'}))assert.equal(ink[c],C.palette[n]);
for(let i=0;i<36;i++)assert.equal(select.parts.net.children[i].attrs.fill,ink[E.stateOf(select.s())[i]]);
await select.click('L');const beforeSwitch=select.s();
select.tabs[0].onclick();select.tabs[1].onclick();select.tabs[2].onclick();
assert.deepEqual(requests,['2x2','3x3']);same(select.s(),beforeSwitch);
select.session.leave();select.tabs[0].onclick();assert.deepEqual(requests,['2x2','3x3']);
for(const lang of ['en','cy','es','zh','ja']){
 const markup=E.markup(E.words(lang),true);assert.match(markup,/data-size="pyraminx"/);
 assert.ok(markup.includes(C.css));assert.match(markup,/class="uf-panel up-panel"/);
}
console.log('Exploded four-face geometry, matching colours, all three tabs and preserved Pyraminx progress passed.');

// Drive the actual SVG animation between frames. Check identity and
// geometry against the independent 3D model, not just the final colours.
let frameId=0;
const frames=new Map();
ctx.requestAnimationFrame=cb=>{frames.set(++frameId,cb);return frameId};
ctx.cancelAnimationFrame=id=>frames.delete(id);
function tick(ms){
 assert.equal(frames.size,1);
 for(const [id,cb] of [...frames]){frames.delete(id);cb(ms)}
}
const flights=f=>f.parts.net.children.filter(e=>e.attrs.class==='up-flight');
const pieces=f=>f.parts.net.children.slice(0,36);
const pointsString=i=>layout.cells[i].points.map(p=>p.join(',')).join(' ');
const outline=i=>'M'+pointsString(i).replaceAll(' ','L')+'Z';
function checkClean(f){
 assert.equal(frames.size,0);assert.equal(f.parts.net.children.length,40);
 const state=E.stateOf(f.s());
 for(const [i,el] of pieces(f).entries()){
  assert(!el.marks.has('moving'));assert.equal(el.attrs.fill,ink[state[i]]);
 }
}
function projected(group,points){
 const [tx,ty,angle,scale,x,y]=group.attrs.transform.match(/[-+.\de]+(?=[ )])/g).map(Number);
 const a=angle*Math.PI/180;
 return points.map(([u,v])=>[tx+scale*((u+x)*Math.cos(a)-(v+y)*Math.sin(a)),ty+scale*((u+x)*Math.sin(a)+(v+y)*Math.cos(a))]);
}
const sameTriangle=(points,want)=>points.every(([x,y])=>want.some(([a,b])=>Math.hypot(x-a,y-b)<.02));
for(const move of model.moves){
 const trial=fixture({value:null},{reduce:()=>false}),board=trial.parts.net,old=E.stateOf(trial.s());
 const dest=model.permutation(move),affected=dest.flatMap((to,i)=>to===i?[]:[i]);
 const i=M.gestures.findIndex(gs=>gs.some(g=>g.move===move[0]));
 const vector=M.gestures[i].find(g=>g.move===move[0]).vector,sign=move.length===1?1:-1;
 const down={...event(1,0,0),target:board.children[i]};
 board.events.pointerdown(down);
 board.events.pointermove({...down,clientX:vector[0]*50*sign,clientY:vector[1]*50*sign});
 const paths=board.children.slice(36);
 assert.ok(paths.every(p=>p.attrs.class==='up-outline'&&p.attrs['aria-hidden']==='true'));
 paths.forEach((p,f)=>assert.equal(p.attrs.d,affected.filter(j=>layout.cells[j].face===f).map(outline).join('')));
 board.events.pointercancel(down);assert(paths.every(p=>!p.attrs.d));
 const pending=trial.click(move);
 assert.equal(E.stateOf(trial.storage.value),model.turn(old,move),'accepted move already saved');
 assert.equal(flights(trial).length,3);
 assert(trial.parts.undo.disabled&&trial.tabs.every(el=>el.disabled));
 same(pieces(trial).flatMap((el,i)=>el.marks.has('moving')?[i]:[]),affected);
 for(const time of [0,20,50,80,120,160,200,229.99]){
  tick(time);const seen=[];
  for(const group of flights(trial))for(const el of group.children){
   const src=layout.cells.findIndex(c=>pointsString(c.id)===el.attrs.points);
   seen.push(src);assert.equal(el.attrs.fill,ink[old[src]]);
   const points=projected(group,layout.cells[src].points);
   for(const [x,y] of points)assert(x>=vx+2.9&&y>=vy+2.9&&x<=vx+vw-2.9&&y<=vy+vh-2.9,'clipped '+move);
   if(!time)assert(sameTriangle(points,layout.cells[src].points));
   if(time===80)assert(!sameTriangle(points,layout.cells[src].points)&&!sameTriangle(points,layout.cells[dest[src]].points));
   if(time>229)assert(sameTriangle(points,layout.cells[dest[src]].points),'wrong landing '+move+' '+src);
  }
  same(seen.sort((a,b)=>a-b),affected);
 }
 tick(230);await pending;checkClean(trial);
 const undo=trial.parts.undo.onclick();tick(300);tick(530);await undo;checkClean(trial);
 assert.equal(E.stateOf(trial.s()),old);
}
const moving=fixture({value:null},{reduce:()=>false}),prior=E.stateOf(moving.s());
const demo=moving.parts.solve.onclick();tick(0);tick(70);
const late=[...frames.values()][0];moving.parts.solve.onclick();late(150);await demo;
checkClean(moving);assert.equal(E.stateOf(moving.s()),prior);
const accepted=moving.click('R');tick(0);tick(80);moving.session.leave();await accepted;
assert.equal(frames.size,0);assert.equal(flights(moving).length,0);
assert.equal(E.stateOf(moving.storage.value),model.turn(prior,'R'));
const quiet=fixture();await quiet.click('R');checkClean(quiet);
console.log('16 animated turns and inverse undos, closed highlight paths, intermediate geometry, Stop, leave and reduced motion passed.');
