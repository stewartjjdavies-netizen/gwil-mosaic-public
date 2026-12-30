// node tests/two-coach-routes.mjs /path/to/two/advice.js [number of random starts]
// Independently replay every direction from the separate adviser on our
// 24-sticker model. Never install or fetch a script as part of this test.
import '../learn.js'
import {pathToFileURL} from 'node:url'
const file=process.argv[2]
if(!file){console.log('SKIP real routes. Pass a local path to advice.js from #48.');process.exit(0)}
if(!/(^|[\\/])advice\.js$/.test(file))throw Error('Expected advice.js')
await import(pathToFileURL(file))
import {turn,replay,solved,decode,faces} from '../two/model.mjs'
import assert from 'node:assert/strict'
const {advise,real,turn:other}=TwoAdvice(CubeLearn)
const samples=[],counts={},times=[]
let seed=26
const rand=n=>Math.floor(((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)*n)
const moves=[...faces+'xyz'].flatMap(f=>[f,f+"'",f+'2'])
const views=new Set([solved])
for(const s of views)for(const r of 'xyz')views.add(turn(s,r))
function test(start,mode=0){
 assert(real(start))
 const history=[]
 let pos=start,wrong=false,checks=0
 const t0=performance.now()
 let a=advise(start,history)
 times.push(performance.now()-t0)
 for(let k=0;k<260;k++){
   counts[a.say]=(counts[a.say]||0)+1
   if(a.say==='solved'){
     assert(views.has(pos));
     checks++
     break
   }
   if(!a.moves.length||a.at+a.moves.length!==a.of||a.ring.some(i=>i<0||i>23))throw Error([start,pos,history.join(' '),JSON.stringify(a)].join(' : '))
   // In two out of three cases, change grip every few turns.
   if(mode&&k%4===3){
     const r=moves[18+rand(9)]
     history.push(r);pos=turn(pos,r)
     a=advise(start,history)
     assert(a.moves.length)
   }
   // Interrupt a group, verify the suggested recovery, then replay.
   if(mode===2&&!wrong&&a.at>=2){
     for(const m of moves.slice(0,18)){
       const bad=advise(start,history.concat(m))
       if(bad.say!=='lost')continue
       const current=turn(pos,m)
       const recovery=advise(start,history.concat(m,...bad.back))
       if(recovery.say==='lost'||replay(current,bad.back)!==pos)throw Error(['undo',start,history.join(' '),m,JSON.stringify(bad),JSON.stringify(recovery)].join(' '))
       wrong=true
     }
   }
   const m=a.moves[0]
   assert.equal(turn(pos,m),other(pos,m));pos=turn(pos,m);history.push(m)
   a=advise(start,history)
 }
 if(!checks)throw Error('stuck '+[start,pos,history.join(' ')])
 samples.push(history.filter(m=>!('xyz'.includes(m[0]))).length)
}
for(const s of views){
 for(const m of moves.slice(0,18)){
   const next=turn(s,m),a=advise(next,[])
   assert.equal(a.say,'finish');assert.equal(a.moves.length,m.endsWith('2')?2:1);test(next)
 }
}
console.log('PASS 432 one-turn cases')
const top=[[3,4,9],[2,8,17],[0,16,21],[1,20,5]],home=turn(solved,'x2')
function perm(p){
 if(p.length<4){for(let i=0;i<4;i++)if(!p.includes(i))perm([...p,i]);return}
 for(let k=0;k<27;k++){
   const o=[k%3,Math.floor(k/3)%3,Math.floor(k/9)]
   o.push((9-o[0]-o[1]-o[2])%3)
   const f=[...home]
   top.forEach((t,i)=>t.forEach((j,b)=>f[j]=home[top[p[i]][(b+o[i])%3]]))
   const pos=f.join('');decode(pos)
   const a=advise(pos,[]);assert(a.done.includes('layer'))
   test(pos,k%3)
 }
}
perm([])
console.log('PASS 648 last layers')
for(let i=0;i<Number(process.argv[3]||1000);i++){
 const start=replay(solved,Array.from({length:24},()=>moves[rand(moves.length)]))
 test(start,i%3)
}
console.log('all solved',samples.length,'quarter turns min, max',Math.min(...samples),Math.max(...samples),counts)
times.sort((a,b)=>a-b);console.log('times',times[Math.floor(times.length*.5)],times[Math.floor(times.length*.95)],times.at(-1))
