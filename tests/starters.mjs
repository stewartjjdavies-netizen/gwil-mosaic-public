// First-install starter pack: physical milestones, valid states and one-time seed.
import assert from 'node:assert/strict';
import '../cube-check.js';
import '../games/pocket-model.js';
import '../pyraminx/saved.js';
import '../scramble-names.js';
import '../games/starters.js';
import {earlyLesson} from '../pyraminx/early-lesson.mjs';
import {lastEdgeCase} from '../pyraminx/last-edge-cases.mjs';
const {CubeStarters:S,CubeCheck:C,CubeGameTwo:T,PyraminxSaved:P}=globalThis;
let tests=0;
function test(name,run){run();tests++;console.log('OK '+name)}
const inverse=route=>route.split(' ').reverse().map(m=>m.endsWith('2')?m:m.endsWith("'")?m[0]:m+"'");
const sideTop=[9,10,11,18,19,20,36,37,38,45,46,47],middle=[[23,12],[21,41],[50,39],[48,14]],cross=[28,30,32,34];
const matches=(cube,ids,goal=C.solved)=>ids.every(i=>cube[i]===goal[i]);
test('3x3 stages and reversible physical cubes',()=>{
 const [corners,yellow,middleLayer]=S.list('3x3');
 for(const e of [corners,yellow,middleLayer]){assert(C.check(e.cube).ok);assert(C.solves(e.cube,inverse(e.route)));assert(matches(e.cube,[...Array(9).keys(),...sideTop]));assert.notEqual(e.cube,C.solved)}
 assert.equal(middle.filter(ids=>matches(corners.cube,ids)).length,4);assert(matches(corners.cube,cross));assert(!matches(corners.cube,[27,29,33,35]));
 assert.equal(middle.filter(ids=>matches(yellow.cube,ids)).length,4);assert.equal(cross.filter(i=>yellow.cube[i]==='D').length,2);
 assert.equal(middle.filter(ids=>matches(middleLayer.cube,ids)).length,2);
});
test('2x2 first layer and mixed examples',()=>{
 const [last,first,mixed]=S.list('2x2');for(const e of [last,first,mixed]){assert(T.check(e.cube).ok);assert.equal(T.replay(e.cube,inverse(e.route)),T.solved);assert.notEqual(e.cube,T.solved)}
 assert(matches(last.cube,[0,1,2,3,4,5,8,9,16,17,20,21],T.solved));assert.equal([...first.cube.slice(0,4)].filter(v=>v==='U').length,3);assert(!matches(mixed.cube,[0,1,2,3,4,5,8,9,16,17,20,21],T.solved));
});
test('Pyraminx last edges, centres and mixed examples',()=>{
 const [last,centres,mixed]=S.list('pyraminx');for(const e of [last,centres,mixed]){assert(P.clean({id:e.id,cube:e.cube,name:'test',date:1,scramble:e.route}));assert.equal(P.replay(e.cube,inverse(e.route)),P.solved);assert.notEqual(e.cube,P.solved)}
 assert.deepEqual(earlyLesson(last.cube).progress,{tips:4,centres:4});assert.equal(lastEdgeCase(last.cube).id,'mixed-right');assert.deepEqual(earlyLesson(centres.cube).progress,{tips:4,centres:2});assert(earlyLesson(mixed.cube).progress.tips<4);
});
test('art is editable 18x18 pixels with all legal colours',()=>{assert.equal(S.boat().length,324);assert(/^[WRYOGB]+$/.test(S.boat()));assert(S.boat().includes('R'));assert(S.boat().includes('B'))});
let three=[],art=[];const data=new Map();globalThis.localStorage={get length(){return data.size},key:i=>[...data.keys()][i]??null,getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,String(v)),removeItem:k=>data.delete(k)};
globalThis.CubeLibrary={list:()=>three,restore:({entries})=>{three=entries;return {added:entries.length}}};
const saveArt=(pixels,name)=>art.push({pixels,name});
test('seed only once for a fresh device; no new solves or duplicates',()=>{
 assert(!S.seed(false,saveArt,'en'));assert(S.seed(true,saveArt,'en'));
 for(const p of ['3x3','2x2','pyraminx']){const rows=S.rows(p);assert.equal(rows.length,3);assert(rows.every(e=>!S.finished(e)));assert(S.pick(p));assert.equal(new Set(rows.map(r=>r.cube)).size,3)}
 assert.equal(art.length,1);assert.equal(art[0].name,'Boat at sea');assert(!S.seed(true,saveArt,'en'));three=[];art=[];assert(!S.seed(true,saveArt,'en'));assert.equal(three.length,0);assert.equal(art.length,0);
});
test('helped attempts are not completion, actual independent solves or real times are',()=>{assert(!S.finished({mine:{helped:true},attempts:[{helped:true}]}));assert(S.finished({mine:{helped:false}}));assert(S.finished({real:[{ms:1000}]}));assert(S.finished({screen:[{helped:false}]}));});
console.log(`${tests} starter tests passed`);
