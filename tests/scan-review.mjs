// node tests/scan-review.mjs — no camera, player media, or persistent storage.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import '../cube-check.js';
import '../solver/complete.js';
const source=readFileSync(new URL('../face-scan.js',import.meta.url),'utf8');
let api;
const nodes={};
class Node{
 constructor(){this.style={setProperty(){}};this.dataset={};this.children=[]}
 setAttribute(k,v){this[k]=v}
 append(...v){this.children.push(...v);for(const n of v)if(n.id)nodes[n.id]=n}
 prepend(...v){this.children.unshift(...v)}
 getAnimations(){return []}
 replaceChildren(...v){this.children=v}
 getContext(){return {}}
 getElementById(id){return nodes[id]??=new Node()}
 querySelector(k){return this.getElementById(k)}
 attachShadow(){return new Node()}
 remove(){}
}
const document={createElement:()=>new Node(),addEventListener(){}};
let approved=false;
Function('document','window','confirm','capture',source.replace('mounts.set(host,handle);',`
 capture({capProposal,centreProposal,orangeCentre,read:()=>values.join(''),state:()=>state,
   load(v,raw=[]){values=[...v];next=5;step=4;hasProgress=true;samples=raw;uncertainCapture.add(2);analyse()}});
 mounts.set(host,handle);`))(document,document,()=>approved,a=>api=a);
const mount=language=>FaceScan.mount(new Node(),{embedded:true,language,onConfirm:()=>assert.fail('never save before base confirmation')});
const click=t=>{const b=nodes.actions.children.find(n=>n.textContent===t);assert(b&&!b.disabled,t);b.onclick()};
const spin=(s,i)=>s.slice(0,i)+[6,3,0,7,4,1,8,5,2].map(j=>s[i+j]).join('')+s.slice(i+9);
const S=CubeCheck.solved,real=CubeCheck.replay(S,"F U R B2 D L' F2 U2 R' D2".split(' '));
const five=s=>s.slice(0,27)+'????D????'+s.slice(36);
mount('en');
for(const s of [five(real),real]){
 for(let a=0;a<4;a++)for(let b=0;b<4;b++){
  let entry=s;for(let x=0;x<a;x++)entry=spin(entry,0);for(let x=0;x<b;x++)entry=spin(entry,27);
  if(CubeComplete.fits(entry).count)continue;
  assert.equal(api.capProposal([...entry])?.cube,real)
 }
}
assert.equal(api.capProposal([...S]),null);
const wrong=five(spin(real,0));
api.load(wrong);assert.equal(api.state(),'proposal');assert.equal(api.read(),wrong);
click('Check faces');assert.equal(api.read(),wrong);assert.equal(nodes.steps.children.length,6);
for(let i of [0,1,2,3,5,4]){
 nodes.steps.children[i].onclick();assert.equal(nodes.scene.className,'compare');
 assert(!nodes.cube.children.flatMap(e=>e.children).some(b=>b.className==='ring'));
 assert(!nodes.steps.children.some(b=>b.className?.includes('doubtful')))
}
click('Confirm');assert.equal(api.state(),'review','do not ask again after refusal');
nodes.reset.onclick();assert.equal(api.read(),wrong);approved=true;nodes.reset.onclick();assert.equal(api.state(),'intro');
api.load(wrong);click('Use this cube');assert.equal(api.read(),real);assert.equal(api.state(),'base');
const patch=(rgb,light=false)=>({rgb,light}),red=patch([120,12,10]),dim={id:'F',rgb:[110,26,8],q:.45};
assert(api.orangeCentre(dim,red,false));assert(!api.orangeCentre(dim,red,true));
assert(!api.orangeCentre({...dim,rgb:[200,32,29]},red,false));
assert(!api.orangeCentre({...dim,rgb:[210,175,162]},red,false));
const colours={F:[120,12,10],B:[110,26,8],R:[25,60,185],L:[12,120,56]};
const raw=[...real].map(k=>colours[k]&&patch(colours[k]));
let bad=[...five(real)];
for(const [a,b] of [['F','B'],['B','F'],['R','L'],['L','R']]){
 const i=bad.findIndex((c,i)=>c===a&&i%9!==4&&real[i]===a);bad[i]=b;
 assert.equal(api.centreProposal(bad,raw,new Set([i]))[i],b);
 assert.equal(api.centreProposal(bad,raw.map((v,j)=>j===i?{...v,light:true}:v),new Set())[i],b)
}
assert.equal(api.centreProposal(bad,raw,new Set()).join(''),five(real));
api.load(bad,raw);assert.equal(api.state(),'proposal');assert.equal(api.read(),bad.join(''));click('Use this cube');assert.equal(api.read(),real);
for(const language of ['cy','es','ja','zh-Hans']){mount(language);api.load(wrong);assert.equal(api.state(),'proposal');assert(nodes.title.textContent)}
console.log('OK cap orientations, consent, six face tabs, no rings, restart, opposite pairs, lighting, edits and translations')
// Render synthetic white stickers with a large blue mark inside the middle one.
const data=new Uint8ClampedArray(180*180*4);
for(let y=0;y<180;y++)for(let x=0;x<180;x++){
 const k=Math.max(Math.abs(x-90),Math.abs(y-90));
 const fill=k<66&&[x,y].every(v=>(v-24)%44>=2&&(v-24)%44<42);
 data.set([...(k<12?[25,55,180]:fill?[215,225,242]:[12,12,12]),255],4*(x+y*180))
}
const logo=FaceScan.vision(3).read(data,null,true);
assert(logo.grid.ok);
assert.equal(logo.rim.white,4);
assert.equal(logo.tiles[4].id,'U','blue ink in the middle of white');
assert.equal(api.capProposal([...'???????????????????????????????D?????????????????????R']),null);
console.log('OK synthetic blue logo surrounded by white and insufficient input');
