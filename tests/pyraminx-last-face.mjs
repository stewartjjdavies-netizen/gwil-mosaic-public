// The last Pyraminx face, worked out from the other three: how often more than one fits, and that the real one is always among them.
// Run: node tests/pyraminx-last-face.mjs
import assert from 'node:assert/strict';
import {lastFaces,suspects} from '../pyraminx/last-face.mjs';import {solved,apply,moves,stickers} from '../pyraminx/model.mjs';
// Every one of the 11,520 ways the edges can sit, from the solved puzzle. Whether the last face is settled depends only on them.
const edges=stickers.filter(s=>s.kind==='edge').map(s=>s.id),seen=new Map([[solved,1]]);let now=[solved];const only=s=>edges.map(i=>s[i]).join('');const found=new Map([[only(solved),solved]]);
while(now.length){const next=[];for(const s of now)for(const m of 'ULRB'){const t=apply(s,[m]),k=only(t);if(!found.has(k)){found.set(k,t);next.push(t)}}now=next}
assert.equal(found.size,11520);const fits={};
for(const s of found.values()){const f=lastFaces(s);assert(f.includes(s));fits[f.length]=(fits[f.length]||0)+1;if(f.length>1)for(const e of stickers.filter(x=>x.face===0&&x.kind==='edge'))assert.equal(new Set(f.map(x=>x[e.id])).size,f.length,'any one edge sticker tells them apart')}
assert.deepEqual(fits,{1:11232,3:288});
// Held any way up, with tips turned, and with one sticker misread.
let seed=5;const r=k=>(seed=seed*16807%2147483647)%k,holds=['YBRG','RYGB','GBYR','BRGY'];let wrong=0;
for(let k=0;k<2000;k++){const c=[...apply(solved,Array.from({length:22},()=>moves[r(16)]))].map(x=>holds[k%4]['YBRG'.indexOf(x)]).join('');assert(lastFaces(c).includes(c));
 if(k<300){const i=9+r(27),w=c.slice(0,i)+[...'YBRG'].filter(x=>x!==c[i])[r(3)]+c.slice(i+1);if(!lastFaces(w).length){wrong++;assert(suspects(w).has(i),'the misread sticker is among the hints')}}}
console.log('PASS 11,232 edge arrangements leave one last face and 288 leave three, which any edge sticker settles;',wrong,'of 300 misread stickers noticed, and hinted');
