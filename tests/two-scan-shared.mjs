// Shared scanner model/camera workflow regression. Run from this branch: node tests/two-scan-shared.mjs [path/to/v80-face-scan.js]
// Synthetic frames and fake DOM/media; real phone camera and layout must be tested independently.
import fs from 'node:fs';
async function suite(source,modelSource,baseline,complete,big){
 const assert=(ok,msg)=>{if(!ok)throw Error(msg)},eq=(a,b,msg)=>assert(JSON.stringify(a)===JSON.stringify(b),msg+': '+JSON.stringify(a)+' != '+JSON.stringify(b));
 const model=new Function(modelSource.replace(/^export /gm,"")+"\nreturn {replay,turn,solved,decode}")();
 const {replay,decode,solved}=model,api={};new Function("globalThis",source)(api);
 const {vision,twoPosition}=api.FaceScan,v2=vision(2),v3=vision(3),frame="URFDLB",order="LFRBUD",holds=["","y","y y","y y y","y y y x'","y y y x"];
 const toLegacy={U:"U",R:"F",F:"L",D:"D",L:"B",B:"R"},names={U:"White",F:"Red",L:"Green",D:"Yellow",B:"Orange",R:"Blue"};
 const rgb={U:[230,232,229],F:[220,25,40],L:[10,172,82],D:[245,215,25],B:[244,115,15],R:[25,90,210]};let seed=456;
 const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 function crop(n,row,cast=[1,1,1],tx=0,ty=0,cx=90,cy=90,r=n===2?32:22,mark=null){
  const data=new Uint8ClampedArray(180*180*4);
  for(let y=0;y<180;y++)for(let x=0;x<180;x++){
   const u=(x-90-tx*(y-90)-(cx-90))/r,v=(y-90-ty*(x-90)-(cy-90))/r;let colour=[42,53,65];
   if(Math.abs(u)<n&&Math.abs(v)<n){const i=Math.floor((u+n)/2),j=Math.floor((v+n)/2);colour=Math.min(Math.abs((u+n)%2),2-Math.abs((u+n)%2),Math.abs((v+n)%2),2-Math.abs((v+n)%2))<.075?[10,12,16]:rgb[row[j*n+i]]}
   if(mark){const {tile,id,kind='centre'}=mark,du=u-(2*(tile%n)-(n-1)),dv=v-(2*Math.floor(tile/n)-(n-1));
    if(kind==='centre'&&Math.abs(du)<.57&&Math.abs(dv)<.57||kind==='edge'&&du>.50&&du<.89&&Math.abs(dv)<.72)colour=rgb[id]}
   const p=4*(180*y+x);for(let k=0;k<3;k++)data[p+k]=colour[k]*cast[k]+(rand()-.5)*4;data[p+3]=255
  }return data
 }
 let baselineCases=0,oldV2=null,unchangedPlain2=0;
 if(baseline){
  const old={};new Function("globalThis",baseline.replace("globalThis.FaceScan=Object.freeze({mount});","globalThis.FaceScan=Object.freeze({mount,vision:FaceVision});"))(old);
  if(typeof old.FaceScan.vision==='function')oldV2=old.FaceScan.vision(2);
  for(let i=0;i<48;i++){const row=Array.from({length:9},()=>frame[Math.floor(rand()*6)]).join(""),data=crop(3,row,[.8+rand()*.2,.8+rand()*.2,.8+rand()*.2],(rand()-.5)*.12,(rand()-.5)*.12,86+rand()*8,86+rand()*8,20+rand()*4);const baselineVision=typeof old.FaceScan.vision==='function'?old.FaceScan.vision(3):old.FaceScan.vision;const a=baselineVision.read(data,null,true),b=v3.read(data,null,true);eq(a,b,"3×3 baseline");let h={},j={};for(const t of a.tiles){eq(baselineVision.add(h,t),v3.add(j,t),"3×3 temporal");eq(baselineVision.calibrated(t,{}),v3.calibrated(t,{}),"3×3 calibration")}baselineCases++}
 }
 const lighting=[];
 for(const cast of [[1,1,1],[1.15,.78,.58],[.64,.86,1.18]]){
  const samples=[...frame].map(id=>({rgb:rgb[id].map((x,j)=>Math.min(255,Math.round(x*cast[j]))),light:false,confirmed:true})),refs=v2.palette(samples,[...frame],false,-1);eq(Object.keys(refs).length,6,"confirmed palette");
  eq(v2.palette(samples.map(x=>({...x,confirmed:false})),[...frame],false,-1),{},"unconfirmed palette");
  eq(v2.palette(samples,[...frame],true,-1),{},"torch isolation");
  let correct=0,uncertain=0;
  for(let i=0;i<48;i++){const row=Array.from({length:4},()=>frame[Math.floor(rand()*6)]).join(""),data=crop(2,row,cast,(rand()-.5)*.12,(rand()-.5)*.12,86+rand()*8,86+rand()*8,29+rand()*5),a=v2.read(data);if(oldV2){const old=oldV2.read(data);eq(a.tiles,old.tiles,"ordinary 2×2 readings unchanged");eq(a.grid.ok,old.grid.ok,"ordinary 2×2 alignment unchanged");unchangedPlain2++}if(!a.grid.ok){uncertain++;continue}
   assert(a.tiles.map(t=>v2.calibrated(t,{})).every(t=>t.q<=.55),"no unverified certainty");const t=a.tiles.map(t=>v2.calibrated(t,refs));if(t.some(t=>t.q<.68)){uncertain++;continue}
   eq(t.map(t=>t.id).join(""),row,"wrong confident calibration");correct++;
  }assert(correct>=35,"too many uncertain faces");lighting.push({cast,correct,uncertain})
 }
 // Distinguish cool white from blue without first needing a calibrated palette.
 for(const cast of [[.64,.86,1.18],[.72,.88,1.10],[1.15,.88,.64]])for(const [n,vision,row] of [[2,v2,"URRU"],[3,v3,"URULURURU"]]){
  const read=vision.read(crop(n,row,cast));assert(read.grid.ok,"cool grid");eq(read.tiles.map(t=>t.id).join(""),row,"cool white versus blue");
 }
 // A broad blue printed logo on a white 2×2 sticker is not a blue sticker.
 // Its surrounding white border must agree on all four sides. Real blue,
 // and blue with central or one-edge reflections, must not be promoted to white.
 for(const cast of [[1,1,1],[.64,.86,1.18],[1.15,.88,.64]])for(let tile=0;tile<4;tile++){
  const row=Array.from({length:4},(_,i)=>i===tile?'U':'R').join('');
  const logo=v2.read(crop(2,row,cast,.045,-.035,87,93,31,{tile,id:'R'}));
  assert(logo.grid.ok,'logo grid');eq(logo.tiles.map(t=>t.id).join(''),row,'2×2 GAN-style blue logo on white');
  assert(logo.tiles[tile].q<=.58,'conflicting logo evidence must be ringed');
  const blue=v2.read(crop(2,'RRRR',cast,.045,-.035,87,93,31));eq(blue.tiles.map(t=>t.id).join(''),'RRRR','genuine blue remains blue');
  const glare=v2.read(crop(2,'RRRR',cast,.045,-.035,87,93,31,{tile,id:'U',kind:'edge'}));
  eq(glare.tiles[tile].id,'R','one-sided reflection is not a white border');
  const centreGlare=v2.read(crop(2,'RRRR',cast,.045,-.035,87,93,31,{tile,id:'U'}));
  eq(centreGlare.tiles[tile].id,'R','true blue around a white centre reflection remains blue');
  assert(centreGlare.tiles[tile].q<=.58,'reflection must be ringed');
 }
 // Additional synthetic prints. Keep these separate from the original
 // GAN, glare and random baseline fixtures above.
 let logoCases=0;
 for(const [n,v] of [[2,v2],[3,v3]])for(let tile=0;tile<n*n;tile++){
  const radius=n===2?32:22,x0=90+(2*(tile%n)-(n-1))*radius,y0=90+(2*Math.floor(tile/n)-(n-1))*radius;
  for(const [ground,ink,shift] of [['U',rgb.F,0],['U',rgb.L,0],['U',rgb.R,.2],['L',rgb.R,0],['D',[10,10,10],0],['R',rgb.U,0],['B',rgb.F,0],['F',rgb.B,0],['U',null,0]]){
   const row=Array.from({length:n*n},(_,i)=>i===tile?ground:'R').join('');
   const data=crop(n,row);
   for(let x=0;x<180;x++)for(let y=0;y<180;y++){
    const dx=(x-x0)/radius-shift,dy=(y-y0)/radius;
    if(Math.max(Math.abs(dx),Math.abs(dy))<.57)data.set(ink??(dy>0?rgb.L:dx<0?rgb.R:rgb.F),(180*y+x)*4);
   }
   const read=v.read(data,null,true),t=read.tiles[tile];
   eq(read.tiles.map(p=>p.id).join(''),row,'print on '+n+' tile '+tile+' ink '+ink+' shift '+shift);
   if(t.perimeter){
    assert(t.q<.58,'logo stays ringed');eq(v.calibrated(t,{},true),t,'calibration must preserve flag')
   }
   logoCases++
  }
 }
 // An oversized off-centre patch crosses one inner edge. It cannot
 // be silently accepted as the plastic colour.
 const offset=crop(2,'URFD');
 for(let x=42;x<=86;x++)for(let y=36;y<=80;y++)offset.set(rgb.R,(180*y+x)*4);
 const suspect=v2.read(offset).tiles[0];assert(suspect.id==='U'||suspect.q<=.55,'flag incomplete border');
 const raw=(start,k)=>[...replay(start,holds[k]).slice(8,12)].map(v=>toLegacy[v]);
 const cameraValues=start=>{const values=Array(24).fill("?");holds.forEach((_,k)=>{let row=raw(start,k);if(k===4)row.reverse();values.splice(4*frame.indexOf(order[k]),4,...row)});return values};
 let orientation=0;
 for(let i=0;i<400;i++){let start=replay(solved,Array.from({length:18},()=>frame[Math.floor(rand()*6)]+["","'","2"][Math.floor(rand()*3)]));start=replay(start,["x","y","z"].map(m=>m+["","'","2"][Math.floor(rand()*3)]));eq(twoPosition(cameraValues(start)),start,"hold");decode(start);const four=cameraValues(start).map((v,i)=>"UD".includes(frame[i>>2])?"?":v);eq(complete(twoPosition(four)),start,"four sides give the same cube, held the same way");orientation++}
 // Exercise the actual mount, camera loop, UI handlers and decoder in a deterministic fake DOM/media session.
 // This does not emulate CSS layout, real browser touch or a physical camera.
 function environment(){
  let ms=0,seq=0,timers=new Map(),image=crop(2,"UUUU"),stops=0,opens=0;const pen={clearRect(){},beginPath(){},moveTo(){},lineTo(){},stroke(){},arc(){},fill(){},drawImage(){},getImageData(){return {data:image}}};
  class E{
   constructor(tag='div'){this.tag=tag;this.children=[];this.dataset={};this.style={setProperty(){}};this.hidden=false;this.disabled=false;this.currentTime=0;this.readyState=4;this.videoWidth=this.videoHeight=180}
   append(...x){this.children.push(...x)}prepend(...x){this.children.unshift(...x)}replaceChildren(...x){this.children=x}
   setAttribute(k,v){this[k]=v}getAnimations(){return []}animate(){}remove(){}getContext(){return pen}play(){return Promise.resolve()}
   attachShadow(){return view}
  }
  const elements=Object.fromEntries(['exit','reset','over','title','hint','choices','actions','steps','status','camera','scene','cube','count'].map(k=>[k,new E()]));
  const video=new E('video'),canvas=new E('canvas'),view={getElementById:k=>elements[k],querySelector:k=>k==='video'?video:canvas};
  let lit=false;const track={readyState:'live',getSettings:()=>({torch:lit}),getCapabilities:()=>({torch:true}),async applyConstraints(c){lit=!!c.advanced[0].torch},addEventListener(){},stop(){stops++;lit=false;track.readyState='ended'}};
  const stream={getTracks:()=>[track],getVideoTracks:()=>[track]};
  const doc={createElement:t=>new E(t),hidden:false,addEventListener(){}},win={addEventListener(){}},root={};
  new Function("globalThis","document","window","navigator","performance","setTimeout","clearTimeout","matchMedia","AbortController","CubeCheck","CubeComplete",source)(root,doc,win,{mediaDevices:{getUserMedia:async()=>{opens++;track.readyState='live';return stream}}},{now:()=>ms},(fn,delay)=>{const id=++seq;timers.set(id,{fn,time:ms+delay});return id},id=>timers.delete(id),()=>({matches:true}),class{constructor(){this.signal={}}abort(){}},big.CubeCheck,big.CubeComplete);
  const button=(parent,label)=>{const b=elements[parent].children.find(e=>(label==='Confirm'?'faceConfirm'in e.dataset:e.textContent===label)&&!e.hidden);if(label==='Confirm')eq(b?.textContent,'Confirm','uniform review button');assert(b&&!b.disabled,'missing/disabled '+label+' at '+elements.title.textContent);b.onclick()};
  const advance=async n=>{for(let i=0;i<n;i++){ms+=100;video.currentTime+=.1;const due=[...timers].filter(([,v])=>v.time<=ms);for(const [id,v] of due){if(!timers.has(id))continue;timers.delete(id);v.fn()}await Promise.resolve();await Promise.resolve()}};
  return {root,host:new E(),elements,button,advance,stats:()=>({opens,stops}),light:()=>lit,setImage:d=>{image=d}}
 }
 const env=environment(),start=replay(solved,"R U F2 L' D B R2"),expected=cameraValues(start);let output=null;
 env.root.FaceScan.mount(env.host,{size:2,complete,onConfirm:v=>{output=v}});
 eq(env.elements.title.textContent,'Start with any face',"centre-free intro");
 function setSquare(index,id,envOverride=env){
  const env=envOverride;
  const squares=env.elements.cube.children.flatMap(f=>f.children);const b=squares.find(e=>e.dataset.square===frame[Math.floor(index/4)]+(index%4+1));assert(b&&!b.disabled,"editable sticker");
  if(b.ariaLabel.endsWith(' '+names[id]))return;b.onclick();
  if(!env.elements.choices.children.some(e=>e.textContent===names[id]))env.button('choices','Other colours');
  env.button('choices',names[id])
 }
 for(let k=0;k<4;k++){
  const name=['front','right','back','left'][k];
  env.setImage(crop(2,raw(start,k).join(''),[1.15,.78,.58]));
  env.button('actions',k===0?'Start camera':'Scan '+name+' now');if(k===0){await env.advance(1);env.button('actions','Light off');await env.advance(1)}await env.advance(30);
  eq(env.elements.title.textContent,'Check the '+name+' face',"frozen review");if(k<3){eq(env.stats(),{opens:1,stops:0},"camera retained through face "+k);assert(env.light(),"torch retained through face "+k)}
  eq(env.elements.cube.children.flatMap(f=>f.children).filter(b=>!b.disabled).length,4,"all four editable");
  const a=4*frame.indexOf(order[k]);for(let j=0;j<4;j++)setSquare(a+j,k===3&&j===0?frame[(frame.indexOf(expected[a+j])+1)%6]:expected[a+j]);
  env.button('actions','Confirm');
 }
 eq(output,null,"invalid cube refused");
 assert(/can’t all fit/.test(env.elements.status.textContent),"targeted correction offered");
 // One wrong sticker can only be put right in one or two places, and the right one is among them.
 const ringed=()=>env.elements.cube.children.flatMap(f=>f.children).filter(b=>b.className==='ring').length;let marks=ringed();
 // No automatic jumping: the last face stays open; the person may then
 // choose any other scanned face. Saving a face unchanged must stay there.
 eq(env.elements.title.textContent,'Check the left face','do not blame another face');
 for(let side=0;side<4;side++){
  const b=env.elements.steps.children[side];if(!b.disabled)b.onclick();
  const title=env.elements.title.textContent;env.button('actions','Confirm');
  eq(env.elements.title.textContent,title,'stay on user-selected face even if still invalid');
 }

 // Go back to the last side and restore the intentionally incorrect sticker.
 if(env.elements.title.textContent!=='Check the left face'){const b=env.elements.steps.children[3];assert(!b.disabled,"revisit left");b.onclick();marks+=ringed()}
 assert(marks>=1&&marks<=2,'one or two rings, not '+marks);eq(env.elements.steps.children.length,4,'four sides');
 const a=4*frame.indexOf(order[3]);setSquare(a,expected[a]);env.button('actions','Confirm');
 eq(output,start,"confirmed exact physical hold");assert(env.stats().stops>0,"camera closed");eq(env.stats(),{opens:1,stops:1},"single uninterrupted four-side camera session");

 // Two stickers swapped between sides: refused, and still refused until both are right.
 const pairEnv=environment(),left=4*frame.indexOf(order[3]),front=4*frame.indexOf(order[0]);let pick;
 for(let i=0;i<4&&!pick;i++)for(let j=0;j<4&&!pick;j++){const v=expected.slice();[v[front+i],v[left+j]]=[v[left+j],v[front+i]];if(v[front+i]!==v[left+j]&&!complete(twoPosition(v.map((x,k)=>'UD'.includes(frame[k>>2])?'?':x))))pick={v,i:front+i,j:left+j}}
 let pairOutput=null;const swapped=pick.v;
 pairEnv.root.FaceScan.mount(pairEnv.host,{size:2,complete,onConfirm:v=>{pairOutput=v}});
 pairEnv.button('actions','Enter by hand');
 for(let k=0;k<4;k++){
  if(k>0){pairEnv.button('actions','Scan '+['front','right','back','left'][k]+' now');pairEnv.button('actions','Enter by hand');await Promise.resolve();await Promise.resolve()}
  const a=4*frame.indexOf(order[k]);for(let j=0;j<4;j++)setSquare(a+j,swapped[a+j],pairEnv);
  pairEnv.button('actions','Confirm');
 }
 eq(pairOutput,null,"swapped pair refused");
 for(const [side,i] of [[0,pick.i],[3,pick.j]]){
  if(pairEnv.elements.title.textContent!=='Check the '+['front','right','back','left'][side]+' face')pairEnv.elements.steps.children[side].onclick();
  eq(pairOutput,null,"not accepted half mended");setSquare(i,expected[i],pairEnv);pairEnv.button('actions','Confirm')
 }
 eq(pairOutput,start,"mended pair returns exact hold");
 // Embedded PuzzleScan contract; no full-screen host or second selector.
 const embedded=environment();let embeddedOutput=null,manualCalls=0;
 const mounted=embedded.root.PuzzleScan.mount(embedded.host,{puzzle:'2x2',complete,onConfirm:v=>{embeddedOutput=v},onManual:()=>manualCalls++});
 eq(mounted.started,false,'not started until capture');
 // No intermediate button presses. Simulate a person leaving the old face
 // in view for 4.5 seconds, then briefly moving it out of the camera.
 const freeSquare=async(e,rows,{slow=false,makeFrame=(row,k)=>crop(2,row)}={})=>{
  e.setImage(makeFrame(rows[0],0));e.button('actions','Start camera');
  for(let k=0;k<rows.length;k++){
   let iterations=0;
   while(e.elements.steps.children[k]['aria-current']==='true'&&!(k===rows.length-1&&e.elements.title.textContent.startsWith('Check the'))&&iterations++<100){
    assert(e.elements.actions.children.every(b=>b.hidden),'no action while scanning');await e.advance(1)
   }
   assert(iterations<100,'automatically advanced from physical side '+k);
   if(k+1<rows.length){
    if(slow){await e.advance(40);eq(e.elements.steps.children[k+1]['aria-current'],'true','old face cannot be captured as next')}
    e.setImage(new Uint8ClampedArray(180*180*4));await e.advance(6);e.setImage(makeFrame(rows[k+1],k+1))
   }
  }await e.advance(30)
 };
 await freeSquare(embedded,Array.from({length:5},(_,k)=>raw(start,k).join('')),{slow:true});
 eq(mounted.started,true,'captured first face');eq(embedded.stats(),{opens:1,stops:1},'one camera for all five faces');
 eq(embeddedOutput,null,'require calculated bottom review');await embedded.advance(30);eq(embedded.elements.title.textContent,'Check the bottom','bottom check after five actual scans');
 eq(embedded.elements.steps.children.length,6,'five scanned faces and derived bottom');
 embedded.elements.steps.children[0].onclick();eq(embedded.elements.title.textContent,'Check the front face','can revisit front from bottom');
 embedded.elements.steps.children[5].onclick();eq(embedded.elements.title.textContent,'Check the bottom','can revisit bottom without discarding it');
 const wrong=frame[(frame.indexOf(expected[12])+1)%6];setSquare(12,wrong,embedded);embedded.button('actions','Confirm');eq(embeddedOutput,null,'reject wrong explicit bottom');eq(embedded.elements.title.textContent,'Check the bottom','no automatic blame after invalid bottom');
 embedded.elements.steps.children[2].onclick();const title=embedded.elements.title.textContent;embedded.button('actions','Confirm');eq(embedded.elements.title.textContent,title,'keep selected face while bottom error remains');
 embedded.elements.steps.children[5].onclick();setSquare(12,expected[12],embedded);embedded.button('actions','Confirm');eq(embeddedOutput,start,'embedded exact result');
 mounted.close();mounted.close();eq(manualCalls,0,'no unintended callback');
 // Full hands-free scan of a legal puzzle with a synthetic GAN-style logo.
 const logoEnv=environment();let logoResult=null;logoEnv.root.PuzzleScan.mount(logoEnv.host,{puzzle:'2x2',complete,onConfirm:v=>logoResult=v});
 const logoRows=Array.from({length:5},(_,k)=>raw(start,k).join('')),logoSide=logoRows.findIndex(r=>r.includes('U')),logoTile=logoRows[logoSide].indexOf('U');
 await freeSquare(logoEnv,logoRows,{slow:true,makeFrame:(row,k)=>crop(2,row,[1,1,1],0,0,90,90,32,k===logoSide?{tile:logoTile,id:'R'}:null)});
 eq(logoEnv.stats(),{opens:1,stops:1},'logo scan still hands-free');
 eq(logoEnv.elements.steps.children[logoSide]['aria-current'],'true','logo evidence is flagged on its actual face');
 const logoSquare=logoEnv.elements.cube.children.flatMap(f=>f.children).find(b=>b.dataset.square===order[logoSide]+(logoSide===4?4-logoTile:logoTile+1));
 assert(logoSquare.ariaLabel.endsWith(' White'),'logo square shown as white');
 logoEnv.button('actions','Confirm');logoEnv.button('actions','Confirm');
 eq(logoResult,start,'exact legal result with blue logo');
 const topEnv=environment();let topResult=null;topEnv.root.PuzzleScan.mount(topEnv.host,{puzzle:'2x2',complete,onConfirm:v=>topResult=v});
 const wrongRows=Array.from({length:5},(_,k)=>raw(start,k).join(''));
 wrongRows[4]=wrongRows[4].slice(0,3)+frame[(frame.indexOf(expected[0])+1)%6];
 await freeSquare(topEnv,wrongRows);
 eq(topResult,null,'inconsistent fifth face must be rejected');eq(topEnv.elements.title.textContent,'Check the top face','stay on last scanned top');
 for(const side of [1,3,0,2,4]){const b=topEnv.elements.steps.children[side];if(!b.disabled)b.onclick();const t=topEnv.elements.title.textContent;topEnv.button('actions','Confirm');eq(topEnv.elements.title.textContent,t,'no guessing which scanned face is wrong')}
 setSquare(0,expected[0],topEnv);topEnv.button('actions','Confirm');eq(topEnv.elements.title.textContent,'Check the bottom','fixing actual top enables derived bottom');topEnv.button('actions','Confirm');eq(topResult,start,'independent top verified exact');

 // Identical-looking sides must still work after the real blank interval.
 const alike=replay(solved,"U D'"),sameRows=Array.from({length:5},(_,k)=>raw(alike,k).join(''));
 const alikeEnv=environment();let alikeResult=null;alikeEnv.root.PuzzleScan.mount(alikeEnv.host,{puzzle:'2x2',complete,onConfirm:v=>alikeResult=v});
 await freeSquare(alikeEnv,sameRows,{slow:true});eq(alikeEnv.stats(),{opens:1,stops:1},'identical-looking side transition retains camera');
 alikeEnv.button('actions','Confirm');eq(alikeResult,alike,'alike exact puzzle');
 const manualEnv=environment(),manualHandle=manualEnv.root.PuzzleScan.mount(manualEnv.host,{puzzle:'2x2',complete,onManual:()=>manualCalls++});
 manualEnv.button('actions','Type in the colours');eq(manualCalls,1,'manual fallback callback');manualHandle.close();
 // Both square sizes use the same checking label in all five locales.
 for(const [language,label] of [['en','Confirm'],['cy','Cadarnhau'],['es','Confirmar'],['zh-Hans','确认'],['ja','確認']])for(const size of [2,3]){
  const e=environment(),h=e.root.FaceScan.mount(e.host,{size,complete,language});
  assert(e.elements.title.textContent.length>0,"locale");
  e.setImage(crop(size,size===2?'UUUU':'LLLLLLLLL'));
  e.elements.actions.children.find(b=>b.className==='go').onclick();await e.advance(85);
  eq(e.elements.actions.children.find(b=>'faceConfirm'in b.dataset)?.textContent,label,'localised confirm '+size+' '+language);
  h.close()
 }
 // Real 3×3 workflow: a cool white balance and a broad blue centre logo,
 // plus an earlier side mistake, must NOT make white impossible to capture.
 const three=environment(),real=big.CubeCheck.replay(big.CubeCheck.solved,"U R F2 L B2 D F R U2");let bigResult=null;
 three.root.FaceScan.mount(three.host,{onConfirm:v=>bigResult=v});
 for(let k=0;k<5;k++){
  const f=order[k],a=frame.indexOf(f)*9;let row=real.slice(a,a+9);
  if(f==='U')row=[...row].reverse().join('');
  if(k===0)row=(row[0]==='U'?'R':'U')+row.slice(1);
  const data=crop(3,row,[.64,.86,1.18]);
  if(f==='U')for(let y=76;y<=104;y++)for(let x=76;x<=104;x++)if((x-90)**2+(y-90)**2<13.5**2)data.set([20,56,170],(y*180+x)*4);
  three.setImage(data);
  if(k===0)three.button('actions','Start camera');else three.button('actions','Scan '+names[f].toLowerCase()+' now');
  await three.advance(85);
  eq(three.elements.title.textContent,'Check the '+names[f].toLowerCase()+' face',"hands-free 3×3 review with cool white and logo");
  const expected=f==='U'?[...row].reverse().join(''):row;
  const read=three.elements.cube.children.flatMap(side=>side.children).filter(b=>b.dataset.square?.startsWith(f)).map(b=>b.ariaLabel.split(' ').at(-1));
  eq(read,[...expected].map(c=>names[c]),'exact reviewed cool/blue colour letters '+f);
  if(k<4)three.button('actions','Confirm');
 }
 three.button('actions','Confirm');eq(three.elements.title.textContent,'Check the white face','no automatic suspect-face jump');
 for(const i of [2,3,1,0,4]){const b=three.elements.steps.children[i];if(!b.disabled)b.onclick();const t=three.elements.title.textContent;three.button('actions','Confirm');eq(three.elements.title.textContent,t,'3×3 invalid stays on chosen face');assert(/can’t all fit/.test(three.elements.status.textContent));}
 eq(bigResult,null,'impossible original input not silently accepted');
 const putBig=(f,j,id)=>{const b=three.elements.cube.children.flatMap(side=>side.children).find(b=>b.dataset.square===f+(j+1));assert(b&&!b.disabled,'editable big sticker');if(b.ariaLabel.endsWith(' '+names[id]))return;b.onclick();if(!three.elements.choices.children.some(e=>e.textContent===names[id]))three.button('choices','Other colours');three.button('choices',names[id])};
 three.elements.steps.children[0].onclick();putBig('L',0,real[36]);three.button('actions','Confirm');eq(three.elements.title.textContent,'Check the yellow base','valid correction returns to last face only');
 for(let j=0;j<9;j++)if(j!==4)putBig('D',j,real[27+j]);three.button('actions','Confirm');eq(bigResult,real,'3×3 exact legal result after user-selected corrections');
 // New embedded 3×3: same logo and camera crop, no per-face confirmation.
 const hands=environment();let handResult=null;
 hands.root.PuzzleScan.mount(hands.host,{puzzle:'3x3',onConfirm:v=>handResult=v});
 for(let k=0;k<5;k++){
  const f=order[k],a=frame.indexOf(f)*9,row=f==='U'?[...real.slice(a,a+9)].reverse().join(''):real.slice(a,a+9),data=crop(3,row,[.64,.86,1.18]);
  if(f==='U')for(let y=76;y<=104;y++)for(let x=76;x<=104;x++)if((x-90)**2+(y-90)**2<13.5**2)data.set([20,56,170],(y*180+x)*4);
  hands.setImage(data);if(k===0)hands.button('actions','Start camera');
  // A slow holder keeps the previous face in view until instructed to turn.
  for(let j=0;j<100&&hands.elements.steps.children[k]['aria-current']==='true'&&!hands.elements.title.textContent.startsWith('Check the');j++){
   assert(hands.elements.actions.children.every(b=>b.hidden),'3×3 no actions while scanning');await hands.advance(1)
  }
  if(k<4){eq(hands.elements.steps.children[k+1]['aria-current'],'true','3×3 advanced without a tap');await hands.advance(35);eq(hands.elements.steps.children[k+1]['aria-current'],'true','3×3 wrong centre prevents duplicate')}
 }
 await hands.advance(30);eq(hands.stats(),{opens:1,stops:1},'3×3 camera opened only once');
 // If confidence is low, an available face is offered for manual inspection.
 if(hands.elements.title.textContent!=='Check the yellow base')hands.button('actions','Confirm');
 eq(hands.elements.title.textContent,'Check the yellow base','3×3 logo reached final check');
 hands.elements.steps.children[4].onclick();const ids=hands.elements.cube.children.flatMap(side=>side.children).filter(b=>b.dataset.square?.startsWith('U')).map(b=>b.ariaLabel.split(' ').at(-1));
 eq(ids,[...real.slice(0,9)].map(c=>names[c]),'all nine actual white-face colours including centre logo');
 hands.elements.steps.children[5].onclick();hands.button('actions','Confirm');eq(handResult,real,'hands-free 3×3 exact');
 return {baselineCases,unchangedPlain2,logoCases,lighting,orientation,workflow:env.stats(),verified:'actual mount + simulated frames, correction and validation; no physical camera'}
}
const {finish}=await import('../two/pocket.mjs');
const read=p=>fs.readFileSync(new URL(p,import.meta.url),'utf8');
const big={};new Function('globalThis',read('../cube-check.js'))(big);new Function('globalThis','CubeCheck',read('../solver/complete.js'))(big,big.CubeCheck);
console.log(await suite(read('../face-scan.js'),read('../two/model.mjs'),process.argv[2]?fs.readFileSync(process.argv[2],'utf8'):null,finish,big));
