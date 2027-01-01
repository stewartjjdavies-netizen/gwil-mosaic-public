// Synthetic planar scanner colour regression. No user captures, camera
// access, image libraries, or changed cube orientation/legality.
import assert from 'node:assert/strict';
import '../face-scan.js';
const colours={U:[255,255,255],R:[20,101,207],F:[219,24,59],D:[255,223,37],L:[24,174,100],B:[255,131,20]};
const N=180;
const rgb=(id,tint=[1,1,1],light=1)=>colours[id].map((v,i)=>Math.max(0,Math.min(255,Math.round(v*tint[i]*light))));
function frame(size,pattern,tint,light,shine=0){
 const data=new Uint8ClampedArray(N*N*4);
 const start=24,step=132/size;
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){
  const gx=Math.floor((x-start)/step),gy=Math.floor((y-start)/step);
  const inside=gx>=0&&gy>=0&&gx<size&&gy<size&&x-start-gx*step>=2&&y-start-gy*step>=2&&x-start-gx*step<step-2&&y-start-gy*step<step-2;
  const c=inside?rgb(pattern[gy*size+gx],tint,light).map(v=>Math.round(v*(1-shine)+255*shine)):[18,20,23];
  data.set([...c,255],4*(y*N+x));
 }
 return data;
}
function refsFor(vision,size,tint,light,ids='BF',torch=false,confirmed=true){
 const area=size*size;
 const samples=Array.from({length:area*6},()=>null),values=Array(area*6).fill('?');
 [...ids].forEach((id,i)=>{
  const k=i*area;values[k]=id;samples[k]={rgb:rgb(id,tint,light),light:torch,confirmed};
 });
 return {samples,values,refs:vision.palette(samples,values,torch,-1)};
}
function vote(vision,tile){let result,hist={};for(let i=0;i<8;i++)result=vision.add(hist,tile);return result}
// Reflections are a white component added to a correctly classified patch.
// Use the genuine sampler, palette and temporal voter. High-confidence
// correct 3×3 colours must retain their original confidence under shine.
let preserved=0,bright=0;
const preservedPairs=[];
const glazed=FaceScan.vision(3);
for(const tint of [[1,1,1],[1,.8,.5],[.82,1.03,1.08]]){
 const {refs}=refsFor(glazed,3,tint,.75);
 for(const light of [.64,.75,.86])for(const shine of [0,.06,.12,.18,.25]){
  const pattern='BFRLUDRFB',shot=glazed.read(frame(3,pattern,tint,light,shine));
  assert(shot.grid.ok,'shine fixture must locate the actual grid');
  for(let i=0;i<pattern.length;i++){
   const raw=shot.tiles[i];
   if(!'BF'.includes(pattern[i])||raw.id!==pattern[i]||raw.q<=.76)continue;
   const fixed=glazed.calibrated(raw,refs);
   assert(vote(glazed,fixed).sure,`confident correct ${raw.id} must not gain a ring under ${shine} shine, tint ${tint}, light ${light}`);
   preservedPairs.push([fixed,raw]);
   preserved++;if(shine>=.12)bright++;
  }
 }
}
assert(preserved>=100&&bright>=50,'shine confidence test must not be vacuous');
for(const [fixed,raw] of preservedPairs)assert.deepEqual(fixed,raw,'a decisive agreeing pair must not change a confident 3×3 reading');
console.log(`PASS ${preserved} correct high-confidence 3×3 warm readings retained, including ${bright} with 12–25% shine`);
let evaluated=0,changed=0,manual=0;
for(const size of [2,3]){
 const v=FaceScan.vision(size);
 const pattern=size===2?'BFRL':'BFRLUDRFB';
 // Green-heavy / dim-blue casts deliberately cross the raw hue boundary;
 // test several exposures: the paired references came from reviewed faces.
 for(const {tint,light} of [
  {tint:[1,.3,.8],light:.55}, {tint:[1,.36,1],light:.7}, {tint:[1,.52,.85],light:.85},
  {tint:[.98,1.1,.55],light:.7}, {tint:[1,1,1],light:1}, {tint:[.82,1.03,1.08],light:.77}
 ]){
  const {refs}=refsFor(v,size,tint,light);
  assert(refs.B&&refs.F,'both confirmed warm references must survive raw hue disagreement');
  const shot=v.read(frame(size,pattern,tint,light));
  assert(shot.grid.ok,`synthetic grid failed, ${size}, ${tint}, ${light}`);
  for(let i=0;i<pattern.length;i++){
   if(!'BF'.includes(pattern[i]))continue;
   const raw=shot.tiles[i],adjusted=v.calibrated(raw,refs),res=vote(v,adjusted);
   evaluated++;
   if(adjusted.id!==raw.id)changed++;
   if(!res.sure)manual++;
   // With close or indistinguishable references, abstaining is preferable
   // to a wrong confident reading. Separated, decisive cases should improve.
   const sep=Math.hypot(...refs.B.map((g,j)=>g-refs.F[j]));
   if(sep>=.16)assert.equal(adjusted.id,pattern[i],`size ${size}, ${tint}, ${light}, ${i}: raw ${raw.id} -> ${adjusted.id}`);
   assert(!res.sure||res.id===pattern[i],'wrong warm suggestion must never become confident');
   if(size===2)assert(!res.sure,'2×2 partial palette must still require review');
  }
 }
 // The opposite crossing: a washed red can enter the orange hue bin.
 // Use two reviewed material swatches with a well-separated green signal.
 const observed={F:[160,55,9],B:[168,103,12]};
 const pairSamples=[{rgb:observed.F,light:false,confirmed:true},{rgb:observed.B,light:false,confirmed:true}];
 const pair=v.palette(pairSamples,['F','B'],false,-1);
 const red=v.calibrated({id:'B',q:1,rgb:[128,44,7]},pair);
 assert.equal(red.id,'F','confirmed pair must also recover red suggested as orange');
 if(size===2)assert(!vote(v,red).sure);
 const tint=[1,.3,.8],light=.65,{samples,values,refs}=refsFor(v,size,tint,light);
 assert.deepEqual(v.palette(samples,values,true,-1),{},'must not transfer references across torch states');
 const absent=v.palette(samples,values,false,0);assert(!absent.B&&absent.F,'exclude currently rescanned reference face');
 const t={id:'F',q:1,rgb:rgb('B',tint,light)};
 const mixed=v.calibrated({...t,q:.35},refs);assert(mixed.q<=.55&&!vote(v,mixed).sure,'weak mixed patch cannot become confident from pair alone');
 const single=v.calibrated(t,{F:refs.F});
 assert.equal(single.id,'F','one reference cannot force the opposite colour');
 const overlapping={F:refs.F,B:refs.F.map((x,j)=>x+(j===1?.04:0))};
 const close=v.calibrated({...t,q:.55},overlapping);
 assert(close.q<=.55&&!vote(v,close).sure,'overlapping references cannot promote a weak reading');
 if(size===3)assert.deepEqual(v.calibrated(t,overlapping),t,'overlap cannot demote an already confident 3×3 reading');
 const midpoint=refs.B.map((x,j)=>Math.round(160*(x+refs.F[j])/2));
 const middle=v.calibrated({id:'F',q:.55,rgb:midpoint},refs);
 assert(middle.q<=.55&&!vote(v,middle).sure,'midpoint cannot promote a weak reading');
 if(size===3){const strong={id:'F',q:1,rgb:midpoint};assert.deepEqual(v.calibrated(strong,refs),strong,'undecided pair cannot demote a confident 3×3 reading')}
 for(const id of ['R','L','D','U']){
  const tile={id,q:1,rgb:rgb(id,tint,light)};
  assert.equal(v.calibrated(tile,refs).id,id,'warm pair must not remap other colours');
 }
 // Established full six-colour palette is still allowed to mark a
 // separated, same-light match confident on a 2×2.
 const full=refsFor(v,size,[1,1,1],.65,'URFDLB').refs;
 const definite=v.calibrated({id:'F',q:1,rgb:rgb('B',[1,1,1],.65)},full);
 assert.equal(definite.id,'B');assert(vote(v,definite).sure);
 if(size===2)assert.deepEqual(refsFor(v,size,tint,light,'BF',false,false).refs,{},'unconfirmed 2×2 readings cannot establish calibration');
}
console.log(`PASS ${evaluated} warm sticker readings, ${changed} improved raw suggestions, ${manual} deliberately left for review; both puzzle sizes`);
console.log('PASS reference separation, ambiguity, same-torch constraint, other colours, full-palette confidence and confirmation safeguards');
