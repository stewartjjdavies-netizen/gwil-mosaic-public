// node tests/mosaic-chooser.mjs — exercise the gallery with the game host's
// navigation contract, without a camera, storage or browser.
import assert from 'node:assert/strict';
let game,screen;
Object.assign(globalThis,{
 levels:['Easy','Medium','Hard','Expert','Special'],locale:()=>'en',tr:s=>s,
 uiIcon:()=>'',CubeGames:{add:g=>game=g},cubeHost:{text:s=>s},
 side:18,ratings:{18:{Flower:1}},pictureNames:['Flower'],design:()=> 'G'.repeat(324),
 artFor:()=>({Gwil:'G'.repeat(324)})
});
await import('../games/mosaic-pyraminx.js');
await import('../games/mosaic-two.js');
const shelf=MosaicShelf;
const grid={querySelectorAll:()=>[]},page={querySelector:s=>s==='.mosaicShelf'?grid:null,querySelectorAll:()=>[]};
globalThis.document={querySelector:()=>page};
const actions=html=>Array.from(html.matchAll(/mosaicAction" data-(?:act|do)="([^"]+)"/g),m=>m[1]);
for(const saved of [false,true]){
 const first=saved?['myDesigns']:[];
 const drawPage=(_,html)=>{screen={html}};
 shelf.three({box:page,drawPage,mine:saved,card:shelf.lead(true,'startGwil','Gwil',0,36),help:'',open:()=>{}});
 assert.deepEqual(actions(screen.html),[...first,'pickPicture','drawOwn']);
 assert.deepEqual(actions(shelf.actions(true,saved,true)),first);
 assert.match(screen.html,/Start.*Gwil · 0 \/ 36/);
 assert.doesNotMatch(screen.html,/mosaicIntro|newMystery|mosaicTools/);
 if(saved)assert.match(screen.html,/myDesigns"><svg[^>]+><rect .*#40b4fd/);
 for(const puzzle of ['2x2','pyraminx']){
  const py=puzzle==='pyraminx',calls=[];
  globalThis[py?'CubeDrawPyraminx':'CubeDrawTwo']={pictures:n=>saved&&!n?{'own-1':py?CubeMosaicPyraminx.art.pinwheel:'RRRW'}:{},numberOf:()=>1};
  const session=game.open({puzzle,lang:'en',paint:{},load:()=>null,save:()=>assert.fail('gallery wrote progress'),
   page:p=>screen=p,to:route=>calls.push(route)});
  if(py)await new Promise(r=>setImmediate(r));
  assert.deepEqual(actions(screen.html),[...first,'drawOwn']);
  assert.doesNotMatch(screen.html,/mosaicIntro|Carry on/);
  assert.match(screen.html,/data-act="suggest".*Start/);
  if(!saved)assert.match(screen.html,py?/Pinwheel · 0 \/ 6/:/Heart · 0 \/ 9/);
  screen.on.drawOwn();
  if(saved)screen.on.myDesigns();
  assert.deepEqual(calls,saved?['draw','myArt']:['draw']);
  session.leave()
 }
}
const top=shelf.recommendation({}, {}, {}, {done:2,begun:true,count:9},'6:smile',()=>'Smile',()=>{});
assert.match(top.html,/carry.*Continue.*Smile · 2 \/ 9/);
console.log('ok   three galleries, conditional folder, category order, starter, progress and Home destinations');

// Run the host adapter itself with a recording view. Choosing a gallery action
// must use the same Draw as Home, and come back to Mosaics afterwards.
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const source=readFileSync(new URL('../quest.js',import.meta.url),'utf8');
const calls=[],ctx={fillRect(){},fillText(s){calls.push(s)}};
const h={
 window:{MosaicShelf:shelf,draw:(c,px)=>calls.push(px)},box:{...page,querySelector:s=>s==='.hubLead canvas'?{getContext:()=>ctx}:page.querySelector(s)},
 side:18,artFor:()=>({Gwil:'portrait','Happy panda':'panda','Little rocket':'rocket'}),miniArt:{'Little rocket':'rocket'},pictureNames:['Happy panda','Little rocket'],design:id=>h.artFor()[id],
 mystery:()=>false,pictureStats:()=>({completed:h.done,count:36}),done:0,collection:()=>h.saved||[],isFace:item=>item.face,
 openHub(){},refreshMosaics(){},draw:(_,html)=>h.html=html,tr:s=>s,pageHelp:()=>'',homeOpen:(id,puzzle)=>()=>calls.push([id,puzzle]),
 fromMosaics:a=>calls.push('from Mosaics: '+a),runFor:()=>[1],doneTile:Boolean,showBoard:()=>{},selectPicture:id=>calls.push(id),$:()=>({open:false})
};
vm.createContext(h);
vm.runInContext("let hubList=true;"+source.slice(source.indexOf('function buildNow()'),source.indexOf('// Another tab may have drawn'))+
 "function tap(a){switch(a){"+source.slice(source.indexOf(" case 'drawOwn':"),source.indexOf(" case 'pickPicture':"))+"}}",h);
h.pixels='W'.repeat(324);h.saved=[{face:true}];h.mosaicPage();
assert.deepEqual(actions(h.html),['pickPicture','drawOwn']);
assert.equal(calls.pop(),'portrait');h.tap('startGwil');assert.equal(calls.pop(),'Gwil');
h.tap('drawOwn');assert.equal(calls.pop(),'from Mosaics: drawOwn');
h.pixels='custom';h.mosaicPage();assert.equal(calls.pop(),'custom');
// One that's been chosen is the one that's offered, though it hasn't been begun. So is the rocket that the opening sends them to build.
for(const px of ['panda','rocket']){h.pixels=px;h.mosaicPage();assert.match(h.html,/carryOn/);assert.doesNotMatch(h.html,/startGwil/);assert.equal(calls.pop(),px)}
h.pixels='panda';h.done=3;h.saved=[{}];h.mosaicPage();
assert.deepEqual(actions(h.html),['myDesigns','pickPicture','drawOwn']);
assert.match(h.html,/Continue.*Happy panda · 3 \/ 36/);assert.equal(calls.pop(),'panda');
h.mystery=()=>true;h.pixels='secret';h.mosaicPage();
assert.match(h.html,/Mystery build/);assert.doesNotMatch(h.html,/secret|startGwil/);
assert.equal(calls.filter(x=>x==='?').length,35);
console.log('ok   3×3 Gwil, Home Draw, custom picture, progress, saved designs and mystery mask');
