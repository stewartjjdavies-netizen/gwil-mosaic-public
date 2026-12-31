// Dependency-free event and state regression tests. These do not replace
// the separate Playwright touch/layout and offline-file browser tests.
import assert from 'node:assert/strict';
import {solved,faceColours,stickers,turn,apply} from '../pyraminx/model.mjs';
import {camera,projectedStickers,candidates,classifySwipe,createBoard,palette as physicalPalette} from '../pyraminx/board.mjs';
import {flatFace,fromMoves} from '../pyraminx/input.mjs';
import {inspect,exactSolve} from '../pyraminx/solver.mjs';
import {installEntry} from '../pyraminx/entry.mjs';
import {installPlayback} from '../pyraminx/playback.mjs';
class Element{
  constructor(){this.dataset={};this.children=[];this.events={};this.attrs={};this.className='';this.value='';this.textContent='';this.style={setProperty(){}};this.hidden=false;this.disabled=false;
    this.classList={add:k=>this.className+=(this.className?' ':'')+k,remove:k=>this.className=this.className.split(' ').filter(x=>x!==k).join(' '),toggle:(k,on)=>on?this.classList.add(k):this.classList.remove(k)};}
  append(...nodes){for(const n of nodes){this.children.push(n);n.parent=this;}}
  replaceChildren(){this.children=[];}
  remove(){this.parent.children=this.parent.children.filter(x=>x!==this);}
  querySelectorAll(selector){return this.children.filter(x=>x.className.split(' ').includes(selector.slice(1)));}
  setAttribute(k,v){this.attrs[k]=v;}
  removeAttribute(k){delete this.attrs[k];}
  addEventListener(k,fn){(this.events[k]??=[]).push(fn);}
  fire(k,data={}){for(const fn of this.events[k]||[])fn({preventDefault(){},...data});}
  click(){this.fire('click');}
  focus(){}
  showModal(){this.open=true;}
  close(){this.open=false;}
}
const elements=new Map();const el=id=>{if(!elements.has(id))elements.set(id,new Element());return elements.get(id);};
globalThis.document={getElementById:el,createElement:()=>new Element(),createElementNS:()=>new Element(),body:new Element(),addEventListener(){}};
globalThis.ResizeObserver=class{observe(){}};
globalThis.matchMedia=()=>({matches:true});globalThis.devicePixelRatio=1;
const canvas=el('board');canvas.clientWidth=320;canvas.clientHeight=256;
const fills=[],joins=[];
const ctx=new Proxy({}, {get:(target,key)=>key==='fill'?()=>fills.push(target.fillStyle):key==='stroke'?()=>joins.push(target.lineJoin):target[key]??(()=>{}),set:(target,key,value)=>(target[key]=value,true)});
canvas.getContext=()=>ctx;
canvas.getBoundingClientRect=()=>({left:0,top:0});canvas.setPointerCapture=()=>{};
let current=solved,notice='',turnCount=0;
const board=createBoard(canvas,m=>{const before=current;current=turn(current,m);turnCount++;board.animate(before,m,current);},s=>notice=s);
const snapshot=()=>canvas.dataset.puzzle,view=()=>JSON.parse(canvas.dataset.view);
board.show(current);
assert(fills.length>0&&fills.every(c=>['#191b20',...Object.values(physicalPalette)].includes(c)),'only flat physical sticker/body colours');
assert(joins.length>0&&joins.every(j=>j==='round'),'all body strokes have rounded joins');
function swipe(kind='tip',cancel=false){
  const cam=camera(canvas.clientWidth,canvas.clientHeight,view());
  const cell=projectedStickers(cam).find(c=>stickers[c.id].kind===kind&&candidates(c.id,cam).some(d=>classifySwipe(c.id,cam,...d.vector.map(x=>x*32)).move===d.move));
  assert(cell,'usable sticker');const dir=candidates(cell.id,cam).find(d=>classifySwipe(cell.id,cam,...d.vector.map(x=>x*32)).move===d.move);
  const [x,y]=cell.centre,[dx,dy]=dir.vector.map(v=>v*32),ev=(clientX,clientY)=>({isPrimary:true,button:0,pointerId:1,clientX,clientY});
  canvas.fire('pointerdown',ev(x,y));canvas.fire('pointermove',ev(x+dx/2,y+dy/2));canvas.fire('pointermove',ev(x+dx,y+dy));canvas.fire(cancel?'pointercancel':'pointerup',ev(x+dx,y+dy));return dir.move;
}
let before=view();const m=swipe('edge');assert.equal(snapshot(),turn(solved,m));assert.deepEqual(view(),before);
const initial= snapshot();swipe('tip',true);assert.equal(snapshot(),initial);
installEntry(()=>current,s=>{current=s;board.show(s);});
const face=i=>{el('face-choice').value=String(i);el('face-choice').fire('change');};
const palette=c=>el('palette').children.find(x=>x.dataset.colour===c).click();
const blank=()=>el('flat-face').children.filter(x=>x.dataset.blank==='true').length;
const submit=()=>el('entry-form').fire('submit');
el('colours').click();assert.equal(blank(),9);assert(el('flat-face').children.every(b=>b.children[0].attrs['aria-hidden']==='true'&&b.children[0].children[0].attrs.d.includes(' Q')));el('fill-current').click();assert.equal(blank(),0);
el('clear-colours').click();palette('G');el('flat-face').children[0].click();assert.equal(blank(),8);
el('cancel-entry').click();el('colours').click();assert.equal(blank(),8);el('clear-colours').click();submit();assert.match(el('entry-error').textContent,/36 stickers/);assert.equal(current,initial);
face(0);const labels=Object.fromEntries(el('flat-wrap').children.map(x=>[x.className,x.textContent]));
assert.equal(labels['corner-label bottom'],'B');assert.equal(labels['corner-label upper-left'],'L');assert.equal(labels['corner-label upper-right'],'R');assert.match(el('face-guide').textContent,/Tip the top away/);
const flat=flatFace(0);assert(flat.inverted);assert(el('flat-face').className.split(' ').includes('inverted'));
for(const [axis,expected] of [[1,[0,0]],[2,[1,0]],[3,[.5,1]]])assert(flat.cells.find(c=>stickers[c.id].bands[axis]===2).points.some(p=>p[0]===expected[0]&&p[1]===expected[1]));
const typed=fromMoves("R U' L B r u' B' l");
const scheme='GRBY',coloured=[...typed].map(c=>scheme[faceColours.indexOf(c)]).join('');
function paintAll(s){for(const i of [3,1,2,0]){face(i);for(const cell of flatFace(i).cells){palette(s[cell.id]);el('flat-face').children.find(x=>Number(x.dataset.sticker)===cell.id).click();}}}
const a=stickers.filter(s=>s.kind==='edge'&&s.bands[0]===1&&s.bands[1]===1).map(s=>s.id);
const b=stickers.filter(s=>s.kind==='edge'&&s.bands[0]===1&&s.bands[2]===1).map(s=>s.id);
const invalid=[...solved];for(let i=0;i<2;i++)[invalid[a[i]],invalid[b[i]]]=[invalid[b[i]],invalid[a[i]]];
assert.match(inspect(invalid.join('')).reason,/odd edge permutation/);
paintAll(invalid.join(''));submit();assert.match(el('entry-error').textContent,/Edges appear swapped/);assert.equal(current,initial);
paintAll(coloured);submit();assert.equal(current,coloured);assert.equal(snapshot(),coloured);
el('colours').click();assert.equal(blank(),9);el('cancel-entry').click();
el('type').click();el('notation').value="R2";submit();assert.match(el('entry-error').textContent,/Invalid turn/);assert.equal(current,coloured);el('cancel-entry').click();
let workers=[];globalThis.Worker=class{constructor(){workers.push(this);}postMessage(data){this.data=data;}terminate(){this.terminated=true;}answer(){this.onmessage({data:{id:this.data.id,kind:'answer',answer:exactSolve(this.data.state)}});}};
installPlayback(board,()=>current,()=>{});
const turnsBefore=turnCount;
el('solve').click();before=view();swipe('tip');assert.notDeepEqual(view(),before);assert.equal(snapshot(),coloured);assert.equal(turnCount,turnsBefore);
const w=workers.at(-1);w.answer();assert(w.terminated);assert.equal(el('solution-result').hidden,false);
const solution=exactSolve(coloured);assert.deepEqual(el('path').children.map(x=>x.textContent),solution.moves);
assert.equal(el('path').children[0].attrs['aria-current'],'step');
before=view();swipe('edge');assert.notDeepEqual(view(),before);assert.equal(snapshot(),coloured);assert.equal(notice,'');
el('next-step').click();assert.equal(snapshot(),turn(coloured,solution.moves[0]));el('back-step').click();assert.equal(snapshot(),coloured);
for(const [i,m] of solution.moves.entries()){el('next-step').click();assert.equal(snapshot(),apply(coloured,solution.moves.slice(0,i+1)));}
assert.equal(snapshot(),solution.goal);assert.equal(current,coloured);
el('restart').click();assert.equal(snapshot(),coloured);
el('exit-solve').click();assert.equal(snapshot(),coloured);before=view();const manual=swipe('tip');assert.equal(snapshot(),turn(coloured,manual));assert.deepEqual(view(),before);
// Cancellation and worker error both leave the editable puzzle intact.
const now=current;el('solve').click();const stale=workers.at(-1);el('exit-solve').click();stale.answer();assert.equal(snapshot(),now);assert(stale.terminated);
el('solve').click();const failed=workers.at(-1);failed.onerror();assert.match(el('solve-status').textContent,/retry/);el('exit-solve').click();assert.equal(snapshot(),now);
console.log('PASS actual board pointer handlers, blank/current/draft input, underside geometry, invalid and 36-colour entry, worker event/replay, orbit and exit, stale response and failure');
