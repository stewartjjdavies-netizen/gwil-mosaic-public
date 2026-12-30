// A rehearsal with the existing 3×3 lessons, NOT the 2×2 adviser.
// Run with node tests/two-lessons.mjs [number of random trials].
// Use independent sticker coordinates so that a bad projection or turn
// isn't accidentally checked with the same implementation.
import '../learn.js'
import {strict as assert} from 'node:assert'
import {replay,solved as pocket,decode} from '../two/model.mjs'
const points=[],solved=[]
for(const face of 'URFDLB')for(let v=-1;v<=1;v++)for(let u=-1;u<=1;u++){
  points.push(({U:[u,2,v],R:[2,-v,-u],F:[u,-v,2],D:[u,-2,-v],L:[-2,-v,u],B:[-u,-v,-2]})[face])
  solved.push(face)
}
const maps={}
for(const [digit,face] of [...'RUF'].entries())for(const [sign,f] of [[1,face],[-1,'LDB'[digit]],[0,'xyz'[digit]]]){
  const base=[]
  points.forEach((p,i)=>{
    if(sign&&p[digit]*sign<=0){base[i]=i;return}
    let [x,y,z]=p
    for(let j=0;j<(sign===-1?3:1);j++)[x,y,z]=[[x,z,-y],[-z,y,x],[y,-x,z]][digit]
    base[points.findIndex(q=>q.join()===[x,y,z].join())]=i
  })
  maps[f]=base;maps[f+'2']=base.map(i=>base[i]);maps[f+"'"]=base.map(i=>base[base[i]])
}
const turn=(s,m)=>maps[m].map(i=>s[i]),run=(s,m)=>m.reduce(turn,s)
const r=globalThis.CubeLearn.lessons({points,turn,solved})
const corner=points.map((p,i)=>p.every(Boolean)?i:-1).filter(i=>i>=0)
const extract=s=>corner.map(i=>s[i]).join('')
// Only between completed stages, fill the absent edges from the centres.
// The 3×3 in this experiment may be impossible. The actual 2×2 must
// always be legal and reproduce the lesson path without any hidden moves.
const tidy=s=>s.map((v,i)=>corner.includes(i)?v:s[i-i%9+4])
const yellowUp=turn(solved,'x2')
const home=extract(yellowUp)
assert.equal(extract(solved),pocket)
for(const k of Object.keys(maps))assert.equal(extract(turn(solved,k)),replay(pocket,k))
const top=[[3,4,9],[2,8,17],[0,16,21],[1,20,5]]
const name=(a,t)=>t.map(i=>a[i]).sort().join('')
// An odd permutation needs one quarter turn. An even one permits
// either no alignment or a half turn. Compare both, counting only
// face turns (including half turns) and never whole-cube rotations.
function parity(pos,ref=home){
  const c=top.map(t=>name(ref,t)),p=top.map(t=>c.indexOf(name(pos,t)))
  assert.deepEqual([...p].sort(),[0,1,2,3])
  return p.reduce((n,k,i)=>n+p.slice(0,i).filter(j=>j>k).length,0)%2
}
function follow(s,rule){
  const start=s,turns=[]
  for(let j=0;j<64;j++){
    const a=r[rule].advise(s,start,4,turns)
    if(a.say==='done')return {s,turns}
    if(!a.moves.length)throw Error([rule,a.say,extract(start),extract(s),turns.join(' ')].join(' / '))
    turns.push(...a.moves);s=run(s,a.moves)
  }
  throw Error('loop')
}
const moves=t=>t.filter(m=>!'xyz'.includes(m[0])).length
function last(s,adj){
  const a=follow(tidy(run(s,adj)),'place')
  const b=follow(a.s,'twist')
  const steps=[...adj,...a.turns,...b.turns]
  const out=replay(extract(s),steps)
  assert.equal(out,extract(b.s))
  for(let f=0;f<6;f++)assert.equal(new Set(out.slice(f*4,f*4+4)).size,1)
  return moves(steps)
}
const stats=t=>{const a=t.slice().sort((x,y)=>x-y);return {n:t.length,min:a[0],median:a[Math.floor(a.length/2)],max:a.at(-1),mean:(a.reduce((x,y)=>x+y,0)/a.length).toFixed(2)}}
const seen=new Map(),entries=[],original=[],choice=[],placeChoice=[]
// Every last layer with white solved in one fixed frame: 4! * 3^3.
function perm(p){
  if(p.length<4){for(let i=0;i<4;i++)if(!p.includes(i))perm([...p,i]);return}
  for(let k=0;k<27;k++){
    const o=[k%3,Math.floor(k/3)%3,Math.floor(k/9)]
    o.push((9-o[0]-o[1]-o[2])%3)
    const face=[...home]
    top.forEach((t,i)=>t.forEach((j,b)=>face[j]=home[top[p[i]][(b+o[i])%3]]))
    decode(face.join(''))
    let s=yellowUp.slice()
    corner.forEach((j,i)=>s[j]=face[i])
    const odd=parity(extract(s))
    const [m,n]=odd?[['U'],["U'"]]:[[],['U2']]
    const a=last(s,m),b=last(s,n)
    const count=ms=>top.filter(t=>name(extract(run(s,ms)),t)===name(home,t)).length
    const key=extract(s)
    assert(!seen.has(key));seen.set(key,odd)
    entries.push({key,odd,a,b,cm:count(m),cn:count(n)})
    original.push(a);choice.push(Math.min(a,b));placeChoice.push(count(m)>=count(n)?a:b)
  }
}
perm([])
assert.equal(seen.size,648)
assert.equal(entries.filter(x=>x.odd).length,324)
for(const m of ['U',"U'",'U2']){
  const x=entries.find(row=>row.key===replay(home,m))
  assert.equal(Math.min(x.a,x.b),1,'One-turn position '+m)
}
console.log('last layer',stats(original),'better of both',stats(choice),'more placed',stats(placeChoice),'odd',entries.filter(x=>x.odd).length)
console.log('Alignment-only traps',entries.filter(x=>x.b===1&&x.a>1))
let seed=746728
const random=n=>Math.floor((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296*n)
const all=[],best=[],corners=[],turns=Object.keys(maps)
for(let i=0;i<Number(process.argv[2]||100);i++){
  const mix=Array.from({length:25},()=>turns[random(turns.length)])
  const start=replay(pocket,mix)
  const s=yellowUp.slice()
  corner.forEach((j,k)=>s[j]=start[k])
  const a=follow(s,'corner')
  assert(r.middle.layer(a.s));assert.equal(extract(a.s),replay(start,a.turns))
  // A lesson may have turned the whole puzzle while placing a corner.
  const ref=extract(a.s.map((v,i)=>a.s[i-i%9+4]))
  const odd=parity(extract(a.s),ref)
  const [m,n]=odd?[['U'],["U'"]]:[[],['U2']]
  const b=last(a.s,m),c=last(a.s,n)
  all.push(moves(a.turns)+b);best.push(moves(a.turns)+Math.min(b,c));corners.push(moves(a.turns))
}
console.log('random',stats(all),'both',stats(best),'first layer',stats(corners))
