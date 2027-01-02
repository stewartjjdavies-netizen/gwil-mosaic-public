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
// A U turn can leave the case key unchanged but invalidate a cue. Read
// the four rows face-on in the lesson hold, front, right, back, left.
// B = bar, H = headlights, L/R = adjacent pair, - = no two alike.
const patterns = {
  Ua:'BHHH', Ub:'BHHH', H:'HHHH', Z:'HHHH', Aa:'L-HR', Ab:'RLH-', E:'----',
  T:'L-RH', Ja:'BLLL', Jb:'RRRB', Ra:'L--H', Rb:'--RH', F:'---B',
  Y:'LR--', V:'--RL', Na:'RRRR', Nb:'LLLL', Ga:'R--H', Gb:'-R-H',
  Gc:'--LH', Gd:'-L-H'
};
function recognition(item,s) {
  const {id,look} = item;
  assert(look && look.length <= 90 && !look.includes('\n'),id);
  const sides = [18,9,45,36].map(i=>s.slice(i,i+3));
  const pattern = sides.map(([a,b,c]) => a===c ? (a===b?'B':'H')
    : a===b?'L':b===c?'R':'-').join('');
  assert.equal(pattern,patterns[id],id);
  const opposite = (a,b) => Math.abs('FRBL'.indexOf(a)-'FRBL'.indexOf(b))===2;
  const oppositeMiddle = ([a,b]) => opposite(a,b);
  if (id==='Ua' || id==='Ub') {
    assert.equal(sides.findIndex(oppositeMiddle),id==='Ua'?3:1,id);
  }
  if (id==='H') assert(sides.every(oppositeMiddle));
  if (id==='Z') {
    assert.equal(sides[0][1],sides[3][0]);
    assert.equal(sides[3][1],sides[0][0]);
  }
  if (['E','Na','Nb'].includes(id)) assert(sides.every(([a,,c])=>opposite(a,c)),id);
}
assert.equal(new Set(pll.map(item=>item.look)).size,21);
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
// The diagram shows U in yellow. Read the face carrying that sticker at
// front left, front right, back right and back left, in the setup hold.
// Checking the fixed hold catches a rotated diagram even if its OLL key
// and the solution are still valid.
const crossLooks = {
  OLL26:'FRUL', OLL27:'UFRB', OLL24:'FUUB', OLL25:'LUBU',
  OLL22:'LFBL', OLL23:'UUBB', OLL21:'FFBB'
};
function yellowCorners(s) {
  return [[6,18,38],[8,9,20],[2,45,11],[0,36,47]].map(indices => {
    const yellow = indices.filter(i => s[i] === 'U');
    assert.equal(yellow.length,1);
    return solved[yellow[0]];
  }).join('');
}
const crossCases = oll.filter(e => e.group === 'cross');
assert.equal(crossCases.length,7);
assert.equal(new Set(crossCases.map(e => e.look)).size,7);
for (const {id,look,setup} of crossCases) {
  assert(look && look.length <= 90 && !look.includes('\n'),id);
  const s = replay(solved,setup);
  assert.equal(yellowCorners(s),crossLooks[id],id);
  for (const turn of u) {
    const rotated = replay(s,turn);
    const matches = u.map(t => yellowCorners(replay(rotated,t)))
      .filter(view => Object.values(crossLooks).includes(view));
    assert.deepEqual([...new Set(matches)],[crossLooks[id]],id);
  }
}
// The other 50 cues use a short vocabulary of exact yellow positions.
// Read each side row face-on and the top from above. Interpret the actual
// words as predicates, so changing a tip without changing its meaning is OK,
// but accidentally dropping a condition or swapping left/right is caught.
const topEdgeAt = {back:1,right:5,front:7,left:3};
const cornerAt = {'back left':0,'back right':2,'front left':6,'front right':8};
const sideAt = {front:18,right:9,back:45,left:36};
const sidesIn = text => text.split(/, | and /);
function yellowCue(look,s) {
  assert(look.endsWith('.') && look.length <= 100 && !look.includes('\n'),look);
  const sentences = look.slice(0,-1).split('. ');
  assert(sentences.length <= 2,look);
  const edges = Object.entries(topEdgeAt).filter(([,i])=>s[i]==='U').map(([k])=>k);
  const corners = Object.entries(cornerAt).filter(([,i])=>s[i]==='U').map(([k])=>k);
  const exactly = (have,want) => have.length===want.length && want.every(k=>have.includes(k));
  const row = face => {
    assert(Object.hasOwn(sideAt,face),face);
    return [...s.slice(sideAt[face],sideAt[face]+3)].map(c=>c==='U'?'1':'0').join('');
  };
  const match = clause => {
    if (clause==='no yellow edges on top') return edges.length===0;
    if (clause==='yellow line left to right on top') return exactly(edges,['left','right']);
    if (clause==='yellow line front to back on top') return exactly(edges,['front','back']);
    if (clause==='all four top corners are yellow') return corners.length===4;
    if (clause==='two yellow corners on top') return corners.length===2;
    let m=clause.match(/^yellow top edges at (front|back|right|left) and (front|back|right|left)$/);
    if (m) return exactly(edges,m.slice(1));
    m=clause.match(/^both (front|back|right|left) top corners are yellow$/);
    if (m) return exactly(corners,Object.keys(cornerAt).filter(k=>k.split(' ').includes(m[1])));
    m=clause.match(/^(.+?) (?:row )?(?:has|have) (no yellow|a yellow bar|yellow bars)$/);
    if (m) return sidesIn(m[1]).every(face=>row(face)===(m[2]==='no yellow'?'000':'111'));
    m=clause.match(/^(.+?) (?:has just its|have just their) (left two|right two|middle|left corner|right corner|corners) yellow$/);
    if (m) {
      const patterns={'left two':'110','right two':'011',middle:'010','left corner':'100','right corner':'001',corners:'101'};
      return sidesIn(m[1]).every(face=>row(face)===patterns[m[2]]);
    }
    m=clause.match(/^(.+?) (?:row has|rows each have) (one yellow sticker|two yellow stickers)$/);
    if (m) return sidesIn(m[1]).every(face=>[...row(face)].filter(v=>v==='1').length===(m[2].startsWith('one')?1:2));
    assert.fail('Unrecognised OLL cue: '+clause);
  };
  // Evaluate every clause, even if an earlier one is false. An unknown
  // phrase must never slip through by short-circuiting another predicate.
  return sentences.flatMap(t=>t.toLowerCase().split(', and ')).map(match).every(Boolean);
}
const allOllViews = oll.flatMap(item=>u.map(turn=>({id:item.id,s:replay(solved,[...item.setup,...turn])})));
const addedCues = oll.filter(e=>e.group!=='cross');
assert.equal(addedCues.length,50);
assert.equal(new Set(oll.map(e=>e.look)).size,57);
for (const item of addedCues) {
  const start=replay(solved,item.setup);
  assert(yellowCue(item.look,start),item.id+' cue does not fit the lesson hold');
  const hits=allOllViews.filter(v=>yellowCue(item.look,v.s));
  assert.deepEqual([...new Set(hits.map(v=>v.id))],[item.id],item.id+' cue fits another OLL');
  // Symmetric holds can match more than once, but their yellow positions
  // must be identical to the shown starting diagram.
  assert(hits.every(v=>mask(v.s)===mask(start)),item.id+' cue fits another hold');
  assert(!yellowCue(item.look,solved),item.id+' cue fits a solved top');
}
// Retain the seven previously reviewed cross cues. Each is tested in all
// four cross holds above. The 50 added cues have no group precondition.
console.log('50 new OLL cues each fit only their own setup diagram among all 57 cases in four holds.');

function table(cases, identify, labels) {
  const answers = new Map(), keys = new Set();
  const oriented = cases === pll;
  for (const item of [...cases,{id:'skip',setup:[],moves:[]}]) {
    const {id,setup,moves} = item;
    assert([...setup,...moves].every(m => /^[RUFLD][2']?$/.test(m)));
    const s = replay(solved,setup);
    assert(check(s).ok && lower(s), id);
    assert.equal(replay(s,moves),solved,id);
    if (id !== 'skip') {
      assert(item.name && item.group && setup.length && moves.length);
      assert(Object.isFrozen(item.parts) && item.parts.length>1,id);
      assert(item.parts.every(n=>Number.isInteger(n) && n>0),id);
      assert.equal(item.parts.reduce((a,b)=>a+b,0),moves.length,id);
      if (oriented) recognition(item,s);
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
