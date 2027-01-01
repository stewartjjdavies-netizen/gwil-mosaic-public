// Saved Pyraminxes: the turns against the real model, then saving, changing, damage and backups. Run: node tests/pyraminx-saved.mjs
import assert from 'node:assert/strict';import '../pyraminx/saved.js';import * as M from '../pyraminx/model.mjs';import {exactSolve} from '../pyraminx/solver.mjs';
const P=globalThis.PyraminxSaved,any=n=>{const out=[];while(out.length<n)out.push(M.moves[Math.random()*16|0]);return out};
assert.equal(P.solved,M.solved);for(let i=0;i<3000;i++){const ms=any(1+i%30);assert.equal(P.replay(M.solved,ms),M.apply(M.solved,ms))}
// Held any way up it's still solved, but not with two sides the same.
for(const g of ['YBRG','BYGR','GRBY','RGYB'])assert(P.done([...g].map(c=>c.repeat(9)).join('')));assert(!P.done('Y'.repeat(18)+'R'.repeat(9)+'G'.repeat(9)));assert(!P.done(M.turn(M.solved,'u')));
const store=()=>{const m=new Map();return {m,getItem:k=>m.get(k)??null,setItem(k,v){if(this.full)throw Error('full');m.set(k,v)}}};let asked=0;
const worker=()=>({postMessage({id,state}){asked++;queueMicrotask(()=>{this.onmessage({data:{id,kind:'progress'}});this.onmessage({data:{id:id-1,kind:'answer',answer:{moves:['U']}}});this.onmessage({data:{id,kind:'answer',answer:exactSolve(state)}})})},terminate(){}});
const s=store(),A=P.shelf(s,worker),mix=["U","L'","R","B","u","l'"],cube=M.apply(M.solved,mix),id=A.add(cube,'  Mine ',mix.join(' '));
assert.equal(A.list()[0].name,'Mine');assert.equal(A.add(cube,'Again',mix.join(' ')),id);assert.equal(A.list().length,1);
assert.throws(()=>A.add(cube.split('').reverse().join(''),'x',mix.join(' ')),/invalid/);assert.throws(()=>A.add(M.solved,'x',"U U'"),/invalid/);
A.favour(id,true);A.time(id,31230);A.keep(id,{mine:{turns:P.undo(mix),at:5,helped:false}});assert.throws(()=>A.keep(id,{mine:{turns:['U'],at:5,helped:false}}),/invalid/);assert.throws(()=>A.time(id,0),/invalid/);A.rename(id,'New');
let e=A.list()[0];assert.deepEqual([e.name,e.fav,e.real.length,e.mine.turns.length,e.scramble],['New',true,1,6,mix.join(' ')]);
// The answer is the shortest, and the turns to make one put in by hand don't give it away.
await A.work(()=>{});assert.equal(A.moves(cube).length,exactSolve(cube).moves.length);assert(P.done(P.replay(cube,A.moves(cube))));
for(const g of ['YBRG','GRBY']){const other=M.apply([...g].map(c=>c.repeat(9)).join(''),["U","R'","L","B'","r"]),way=await A.mixFor(other),b=A.add(other,'',way),made=A.list().find(x=>x.id===b);assert(way.split(' ').length>=(await A.answer(other)).length+3);assert.deepEqual(P.hold(made),{front:g[3],down:g[0]});assert.match(made.name,/^Pyraminx \d$/)}
// A full phone changes nothing. Something not understood is kept, and mentioned.
const was=s.getItem(P.key);s.full=true;assert.throws(()=>A.rename(id,'Lost'),/storage/);assert.throws(()=>A.add(M.apply(M.solved,['B']),'x','B'),/storage/);s.full=false;assert.equal(s.getItem(P.key),was);
const odd={...JSON.parse(was)};odd.entries.push({id:'new-kind',thing:1});s.setItem(P.key,JSON.stringify(odd));assert.equal(A.list().length,3);assert(A.skipped);A.rename(id,'Still');assert.deepEqual(JSON.parse(s.getItem(P.key)).entries.at(-1),{id:'new-kind',thing:1});
s.setItem(P.key,'{"version":2}');assert.deepEqual(A.list(),[]);assert(A.skipped);assert.throws(()=>A.add(cube,'x',mix.join(' ')),/storage/);assert.equal(s.getItem(P.key),'{"version":2}','a newer save is never written over');
// Backups: nothing here is changed, only added to, and twice is the same as once.
const mine={version:1,entries:[P.clean({id:'a',name:'Here',date:1,cube,scramble:mix.join(' '),real:[{at:1,ms:500}]})]},theirs={version:1,entries:[{id:'b',name:'There',date:2,cube,scramble:[...mix,"U","U'"].join(' '),fav:true,real:[{at:2,ms:400}],mine:{turns:P.undo(mix),at:9,helped:true}},{id:'a',name:'Other',date:3,cube:M.apply(M.solved,['U','L']),scramble:'U L'},{id:'c',name:'Bad',date:3,cube,scramble:'U'}]};
const one=P.join(mine,theirs);assert.equal(one.entries.length,2);assert.deepEqual([one.entries[0].name,one.entries[0].scramble,one.entries[0].fav,one.entries[0].real.length,one.entries[0].mine.at],['Here',mix.join(' '),true,2,9]);assert.notEqual(one.entries[1].id,'a');
assert.deepEqual(P.join(one,theirs),one);assert.equal(P.join(null,undefined),null);assert.deepEqual(P.join(undefined,one),one);assert.deepEqual(P.join(mine,{version:7}),mine);
const many=P.clean({...mine.entries[0],real:[{at:1,ms:9},...Array.from({length:150},(_,i)=>({at:i+2,ms:100+i}))]}).real;assert.equal(many.length,100);assert.equal(many[0].ms,9);
console.log('PASS saved Pyraminxes: 3,000 routes against the model, saving, answers, damage and backups');
