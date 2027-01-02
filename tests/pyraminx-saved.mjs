// Saved Pyraminxes: the turns against the real model, then saving, changing, damage and backups. Run: node tests/pyraminx-saved.mjs
import assert from 'node:assert/strict';import '../scramble-names.js';import '../pyraminx/saved.js';import * as M from '../pyraminx/model.mjs';import {plays as plays2} from '../two/saves.mjs';import {exactSolve} from '../pyraminx/solver.mjs';
const P=globalThis.PyraminxSaved,any=n=>{const out=[];while(out.length<n)out.push(M.moves[Math.random()*16|0]);return out};
assert.equal(P.solved,M.solved);for(let i=0;i<3000;i++){const ms=any(1+i%30);assert.equal(P.replay(M.solved,ms),M.apply(M.solved,ms))}
// Held any way up it's still solved, but not with two sides the same.
for(const g of ['YBRG','BYGR','GRBY','RGYB'])assert(P.done([...g].map(c=>c.repeat(9)).join('')));assert(!P.done('Y'.repeat(18)+'R'.repeat(9)+'G'.repeat(9)));assert(!P.done(M.turn(M.solved,'u')));
const store=()=>{const m=new Map();return {m,getItem:k=>m.get(k)??null,setItem(k,v){if(this.full)throw Error('full');m.set(k,v)}}};let asked=0;
const worker=()=>({postMessage({id,state}){asked++;queueMicrotask(()=>{this.onmessage({data:{id,kind:'progress'}});this.onmessage({data:{id:id-1,kind:'answer',answer:{moves:['U']}}});this.onmessage({data:{id,kind:'answer',answer:exactSolve(state)}})})},terminate(){}});
const s=store(),A=P.shelf(s,worker),mix=["U","L'","R","B","u","l'"],cube=M.apply(M.solved,mix),id=A.add(cube,mix.join(' ')),called=globalThis.ScrambleNames.saved('pyraminx',cube);
assert.match(called,/^\d+ \S+ \S+ing \S+/);assert.equal(A.list()[0].name,called);assert.equal(A.add(cube,mix.join(' ')),id);assert.equal(A.list().length,1);
assert.throws(()=>A.add(cube.split('').reverse().join(''),mix.join(' ')),/invalid/);assert.throws(()=>A.add(M.solved,"U U'"),/invalid/);
A.favour(id,true);A.time(id,31230);A.keep(id,{mine:{turns:P.undo(mix),at:5,helped:false}});assert.throws(()=>A.keep(id,{mine:{turns:['U'],at:5,helped:false}}),/invalid/);assert.throws(()=>A.time(id,0),/invalid/);assert.equal(A.rename,undefined);
let e=A.list()[0];assert.deepEqual([e.name,e.fav,e.real.length,e.mine.turns.length,e.scramble],[called,true,1,6,mix.join(' ')]);
// The answer is the shortest, and the turns to make one put in by hand don't give it away.
await A.work(()=>{});assert.equal(A.moves(cube).length,exactSolve(cube).moves.length);assert(P.done(P.replay(cube,A.moves(cube))));
for(const g of ['YBRG','GRBY']){const other=M.apply([...g].map(c=>c.repeat(9)).join(''),["U","R'","L","B'","r"]),way=await A.mixFor(other),b=A.add(other,way),made=A.list().find(x=>x.id===b);assert(way.split(' ').length>=(await A.answer(other)).length+3);assert.deepEqual(P.hold(made),{front:g[3],down:g[0]});assert.equal(made.name,globalThis.ScrambleNames.saved('pyraminx',made.cube))}
// A full phone changes nothing. Something not understood is kept, and mentioned.
const was=s.getItem(P.key);s.full=true;assert.throws(()=>A.favour(id,false),/storage/);assert.throws(()=>A.add(M.apply(M.solved,['B']),'B'),/storage/);s.full=false;assert.equal(s.getItem(P.key),was);
const odd={...JSON.parse(was)};odd.entries.push({id:'new-kind',thing:1});s.setItem(P.key,JSON.stringify(odd));assert.equal(A.list().length,3);assert(A.skipped);A.favour(id,false);assert.deepEqual(JSON.parse(s.getItem(P.key)).entries.at(-1),{id:'new-kind',thing:1});
s.setItem(P.key,'{"version":2}');assert.deepEqual(A.list(),[]);assert(A.skipped);assert.throws(()=>A.add(cube,mix.join(' ')),/storage/);assert.equal(s.getItem(P.key),'{"version":2}','a newer save is never written over');
// Backups: nothing here is changed, only added to, and twice is the same as once.
const mine={version:1,entries:[P.clean({id:'a',name:'Here',date:1,cube,scramble:mix.join(' '),real:[{at:1,ms:500}]})]},theirs={version:1,entries:[{id:'b',name:'There',date:2,cube,scramble:[...mix,"U","U'"].join(' '),fav:true,real:[{at:2,ms:400}],mine:{turns:P.undo(mix),at:9,helped:true}},{id:'a',name:'Other',date:3,cube:M.apply(M.solved,['U','L']),scramble:'U L'},{id:'c',name:'Bad',date:3,cube,scramble:'U'}]};
const one=P.join(mine,theirs);assert.equal(one.entries.length,2);assert.deepEqual([one.entries[0].name,one.entries[0].scramble,one.entries[0].fav,one.entries[0].real.length,one.entries[0].mine.at],['Here',mix.join(' '),true,2,9]);assert.notEqual(one.entries[1].id,'a');
assert.deepEqual(P.join(one,theirs),one);assert.equal(P.join(null,undefined),null);assert.deepEqual(P.join(undefined,one),one);assert.deepEqual(P.join(mine,{version:7}),mine);
const many=P.clean({...mine.entries[0],real:[{at:1,ms:9},...Array.from({length:150},(_,i)=>({at:i+2,ms:100+i}))]}).real;assert.equal(many.length,100);assert.equal(many[0].ms,9);
// Solves on screen are kept apart from real ones. The quickest and the shortest stay, help or no help is remembered, and two in the same moment are two.
const made=M.apply(M.solved,mix),plays=store(),Q=P.shelf(plays,worker),q=Q.add(made,mix.join(' '));Q.time(q,900);Q.play(q,{ms:5432,moves:6});Q.play(q,{ms:0,moves:1,helped:true});assert.throws(()=>Q.play(q,{ms:-1,moves:6}),/invalid/);assert.throws(()=>Q.play(q,{ms:4,moves:0}),/invalid/);
let pl=Q.list()[0];assert.deepEqual(pl.attempts.map(a=>[a.kind,a.ms,a.moves,a.helped]),[['screen',5432,6,false],['screen',0,1,true]]);assert.equal(pl.real.length,1);assert.notEqual(pl.screen[0].at,pl.screen[1].at);
const lots=[{at:1,ms:9,moves:30,helped:false},{at:2,ms:500,moves:3,helped:false},{at:3,ms:1,moves:1,helped:true},...Array.from({length:150},(_,i)=>({at:i+9,ms:100+i,moves:20,helped:false}))],few=P.plays(lots);assert.equal(few.length,100);assert.deepEqual(few.slice(0,2).map(r=>r.at),[1,2]);assert(!few.some(r=>r.at===3));assert.deepEqual(P.plays([null,{at:1},{at:1,ms:1,moves:1},{at:1,ms:1,moves:1,helped:'no'}]),[]);assert.deepEqual(plays2(lots),few);
// The quickest and the shortest both stay when a hundred is passed, whichever came first, and restoring the same ones again changes nothing.
for(const two of [[[1e4,10],[2e4,5]],[[2e4,5],[1e4,10]]])for(const f of [P.plays,plays2]){
 const all=[...two,...Array.from({length:99},()=>[2e4,10])].map(([ms,moves],i)=>({at:i+1,ms,moves,helped:false})),kept=f(all);assert.equal(kept.length,100);assert.deepEqual([Math.min(...kept.map(r=>r.ms)),Math.min(...kept.map(r=>r.moves))],[1e4,5]);assert.deepEqual(kept.map(r=>r.at),[1,2,...Array.from({length:98},(_,i)=>i+4)]);
 assert.deepEqual(f([...kept,...all]),kept);assert.deepEqual(f([...all,...kept]),kept);let one=[];for(const r of all)one=f([...one,r]);assert.deepEqual(one,kept);
}
// One the game saved by itself, which becomes theirs once they save it too, and not the other way round. Held another way it's the same one.
{const Z=P.shelf(store(),worker),a=Z.add(made,mix.join(' '),{auto:true});assert(Z.list()[0].auto);assert.equal(Z.add(made,mix.join(' ')),a);assert(!Z.list()[0].auto);assert.equal(Z.add(made,mix.join(' '),{auto:true}),a);assert(!Z.list()[0].auto);
 // The same turns from one that's held with red at the bottom.
 const way="L R' U B".split(' '),turned=['U','L','R','B'].map(t=>({U:'L',L:'R',R:'U',B:'B'})[t]),map=Object.fromEntries(['U','L','R','B'].map((t,i)=>[t,turned[i]])),face={};
 const as=m=>map[m[0].toUpperCase()][m[0]===m[0].toLowerCase()?'toLowerCase':'toUpperCase']()+m.slice(1),one=M.apply(M.solved,way),two=M.apply(M.solved,way.map(as)),same=globalThis.ScrambleNames.saved('pyraminx',one);
 let held=[...'RGBY'].flatMap(a=>[...'RGBY'].flatMap(b=>[...'RGBY'].flatMap(c=>[...'RGBY'].map(d=>a+b+c+d)))).filter(g=>new Set(g).size===4).map(g=>two.replace(/./g,x=>g['YBRG'.indexOf(x)]));
 assert(held.some(h=>globalThis.ScrambleNames.saved('pyraminx',h)===same),'the same one turned round has the same name')}
const pa={version:1,entries:[P.clean({...pl,attempts:undefined})]},pb={version:1,entries:[{...pa.entries[0],id:'z',screen:[{at:7,ms:70,moves:9,helped:false}]}]},pj=P.join(pa,pb);assert.equal(pj.entries[0].screen.length,3);assert.deepEqual(P.join(pj,pb),pj);for(let i=0;i<110;i++)Q.play(q,{ms:8000,moves:9});assert.equal(Q.list()[0].attempts.length,100);assert(Q.list()[0].attempts.some(a=>a.ms===5432));
console.log('PASS saved Pyraminxes: 3,000 routes against the model, saving, answers, damage and backups');
