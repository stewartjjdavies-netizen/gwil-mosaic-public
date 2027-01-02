// Run: node home-dynamic/catalog.test.mjs
import {readFileSync} from 'node:fs';
import {validateCatalogue,projectCatalogue,assertKnownCatalogue} from './catalog.mjs';
const data=JSON.parse(readFileSync(new URL('./design/tiles.json',import.meta.url),'utf8'));
// BEGIN portable tests
let count=0;
function check(value,message){if(!value)throw Error(message);count++}
function rejects(fn,message){let failed=false;try{fn()}catch{failed=true}check(failed,message)}
const copy=x=>JSON.parse(JSON.stringify(x));
const original=JSON.stringify(data);
const ids=validateCatalogue(data);
// Explicit fixture for the v106 capabilities, including disabled future routes.
// Keep both design and capability expectations independent of catalogue data.
const idsExpected='race learn rateMe solveACube moveMaster dailyScramble dailySolve parFiveScramble parFiveSolve dailyMosaic mosaics draw myScrambles myArt myStats myTimes blindSpots blindfolded newFaces chameleon plotTwist memoryCube cubeSlider oneFace unfolded matchTheCube'.split(' ');
const common='race learn rateMe solveACube parFiveScramble parFiveSolve myScrambles myArt myStats myTimes blindSpots blindfolded plotTwist memoryCube unfolded oneFace'.split(' ');
const supported={
 '3x3':[...common,'moveMaster','mosaics','draw','chameleon','cubeSlider'],
 '2x2':[...common,'mosaics','draw','chameleon'],
 pyraminx:[...common,'mosaics','draw']
};
const host={can:(id,puzzle)=>idsExpected.includes(id)?supported[puzzle].includes(id):undefined};
check([...ids].join()===idsExpected.join(),'design reference IDs and order');
assertKnownCatalogue(data,host);count++;
for(const puzzle of Object.keys(supported)){
 const result=projectCatalogue(data,puzzle,host);
 check(result.menu.length===supported[puzzle].length,'visible count '+puzzle);
 check(result.menu.every(t=>supported[puzzle].includes(t.id))&&supported[puzzle].every(id=>result.menu.some(t=>t.id===id)),'all and only host supported '+puzzle);
 check(result.menu.every(t=>t.state==='enabled'&&!('route'in t)&&!('exampleOnly'in t)),'no preview routing '+puzzle);
 check(result.rows.every(r=>r.columns===r.tiles.length&&r.tiles.length>0),'row compaction '+puzzle);
 check(result.rows.flatMap(r=>r.tiles).map(t=>t.id).join()===result.menu.map(t=>t.id).join(),'one ordering '+puzzle);
 check(result.unknown.length===0,'all capabilities known '+puzzle);
}
let view=projectCatalogue(data,'3x3',{can:id=>id==='race'});
check(view.rows.length===1&&view.rows[0].columns===1,'one surviving tile becomes wide');
view=projectCatalogue(data,'3x3',{can:id=>['parFiveScramble','parFiveSolve'].includes(id)});
check(view.rows.length===1&&view.rows[0].columns===2&&view.rows[0].height==='tall','pair height and no gaps');
view=projectCatalogue(data,'3x3',{can:()=>false});
check(!view.rows.length&&!view.menu.length&&!view.unknown.length,'known unavailable hidden without diagnostic');
view=projectCatalogue(data,'3x3',{can:()=>undefined});
check(!view.rows.length&&view.unknown.length===idsExpected.length,'unknown hidden and diagnosed');
rejects(()=>assertKnownCatalogue(data,{can:()=>undefined}),'unknown must fail host contract test');
view=projectCatalogue(data,'3x3',{can:id=>{if(id==='race')throw Error('unknown');return false}});
check(view.unknown.join()==='race'&&!view.menu.length,'throw fails closed');
check(projectCatalogue(data,'2x2',{can:()=>true}).menu.every(t=>t.id!=='dailyMosaic')&&projectCatalogue(data,'pyraminx',{can:()=>true}).menu.every(t=>!['dailyMosaic','chameleon'].includes(t.id)),'puzzle allowlist');
const moved=copy(data);moved.rows[0].tiles.reverse();moved.rows[0].tiles[0].label='Changed label';
view=projectCatalogue(moved,'3x3',host);
check(view.menu[0].id==='learn'&&view.menu[0].titleKey==='home.tile.learn'&&view.menu[0].label==='Changed label','reorder and rename preserve stable ID');
const earlier={can:(id,puzzle)=>puzzle==='2x2'&&id==='learn'?false:host.can(id,puzzle)};
check(!projectCatalogue(data,'2x2',earlier).menu.some(t=>t.id==='learn'),'known unavailable Learn hidden');
check(projectCatalogue(data,'2x2',host).menu.length===projectCatalogue(data,'2x2',earlier).menu.length+1,'host capability reveals Learn without data edit');
for(const p of data.puzzles){
 const view=projectCatalogue(data,p,{can:()=>true});
 check(view.menu.some(t=>t.id==='mosaics'),'Mosaics design gate '+p);
 check(view.menu.some(t=>t.id==='draw'),'Draw design gate '+p);
}
const duplicate=copy(data);duplicate.rows[0].tiles.push(duplicate.rows[0].tiles[0]);
rejects(()=>validateCatalogue(duplicate),'duplicate IDs rejected');
const bad=copy(data);bad.rows[0].tiles[0].puzzles=['4x4'];
rejects(()=>validateCatalogue(bad),'unknown puzzle rejected');
rejects(()=>projectCatalogue(data,'4x4',host),'unknown selected puzzle rejected');
const added=copy(data);added.rows[0].tiles.push({...added.rows[0].tiles[0],id:'futureTile'});
view=projectCatalogue(added,'3x3',host);
check(view.unknown.includes('futureTile')&&!view.menu.some(t=>t.id==='futureTile'),'unregistered tile never opens');
rejects(()=>assertKnownCatalogue(added,host),'unregistered tile fails test');
check(JSON.stringify(data)===original,'projection never mutates catalogue');
for(const n of [1,2,3,4]){
 const sample=copy(data);
 sample.puzzles.push('test-only');
 sample.rows[0].tiles[0].puzzles.push('test-only');
 const order=sample.puzzles.slice(0,n).reverse();
 const dynamic={can:()=>true,puzzles:()=>order};
 assertKnownCatalogue(sample,dynamic);
 check(projectCatalogue(sample,order[0],dynamic).menu[0].id==='race','select from '+n+' puzzles');
 if(n<4)rejects(()=>projectCatalogue(sample,'test-only',dynamic),'unavailable puzzle');
}
for(const order of [[],['3x3','3x3'],['unknown']])rejects(()=>assertKnownCatalogue(data,{...host,puzzles:()=>order}),'invalid list');
const daily=projectCatalogue(data,'3x3',host).rows.filter(r=>r.section==='daily');
check(daily.length===1&&daily[0].tiles.map(t=>t.id).join()==='parFiveScramble,parFiveSolve','existing dailies');
console.log('Home catalogue: '+count+' checks passed');
