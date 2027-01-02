// node tests/last-layer-cases.mjs
import assert from 'node:assert/strict';
import '../cube-check.js';
import '../last-layer-cases.js';
const {check, replay, solved} = globalThis.CubeCheck;
const {pll, oll} = globalThis.LastLayerCases;

// Stable identifiers independent of the chosen solution. Read the top row
// of R,F,L,B from outside. For OLL use 1 for an up-colour sticker. For PLL
// index side colours round the ring relative to the first one. Use the
// smallest of four U alignments, never a reflection. The label convention
// was checked against the CubeSkills OLL and PLL case numbering/lettering.
const pllKeys = {
  Aa:'002211323130', Ab:'003311120232', E:'012321230103',
  F:'000231123312', Ga:'010231103322', Gb:'020201133312',
  Gc:'003321130212', Gd:'002231313120', H:'020131202313',
  Ja:'000221113332', Jb:'000211133322', Na:'022311200133',
  Nb:'002331220113', Ra:'003121312230', Rb:'012231323100',
  T:'003131322210', Ua:'000131212323', Ub:'000121232313',
  V:'002311230123', Y:'002321210133', Z:'010101232323'
};
const ollKeys = {
  1:'010111010111', 2:'010011111110', 3:'010011011011',
  4:'010110110110', 5:'000011011001', 6:'000100110110',
  7:'000001011011', 8:'000110110100', 9:'010110100100',
  10:'001001011010', 11:'001001010011', 12:'010100100110',
  13:'000011001011', 14:'000110100110', 15:'001010001011',
  16:'010100110100', 17:'010010011110', 18:'010010010111',
  19:'010011010110', 20:'010010010010', 21:'000101000101',
  22:'000001101100', 23:'000000000101', 24:'000001000100',
  25:'000000001100', 26:'000100100100', 27:'000001001001',
  28:'000000010010', 29:'000001010110', 30:'000011010100',
  31:'000110010001', 32:'000100010011', 33:'000011000110',
  34:'001010100010', 35:'001100010010', 36:'000010011100',
  37:'000000011110', 38:'000001110010', 39:'000011100010',
  40:'000010001110', 41:'000101010010', 42:'000010010101',
  43:'000000010111', 44:'000000111010', 45:'000010101010',
  46:'000010000111', 47:'001101110010', 48:'010011101100',
  49:'000011111100', 50:'000001111110', 51:'000011101110',
  52:'001111100010', 53:'000111010101', 54:'000101010111',
  55:'000111000111', 56:'010101010101', 57:'000010000010'
};
const rows = [9,18,36,45];
const top = s => s.startsWith('UUUUUUUUU');
const lower = s => rows.every(i => s.slice(i+3,i+9) === solved.slice(i+3,i+9))
  && s.slice(27,36) === solved.slice(27,36);
const ring = s => rows.map(i => s.slice(i,i+3)).join('');
const mask = s => [...ring(s)].map(x => Number(x==='U')).join('');
function relative(s) {
  const a = [...ring(s)].map(x => 'RFLB'.indexOf(x));
  assert(!a.includes(-1));
  return a.map(x => (x-a[0]+4)%4).join('');
}
const u = [[],['U'],['U2'],["U'"]];
function group(s) {
  const edges = [1,5,7,3].map(i => s[i] === 'U');
  if (edges.every(Boolean)) return 'cross';
  if (!edges.some(Boolean)) return 'dot';
  return edges[0] === edges[2] ? 'line' : 'L';
}
function table(cases, identify, labels) {
  const answers = new Map(), keys = new Set();
  const oriented = cases === pll;
  for (const item of [...cases,{id:'skip',setup:[],moves:[]}]) {
    const {id,setup,moves} = item;
    assert([...setup,...moves].every(m => /^[RUF][2']?$/.test(m)));
    const s = replay(solved,setup);
    assert(check(s).ok && lower(s), id);
    assert.equal(replay(s,moves),solved,id);
    if (id !== 'skip') {
      assert(item.name && item.group && setup.length && moves.length);
      assert.equal(top(s),oriented,id);
      if (!oriented) assert.equal(group(s),item.group,id);
    }
    const views = u.map(turn => identify(replay(s,turn)));
    const key = views.slice().sort()[0];
    assert(!keys.has(key), 'duplicate '+id);
    keys.add(key);
    if (id !== 'skip') assert.equal(key,labels[id.replace(/^OLL/,'')],id);
    views.forEach((view,i) => {
      if (!answers.has(view)) answers.set(view,[...u[(4-i)%4],...moves]);
    });
  }
  return answers;
}
assert.equal(oll.length,57);
assert.equal(pll.length,21);
assert.equal(new Set([...oll,...pll].map(x=>x.id)).size,78);
const orient = table(oll,mask,ollKeys);
const permute = table(pll,relative,pllKeys);
assert.equal(orient.size,216);
assert.equal(permute.size,72); // 288 arrangements modulo four side-colour offsets
const finish = new Map(u.map((m,i) => [replay(solved,m),u[(4-i)%4]]));

// Construct legal last layers directly, without using any case to generate
// them. Edges and corners must have equal permutation parity. The fourth
// twist and flip are determined by the first three. Lower stickers stay put.
const corners = [[8,9,20],[6,18,38],[0,36,47],[2,45,11]];
const edges = [[5,10],[7,19],[3,37],[1,46]];
function permutations(xs) {
  return xs.length ? xs.flatMap(x=>permutations(xs.filter(y=>y!==x)).map(p=>[x,...p])) : [[]];
}
function parity(p) {
  return p.reduce((n,x,i) => n+p.slice(0,i).filter(y=>y>x).length,0)%2;
}
function layer(pieces,p,n) {
  const base = pieces[0].length;
  let sum = 0;
  const stickers = [];
  pieces.forEach((indices,i) => {
    const offset = i===3 ? (base-sum%base)%base : n%base;
    n = Math.floor(n/base);
    sum += offset;
    indices.forEach((dest,j) => stickers.push([dest,solved[pieces[p[i]][(j+offset)%base]]]));
  });
  return stickers;
}
const orders = permutations([0,1,2,3]);
const seen = new Set();
let orientedCount = 0;
for (const c of orders) for (const e of orders) {
  if (parity(c)!==parity(e)) continue;
  for (let a=0;a<27;a++) for (let b=0;b<8;b++) {
    const state = [...solved];
    for (const [i,v] of [...layer(corners,c,a),...layer(edges,e,b)]) state[i]=v;
    const start = state.join('');
    seen.add(start);
    if (top(start)) orientedCount++;
    const first = orient.get(mask(start));
    assert(first,start);
    const after = replay(start,first);
    assert(top(after) && lower(after),start);
    const second = permute.get(relative(after));
    assert(second,after);
    const end = replay(after,second);
    assert(finish.has(end),end);
    assert.equal(replay(end,finish.get(end)),solved);
  }
}
assert.equal(orientedCount,288);
assert.equal(seen.size,62208);
console.log('21 PLL, 57 OLL, 288 oriented arrangements, all 62,208 legal last layers solved.');
