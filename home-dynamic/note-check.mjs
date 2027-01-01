import assert from 'node:assert/strict';
import fs from 'node:fs';
import {mount} from './mount.mjs';
const data=JSON.parse(fs.readFileSync(new URL('./design/tiles.json',import.meta.url)));
class E {
 constructor(tag='div'){this.tag=tag;this.children=[];this.dataset={};this.style={setProperty(){}};this.attrs={};this.classList={toggle(){},add(){}}}
 querySelector(){return null}
 getBoundingClientRect(){return {top:0,left:0,width:0,height:0}}
 append(...nodes){this.children.push(...nodes)}
 replaceChildren(...nodes){this.children=nodes}
 setAttribute(k,v){this.attrs[k]=v}
 removeAttribute(k){delete this.attrs[k]}
 attachShadow(){return this.shadowRoot=new E('shadow')}
 getAnimations(){return []}
 contains(){return false}
 addEventListener(){}
 remove(){}
}
const doc={createElement:tag=>new E(tag),documentElement:{lang:'en'}};
globalThis.document=doc;
globalThis.window={matchMedia:()=>({matches:true})};
globalThis.ResizeObserver=class{observe(){}disconnect(){}};
const fixture=new E();fixture.ownerDocument=doc;
const db=new Map(),registry=new Map(['3x3','2x2'].map(id=>[id,()=>({label:()=>id,position:'cube',icon:()=>new E('canvas'),board:()=>({show(){},settle(){},close(){}})})]));
let mode='normal',lang='en',calls=[];
const host={puzzles:()=>['3x3','2x2'],go:(key,ctx)=>calls.push([key,ctx]),can:()=>true,language:()=>lang,storage:{getItem:k=>db.get(k),setItem:(k,v)=>db.set(k,v)},
 note:(key,id)=>{if(mode==='none')return;if(key==='learn')return id==='2x2'?'Lesson 2':lang==='cy'?'Gwers nesaf: Cwblhau’r haen gyntaf':' Next: First two layers ';if(key==='myArt')return 123;if(key==='myStats')throw Error('data unavailable');if(key==='parFiveSolve')return '<b>3 of 5</b>\n7 days in a row';}};
const ui=mount(fixture,host,{data,registry,styles:'/* fixture */'});
const walk=(node)=>[node,...node.children.flatMap(walk)];
const root=()=>fixture.children[0].shadowRoot;
const tiles=()=>walk(root()).filter(e=>e.className==='ch-tile');
const tile=id=>tiles().find(e=>e.dataset.action===id);
// A tile is only there while its section is open.
const show=id=>{const d=walk(root()).find(e=>e.className==='ch-door'&&e.dataset.door===id);if(d.dataset.state!=='open')walk(d).find(e=>e.className==='ch-doorhead').onclick()};
const note=e=>walk(e).find(e=>e.className==='ch-note');
const get=cls=>walk(root()).find(e=>e.className===cls);
show('solve');assert.equal(note(tile('learn')).textContent,'Next: First two layers');
assert.match(tile('learn').attrs['aria-label'],/Next: First two layers/);
show('play');assert.equal(note(tile('myArt')),undefined);show('cube');
assert.equal(note(tile('myStats')),undefined);
// The Par Fives show five marks once one's been played, and what they are until then.
const marks=e=>walk(e).find(e=>e.className==='ch-five');
const none=Array(5).fill(false);host.today=()=>({days:0,played:false,marks:{parFiveScramble:none,parFiveSolve:none}});
show('play');assert.equal(marks(tile('parFiveSolve')),undefined);assert(walk(tile('parFiveSolve')).some(e=>e.className==='ch-sub'));
host.today=()=>({days:2,played:true,marks:{parFiveScramble:[1,0,0,0,0].map(Boolean),parFiveSolve:[1,1,1,0,0].map(Boolean)}});ui.redraw();
assert.equal(marks(tile('parFiveSolve')).children.filter(e=>'on' in e.dataset).length,3);assert.match(tile('parFiveSolve').attrs['aria-label'],/3 \/ 5/);
delete host.today;show('solve');
assert.equal(note(tile('rateMe')),undefined);
assert(walk(tile('rateMe')).some(e=>e.className==='ch-sub'));
tile('learn').onclick();assert.deepEqual(calls.pop(),['learn',{puzzle:'3x3'}]);
const pick=id=>walk(root()).find(e=>e.className==='ch-pick'&&e.dataset.puzzle===id).onclick();
pick('2x2');assert.equal(note(tile('learn')).textContent,'Lesson 2');
tile('learn').onclick();assert.deepEqual(calls.pop(),['learn',{puzzle:'2x2'}]);
pick('3x3');lang='cy';ui.redraw();assert.match(note(tile('learn')).textContent,/Gwers nesaf/);
mode='none';ui.redraw();assert(tiles().every(e=>!note(e)));delete host.note;ui.redraw();assert(tiles().every(e=>!note(e)));
ui.close();console.log('progress assertions passed (actual mount, simulated DOM)');
