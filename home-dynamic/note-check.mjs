import assert from 'node:assert/strict';
import fs from 'node:fs';
import {mount} from './mount.mjs';
const data=JSON.parse(fs.readFileSync(new URL('./design/tiles.json',import.meta.url)));
class E {
 constructor(tag='div'){this.tag=tag;this.children=[];this.dataset={};this.style={};this.attrs={};this.classList={toggle(){}}}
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
const note=e=>walk(e).find(e=>e.className==='ch-note');
const get=cls=>walk(root()).find(e=>e.className===cls);
assert.equal(note(tile('learn')).textContent,'Next: First two layers');
assert.match(tile('learn').attrs['aria-label'],/Next: First two layers/);
assert.equal(note(tile('parFiveSolve')).textContent,'<b>3 of 5</b>\n7 days in a row');
assert.equal(note(tile('parFiveSolve')).children.length,0);
assert.equal(note(tile('myArt')),undefined);
assert.equal(note(tile('myStats')),undefined);
assert.equal(note(tile('rateMe')),undefined);
assert(walk(tile('rateMe')).some(e=>e.className==='ch-sub'));
tile('learn').onclick();assert.deepEqual(calls.pop(),['learn',{puzzle:'3x3'}]);
get('ch-next').onclick();assert.equal(note(tile('learn')).textContent,'Lesson 2');
tile('learn').onclick();assert.deepEqual(calls.pop(),['learn',{puzzle:'2x2'}]);
get('ch-prev').onclick();lang='cy';ui.redraw();assert.match(note(tile('learn')).textContent,/Gwers nesaf/);
mode='none';ui.redraw();assert(tiles().every(e=>!note(e)));delete host.note;ui.redraw();assert(tiles().every(e=>!note(e)));
ui.close();console.log('14 progress assertions passed (actual mount, simulated DOM)');
