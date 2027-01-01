// Dependency-free artificial frames. No photographs, no browser or camera required.
import assert from 'node:assert/strict';
import {geometry,order,size,alignment,readFace,createSession,classify} from '../pyraminx/scan.mjs';
import {solved,moves,apply} from '../pyraminx/model.mjs';
import {inspect,exactSolve} from '../pyraminx/solver.mjs';
const colours={R:[218,32,36],G:[31,178,72],B:[30,104,225],Y:[243,216,31]};
const center=points=>[0,1].map(j=>points.reduce((s,p)=>s+p[j],0)/3);
const cross=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
const inside=(p,a)=>{const q=a.map((v,i)=>cross(v,a[(i+1)%3],p));return q.every(v=>v>=0)||q.every(v=>v<=0)};
const frame=(c=[90,92,97])=>{const data=new Uint8ClampedArray(size*size*4);for(let i=0;i<data.length;i+=4){data.set(c,i);data[i+3]=255}return data};
const paint=(data,points,rgb)=>{
 const min=[0,1].map(j=>Math.max(0,Math.floor(Math.min(...points.map(p=>p[j]))))),max=[0,1].map(j=>Math.min(size-1,Math.ceil(Math.max(...points.map(p=>p[j])))));
 for(let y=min[1];y<=max[1];y++)for(let x=min[0];x<=max[0];x++)if(inside([x,y],points))data.set(rgb,4*(y*size+x));
};
// A geometry fixture independent of the scanner's polygon list: physical rows
// from top to bottom, left to right, in the app's established manual orientation.
const rows={3:[[32],[31,35,30],[29,34,28,33,27]],1:[[14],[13,17,12],[11,16,10,15,9]],2:[[23],[21,26,22],[18,24,19,25,20]],0:[[5,8,4,7,2],[3,6,1],[0]]};
// Inverted underside: the up-pointing centre of the second row is id 6;
// top row alternates down/up/down/up/down. Explicit physical row ids.
const h=150*Math.sqrt(3),top=(size-h)/2,unit=h/3;
function polygons(face){
 let out=[];
 for(let r=0;r<3;r++){
  const n=rows[face][r].length,wide=face===0?2-r:r,first=180-50*(wide+1);
  for(let z=0;z<n;z++){
   const id=rows[face][r][z],cx=first+50*(z+1),y=top+unit*r;
   const down=(z%2===1)!==(face===0);
   const points=down?[[cx-50,y],[cx+50,y],[cx,y+unit]]:[[cx,y],[cx-50,y+unit],[cx+50,y+unit]];
   out.push({id,points})
  }
 }
 return out
}
// Prove the fixed row fixture agrees with outward model geometry, not a
// colour-sorted face or a reflected/rotated camera view.
for(const face of order){
 const expected=polygons(face);
 for(const p of geometry(face)){
  const c=center(p.points),e=center(expected.find(x=>x.id===p.id).points);
  assert(Math.hypot(c[0]-e[0],c[1]-e[1])<1e-6,'oriented sticker '+p.id+' '+c+' vs '+e)
 }
}
function render(cube,face,{light=1,cast=[1,1,1],shine=0,dx=0,dy=0,gap=.88,occlude=false,sx=1,sy=1,roll=0}={}){
 const data=frame();
 for(const {id,points} of polygons(face)){
  const c=center(points),shift=p=>[180+dx+(p[0]-180)*sx-(p[1]-180)*roll,180+dy+(p[1]-180)*sy+(p[0]-180)*roll];
  paint(data,points.map(shift),[14,17,20]);
  const rgb=colours[cube[id]].map((v,i)=>Math.min(255,Math.round(v*light*cast[i]*(1-shine)+255*shine)));
  paint(data,points.map(p=>shift(c.map((v,i)=>v+(p[i]-v)*gap))),rgb)
 }
 if(occlude)for(let y=20;y<340;y++)for(let x=125;x<235;x++)data.set([66,63,60],4*(y*size+x));
 return data
}
let seed=9182;
const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2**32};
let correct=0,unknown=0,accepted=0;
for(let k=0;k<30;k++){
 const map=[...'YBRG'].sort(()=>rand()-.5),base=[...solved].map(c=>map['YBRG'.indexOf(c)]).join('');
 const cube=apply(base,Array.from({length:20},()=>moves[Math.floor(rand()*moves.length)]));
 assert(inspect(cube).ok);
 const scan=createSession();
 for(const face of order){
  const data=render(cube,face,{light:.70+.3*rand(),cast:[1.05,1,.94],shine:.06*rand(),dx:Math.floor(rand()*7)-3,dy:Math.floor(rand()*7)-3});
  const r=scan.capture(data,face);
  assert(r.ok,'aligned frame '+JSON.stringify({face,k,inner:r.inner,outer:r.outer}));
  for(const [i,t] of r.tiles.entries()){
   assert.equal(t.sticker,face*9+i);const expected=cube[t.sticker];
   if(t.id==='?'){unknown++;scan.set(i,expected)}else{assert.equal(t.id,expected,'wrong suggestion '+JSON.stringify(t));correct++}
  }
  assert(scan.confirm());accepted++;
 }
 assert.equal(scan.state,cube);assert(scan.complete);assert(scan.result().ok);
 if(k<5){const solution=exactSolve(scan.state);assert(solution.ok);assert.equal(apply(cube,solution.moves),inspect(cube).goal)}
}
for(const face of order){
 assert(!alignment(frame([31,170,72]),face).ok,'blank flat field');
 assert(!alignment(render(solved,face,{dx:35}),face).ok,'far off-guide');
 assert(!alignment(render(solved,face,{occlude:true}),face).ok,'large occlusion');
 for(const data of [new Uint8ClampedArray(8),frame([240,240,240])])assert.equal(readFace(data,face).tiles.length,0)
}
// Hands cannot align a real puzzle pixel-perfectly: exercise the crop at
// different sizes, offsets and small roll/tilt. Test the resulting letters,
// not just whether an outline was detected. These are generated, not photos.
const offGuide=apply(solved,['U','L','R',"B'",'u']);
for(const f of order)for(const pose of [{dx:12,dy:-12,sx:1.06,sy:1.06},{dx:-10,dy:9,sx:.91,sy:.94},{dx:8,dy:-5,sx:1.04,sy:.94,roll:.045}]){
 const r=readFace(render(offGuide,f,{...pose,light:.68,gap:.95}),f);
 assert(r.ok,'near-guide pose rejected '+JSON.stringify({f,pose,inner:r.inner,outer:r.outer}));
 assert.deepEqual(r.tiles.map(t=>t.id),[...offGuide.slice(f*9,f*9+9)]);
}
// Low-light and warm colour casts reported by the independent room test.
for(const f of order)for(const lighting of [{light:.45,cast:[1,.93,.84]},{light:.62,cast:[1,.81,.58]},{light:.95,cast:[.58,.79,1]}]){
 const r=readFace(render(offGuide,f,{...lighting,dx:8,dy:-5,sx:.94,sy:.94,roll:.045}),f);
 assert(r.ok,'dim/cast capture rejected '+JSON.stringify({f,lighting,inner:r.inner,outer:r.outer}));
 for(const tile of r.tiles)assert(tile.id==='?'||tile.id===offGuide[tile.sticker],'wrong dim/cast suggestion '+JSON.stringify(tile));
}
console.log('Near-guide, dim and stickerless-style captures passed.');
const noise=frame();for(let i=0;i<noise.length;i+=4)noise.set([rand()*255,rand()*255,rand()*255],i);
for(const face of order)assert(!readFace(noise,face).ok,'reject textured false outline');
assert.equal(classify([220,125,18]).id,'?','orange outside supported scheme');
assert.equal(classify([230,230,225]).id,'?','white not guessed');
assert.equal(classify([22,22,40]).id,'?','low brightness not guessed');
const scan=createSession();
assert(!scan.confirm()&&!scan.complete&&!scan.result().ok);
const sample=apply(solved,['U','L','R',"B'",'u']);
for(const face of order){const r=scan.capture(render(sample,face),face);assert(r.ok);assert(scan.confirm())}
assert.equal(scan.state,sample);
assert(scan.review(3));const original=scan.pending.values[0];assert(scan.set(0,original==='R'?'G':'R'));assert(scan.confirm());assert(!scan.result().ok,'reject bad colour count');
assert(scan.review(3));scan.set(0,original);assert(scan.confirm());assert(scan.result().ok);
const saved=scan.state;
assert(scan.review(3));scan.set(0,original==='R'?'G':'R');scan.discard();assert.equal(scan.state,saved,'cancel review leaves prior confirmed face intact');
assert(!scan.capture(frame(),3).ok);assert.equal(scan.state,saved,'failed retake leaves valid state intact');
console.log('Pyraminx guided scan:',accepted,'faces;',correct,'correct suggestions,',unknown,'unknown requiring review; legal solves, orientation, false-outline and retake checks passed.');

// A white reflection covering one sticker remains unknown, rather than being
// accepted as a fifth colour or invented from the other 35.
const reflected=render(sample,3);
const reflectedCell=polygons(3)[0],cc=center(reflectedCell.points);
paint(reflected,reflectedCell.points.map(p=>cc.map((x,i)=>x+(p[i]-x)*.72)),[232,232,232]);
const unknownScan=createSession(),rr=unknownScan.capture(reflected,3);
assert(rr.ok);assert.equal(rr.tiles.find(t=>t.sticker===reflectedCell.id).id,'?');
assert.equal(unknownScan.confirm(),false);
unknownScan.set(reflectedCell.id-27,sample[reflectedCell.id]);assert(unknownScan.confirm());

// Solid marks in the middle of a 100px triangle. Exercise every
// orientation, including the underside in the standalone scanner.
function printed(cube,face,id,ink,width){
 const data=render(cube,face),[cx,cy]=center(polygons(face).find(t=>t.id===id).points);
 for(let y=Math.floor(cy-width/2);y<=cy+width/2;y++)for(let x=Math.floor(cx-width/2);x<=cx+width/2;x++){
  if(Math.hypot(x-cx,y-cy)<width/2)data.set(ink,(y*size+x)*4)
 }
 return data
}
let recovered=0;
for(const face of order)for(const {id} of polygons(face)){
 for(const [ground,ink] of [['B',[245,245,245]],['Y',[10,10,10]],['Y',colours.B]]){
  const cube=sample.slice(0,id)+ground+sample.slice(id+1);
  const r=readFace(printed(cube,face,id,ink,30),face);
  assert(r.ok);assert.equal(r.tiles.map(t=>t.id).join(''),cube.slice(face*9,face*9+9));
  const tile=r.tiles.find(t=>t.sticker===id);
  assert(tile.perimeter&&tile.q<.6,'conflict cannot unlock the next face');recovered++
 }
}
const wide=readFace(printed('Y'.repeat(36),3,35,colours.B,50),3);
assert(wide.ok);assert.equal(wide.tiles.find(t=>t.sticker===35).id,'?','oversized ink cannot silently replace yellow');
console.log('Pyraminx logo positions recovered:',recovered);

// Guide orientation is an actual rigid view of the same model, not
// a separately guessed triangle. Compare every sticker centre after
// normalising the projected face's bounds to the camera guide.
import {basis,projected,turnBasis} from '../pyraminx/scan-guide.mjs';
for(const f of order){
 const shown=projected(basis(f));assert.equal(shown.length,9);assert(shown.every(s=>s.face===f));
 const all=shown.flatMap(s=>s.points),min=[0,1].map(i=>Math.min(...all.map(p=>p[i]))),max=[0,1].map(i=>Math.max(...all.map(p=>p[i])));
 const target=geometry(f).flatMap(s=>s.points),mn=[0,1].map(i=>Math.min(...target.map(p=>p[i]))),mx=[0,1].map(i=>Math.max(...target.map(p=>p[i])));
 for(const p of shown){const c=center(p.points).map((v,i)=>mn[i]+(v-min[i])/(max[i]-min[i])*(mx[i]-mn[i]));assert(Math.hypot(...c.map((v,i)=>v-center(geometry(f).find(s=>s.id===p.id).points)[i]))<1e-6)}
 for(const from of order){for(const t of [0,.25,.5,.75,1]){const b=turnBasis(from,f,t);for(const v of b)assert(Math.abs(Math.hypot(...v)-1)<1e-6);for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)assert(Math.abs(b[i].reduce((n,v,k)=>n+v*b[j][k],0))<1e-6)}}
}
console.log('Animated guide: all 36 sticker orientations match the camera; rigid turn frames verified.');

// Mount the actual UI with an intentionally minimal DOM and media double.
// Browser coverage is in pyraminx-scan-browser.mjs. This checks the logic
// around the genuine mount/render, including late permission resolution.
import {mount} from '../pyraminx/scan.mjs';
import {lastFaces} from '../pyraminx/last-face.mjs';
class Element extends EventTarget{
 constructor(tag,doc){super();this.tagName=tag;this.ownerDocument=doc;this.children=[];this.dataset={};this.style={setProperty(k,v){this[k]=v}};this.attributes={};this.disabled=false;this.textContent='';this.readyState=4;this.videoWidth=size;this.videoHeight=size}
 append(...children){for(const child of children){child.parent=this;this.children.push(child)}}
 prepend(...children){for(const child of children){child.parent=this;this.children.unshift(child)}}
 replaceChildren(...children){this.children=[];this.append(...children)}
 remove(){if(this.parent)this.parent.children=this.parent.children.filter(e=>e!==this)}
 setAttribute(k,v){this.attributes[k]=String(v)}
 querySelector(q){return this.find(e=>q==='[data-pyr-capture]'?'pyrCapture'in e.dataset:q==='[data-pyr-confirm]'?'pyrConfirm'in e.dataset:q==='[data-pyr-status]'?'pyrStatus'in e.dataset:false)}
 find(f){if(f(this))return this;for(const child of this.children){const got=child.find(f);if(got)return got}return null}
 getContext(){return {drawImage(){},clearRect(){},beginPath(){},moveTo(){},lineTo(){},closePath(){},stroke(){},getImageData:()=>({data:liveFrame})}}
 play(){return Promise.resolve()}
 pause(){}
}
class Document extends EventTarget{
 createElement(tag){return new Element(tag,this)}
 createElementNS(ns,tag){const e=this.createElement(tag);e.namespaceURI=ns;return e}
}
class Track extends EventTarget{readyState='live';stop(){this.readyState='ended'}}
let liveFrame=frame(),tracks=[],permission='ok',pendingGrant;
const newStream=()=>{const track=new Track();tracks.push(track);return {getTracks:()=>[track],getVideoTracks:()=>[track]}};
const media={getUserMedia(){if(permission==='deny')return Promise.reject(Error('denied'));if(permission==='delay')return new Promise(r=>pendingGrant=r);return Promise.resolve(newStream())}};
const events=new EventTarget(),globalSaved=Object.fromEntries(['navigator','addEventListener','removeEventListener','requestAnimationFrame','cancelAnimationFrame','setTimeout','clearTimeout','performance'].map(k=>[k,Object.getOwnPropertyDescriptor(globalThis,k)]));
Object.defineProperty(globalThis,'navigator',{configurable:true,value:{mediaDevices:media}});
let frameTick,frameId=0;
Object.assign(globalThis,{addEventListener:events.addEventListener.bind(events),removeEventListener:events.removeEventListener.bind(events),requestAnimationFrame:cb=>{frameTick=cb;return ++frameId},cancelAnimationFrame:()=>{frameTick=null}});
const doc=new Document(),host=doc.createElement('div'),flush=()=>new Promise(r=>setImmediate(r)),click=e=>{assert(e&&!e.disabled);e.dispatchEvent(new Event('click'))};
const byText=text=>host.find(e=>e.tagName==='button'&&e.textContent===text),live=()=>tracks.filter(t=>t.readyState==='live').length;
let confirmed=null,manual=0,controller;
try{
 controller=mount(host,{holds:['one','two','three','four'],onConfirm:c=>confirmed=c,onManual:()=>manual++});
 await flush();assert.equal(live(),1);
 for(const face of order){
  liveFrame=render(sample,face);click(host.querySelector('[data-pyr-capture]'));assert.equal(live(),0,'camera stops for review');
  assert.equal(host.querySelector('[data-pyr-confirm]').textContent,'Confirm');
  click(host.querySelector('[data-pyr-confirm]'));await flush();
  assert.equal(live(),face===0?0:1);
 }
 assert.equal(confirmed,null,'must explicitly approve completed scan');
 click(byText('Solve it'));assert.equal(confirmed,sample);assert.equal(live(),0);assert.equal(host.children.length,0);
 for(const [language,label] of [['en','Confirm'],['cy','Cadarnhau'],['es','Confirmar'],['zh-Hans','确认'],['ja','確認']]){
  controller=mount(host,{language,holds:['one','two','three','four'],onConfirm:()=>assert.fail()});
  await flush();liveFrame=render(sample,order[0]);click(host.querySelector('[data-pyr-capture]'));
  assert.equal(host.querySelector('[data-pyr-confirm]').textContent,label);
  controller.close()
 }
 controller=mount(host,{holds:['one','two','three','four'],onConfirm:()=>assert.fail(),onManual:()=>manual++});await flush();controller.close();assert.equal(live(),0);
 permission='delay';controller=mount(host,{holds:['one','two','three','four'],onConfirm:()=>assert.fail(),onManual:()=>manual++});controller.close();pendingGrant(newStream());await flush();assert.equal(live(),0,'late permission stream stopped');
 permission='deny';controller=mount(host,{holds:['one','two','three','four'],onConfirm:()=>assert.fail(),onManual:()=>manual++});await flush();assert(byText('Try camera again'));click(byText('Enter colours by hand'));assert.equal(manual,1);assert.equal(host.children.length,0);
 permission='ok';controller=mount(host,{holds:['one','two','three','four'],onConfirm:()=>assert.fail(),onManual:()=>manual++});await flush();doc.hidden=true;doc.dispatchEvent(new Event('visibilitychange'));assert.equal(live(),0);assert(byText('Try camera again'));doc.hidden=false;click(byText('Try camera again'));await flush();assert.equal(live(),1);controller.close();assert.equal(live(),0)
 // Exercise the actual timed loop. A brief alignment or a missed frame
 // cannot count toward the uninterrupted hold; manual capture remains.
 liveFrame=frame();controller=mount(host,{holds:['one','two','three','four'],onConfirm:()=>assert.fail(),onManual:()=>manual++});await flush();
 const canvas=host.find(e=>e.tagName==='canvas'),status=()=>host.querySelector('[data-pyr-status]')?.textContent;
 let now=performance.now()+150;
 const tick=()=>{assert(frameTick);const cb=frameTick;frameTick=null;cb(now);now+=125};
 tick();assert.equal(canvas.dataset.aligned,'false');
 liveFrame=render(sample,3);tick();assert.equal(canvas.dataset.aligned,'true');assert.match(status(),/hold still/i);
 tick();tick();assert.equal(live(),1);
 liveFrame=frame();tick();assert.equal(canvas.dataset.aligned,'false');
 liveFrame=render(sample,3);tick();tick();now+=1000;tick();assert.equal(live(),1,'large gap does not count as holding');
 tick();tick();tick();assert.equal(live(),1,'less than half second');
 tick();assert.equal(live(),0,'steady hold automatically captures');assert(host.querySelector('[data-pyr-confirm]'));assert.equal(confirmed,sample);
 assert.equal(frameTick,null,'capture does not schedule a new frame');click(byText('Retake face'));await flush();assert.equal(live(),1);
 // Manual capture still works before the hold elapses.
 click(host.querySelector('[data-pyr-capture]'));assert.equal(live(),0);assert(host.querySelector('[data-pyr-confirm]'));
 controller.close();assert.equal(frameTick,null);
 // Run the embedded engine against the host's shared surface contract.
 // The actual browser test checks shadow DOM layout and the wrapper.
 const makeSurface=host=>{
  const shell=doc.createElement('div'),view=doc.createElement('div'),slots={};
  for(const id of ['camera','count','scene','steps','title','hint','status','actions','choices']){slots[id]=doc.createElement('div');view.append(slots[id])}
  view.getElementById=id=>slots[id];shell.append(view);host.append(shell);return {shell,view}
 };
 controller.close();let embeddedResult=null;
 controller=mount(host,{createSurface:makeSurface,onConfirm:c=>embeddedResult=c,onManual:()=>manual++});
 assert.equal(controller.started,false);assert.equal(live(),0);assert(byText('Start camera'));
 assert.equal(host.find(e=>e.tagName==='svg').children.length,18,'intro must show two faces in 3D');
 // Exercise actual timers and camera frames without waiting in real time.
 const timers=new Map();let timerId=0;Object.defineProperty(globalThis,'performance',{configurable:true,value:{now:()=>now}});
 globalThis.setTimeout=(fn,ms)=>{const id=++timerId;timers.set(id,{fn,at:now+ms});return id};globalThis.clearTimeout=id=>timers.delete(id);
 const stepTime=()=>{now+=125;for(const [id,t] of [...timers])if(t.at<=now&&timers.has(id)){timers.delete(id);t.fn()}if(frameTick){const cb=frameTick;frameTick=null;cb(now)}};
 const faceButton=label=>host.find(e=>e.tagName==='button'&&e.attributes['aria-label']===label);
 const stickerAt=i=>host.find(e=>e.tagName==='polygon'&&e.attributes.role==='button'&&e.attributes['aria-label'].startsWith((i+1)+':'));
 const confirmButton=()=>{const b=host.querySelector('[data-pyr-confirm]');if(b)assert.equal(b.textContent,'Confirm');return b};
 const colourName=c=>({R:'Red',G:'Green',B:'Blue',Y:'Yellow'})[c];
 const scans=async(cube,slow=false,firstFrame=render(cube,3))=>{
  const before=tracks.length;
  liveFrame=firstFrame;click(byText('Start camera'));await flush();
  for(const [i,f] of order.slice(0,3).entries()){
   const active=()=>faceButton('Face '+(i+1)).attributes['aria-current']==='true';
   for(let k=0;k<90&&active()&&!(i===2&&!live());k++){
    assert(!host.querySelector('[data-pyr-capture]')&&!host.querySelector('[data-pyr-confirm]')&&!byText('Scan now'),'no intermediate buttons');
    stepTime()
   }
   assert(controller.started);
   if(i<2){
    assert.equal(faceButton('Face '+(i+2)).attributes['aria-current'],'true','next side automatically selected');
    assert.equal(live(),1,'camera remains open during turn');
    if(slow){for(let k=0;k<36;k++)stepTime();assert.equal(faceButton('Face '+(i+2)).attributes['aria-current'],'true','held old side cannot advance')}
    liveFrame=frame();for(let k=0;k<6;k++)stepTime();liveFrame=render(cube,order[i+1]);
   }
  }
  for(let k=0;k<32&&!confirmButton();k++)stepTime();
  assert.equal(tracks.length,before+1,'one camera opening for the full scan');assert.equal(live(),0,'camera off at final check');
 };
 await scans(sample,true);
 assert.equal(embeddedResult,null);
 assert.equal(lastFaces(sample).length,1);
 // Sticker-first editing after the final check, and replay without the camera.
 click(faceButton('Face 1'));const initial=stickerAt(0).attributes['aria-label'],name=colourName(sample[27]),other=name==='Red'?'Green':'Red';
 click(stickerAt(0));click(byText(other));assert.notEqual(stickerAt(0).attributes['aria-label'],initial);
 click(stickerAt(0));click(byText(name));assert.equal(stickerAt(0).attributes['aria-label'],initial);click(confirmButton());
 click(byText('Replay turn'));for(let k=0;k<32&&!confirmButton();k++)stepTime();assert.equal(live(),0);
 click(confirmButton());assert.equal(embeddedResult,sample);
 controller.close();controller.close();assert.equal(host.children.length,0);assert.equal(live(),0);
 // Suggest the colour but show the actual marked triangle after capture.
 embeddedResult=null;controller=mount(host,{createSurface:makeSurface,onConfirm:c=>embeddedResult=c});
 await scans(sample,false,printed(sample,3,35,[245,245,245],30));
 assert.equal(faceButton('Face 1').attributes['aria-current'],'true');
 assert.equal(stickerAt(8).attributes.stroke,'#ffdf24');
 assert(stickerAt(8).attributes['aria-label'].endsWith(colourName(sample[35])));
 click(confirmButton());click(confirmButton());assert.equal(embeddedResult,sample);
 // If one scanned face is impossible, retain it and offer every other face.
 const badId=Array.from({length:9},(_,i)=>27+i).find(i=>[...'GRBY'].some(c=>c!==sample[i]&&!lastFaces(sample.slice(0,i)+c+sample.slice(i+1)).length));
 const wrong=[...'GRBY'].find(c=>c!==sample[badId]&&!lastFaces(sample.slice(0,badId)+c+sample.slice(badId+1)).length);
 const bad=sample.slice(0,badId)+wrong+sample.slice(badId+1);
 embeddedResult=null;controller=mount(host,{createSurface:makeSurface,onConfirm:c=>embeddedResult=c});
 await scans(bad);
 assert.equal(faceButton('Face 3').attributes['aria-current'],'true');
 assert(!faceButton('Face 1').disabled&&!faceButton('Face 2').disabled&&!faceButton('Bottom').disabled);
 assert.match(status(),/Choose any face/);
 click(faceButton('Face 2'));click(confirmButton());
 assert.equal(faceButton('Face 2').attributes['aria-current'],'true','do not force another face after unsuccessful correction');
 click(faceButton('Bottom'));assert(confirmButton().disabled,'invalid state cannot finish');
 click(faceButton('Face 1'));click(stickerAt(badId-27));click(byText(colourName(sample[badId])));
 const fixedLabel=stickerAt(badId-27).attributes['aria-label'];
 // Selecting another face must retain even an unconfirmed edit, without
 // treating it as checked. A save on the other face must use the new colours.
 click(faceButton('Face 3'));click(faceButton('Face 1'));
 assert.equal(stickerAt(badId-27).attributes['aria-label'],fixedLabel,'unsaved sticker correction survives switching faces');
 click(faceButton('Face 3'));click(confirmButton());
 assert.equal(faceButton('Bottom').attributes['aria-current'],'true');click(confirmButton());assert.equal(embeddedResult,sample);
 // Ambiguity is an explicit unknown, not a guess. One real sticker resolves it.
 let ambiguous=null;
 for(let i=0;i<1000&&!ambiguous;i++){const cube=apply(solved,Array.from({length:15},()=>moves[Math.floor(rand()*moves.length)]));if(lastFaces(cube).length===3)ambiguous=cube}
 assert(ambiguous);embeddedResult=null;controller=mount(host,{createSurface:makeSurface,onConfirm:c=>embeddedResult=c});
 await scans(ambiguous);assert(confirmButton().disabled);
 const id=Array.from({length:9},(_,i)=>i).find(i=>new Set(lastFaces(ambiguous).map(c=>c[i])).size===3);
 click(stickerAt(id));click(byText(colourName(ambiguous[id])));click(confirmButton());assert.equal(embeddedResult,ambiguous);
 // Switching away while requesting a camera cannot leak it.
 permission='delay';controller=mount(host,{createSurface:makeSurface,onConfirm:()=>assert.fail(),onManual:()=>assert.fail()});
 click(byText('Start camera'));assert.equal(controller.started,false);controller.close();pendingGrant(newStream());await flush();assert.equal(live(),0);
 console.log('Embedded surface: three entirely hands-free scans with one open camera and slow regrips, inferred bottom, arbitrary-face recovery, ambiguous-bottom correction, started flag and late permission cleanup passed.');
 console.log('Mounted UI: capture→review→confirm all four→solve; stream cleanup, denied permission, late permission and hidden page passed; interrupted/steady holds, manual override and retake passed.');
}finally{
 controller?.close();
 for(const [k,descriptor] of Object.entries(globalSaved)){if(descriptor)Object.defineProperty(globalThis,k,descriptor);else delete globalThis[k]}
}
