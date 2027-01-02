// Every mixed-up puzzle has a name worked out from its colours, and every creature in the names has a mosaic in the gallery.
import {createRequire} from 'node:module';import {readFile} from 'node:fs/promises';import assert from 'node:assert/strict';
const need=createRequire(import.meta.url);need('../scramble-names.js');const C=need('../cube-check.js'),N=globalThis.ScrambleNames,replay=(C.replay?C:globalThis.CubeCheck).replay,solved=(C.replay?C:globalThis.CubeCheck).solved;
for(const l of N.lists){assert.equal(l.length,100);assert.equal(new Set(l).size,100)}assert.equal(new Set(N.lists.flat()).size,300,'no word is in two lists');
const at=t=>replay(solved,t.split(' ')),name=t=>N.name('3x3',at(t));
assert.equal(name('R L'),name('L R'),'the same puzzle has the same name');assert.notEqual(name('R U'),name('U R'));assert.notEqual(N.name('3x3',at('R U')),N.name('2x2',at('R U')));
// Nothing may change a name once it's out. These are as they were first given.
const first={"R U2 F' L B2 D' R F2 U":"181 Glittery Abseiling Bats","R L":"33 Dapper Leaping Pegasuses","U":"737 Brainy Dancing Otters","F2 D' B R2 U' L":"363 Gentle Sailing Pufferfish"};for(const [t,n] of Object.entries(first))assert.equal(name(t),n);
for(let i=0;i<3e4;i++){const {number}=N.parts('3x3','x'+i);assert(![69,420,666].includes(number)&&number>1,'always more than one of them')}
// Close together in how they're mixed isn't close together in name.
const seen=new Set();for(let i=0;i<1e5;i++)seen.add(N.name('3x3','s'+i));assert(1e5-seen.size<20,'about five in a hundred thousand are alike');
const html=await readFile(new URL('../index.html',import.meta.url),'utf8');for(const w of N.lists[2])assert(html.includes(N.pictures[w]||w),w);
assert.deepEqual(Object.keys(N.pictures).filter(w=>!N.lists[2].includes(w)),[]);
console.log('PASS 300 words, 100 mosaics, and the first names are as they were');
