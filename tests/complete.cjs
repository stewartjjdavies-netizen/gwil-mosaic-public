// Checks the list of cubes that fit a partly read cube. Run: node tests/complete.cjs [folder holding cube-check.js]
const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert/strict'),root=path.join(__dirname,'..');
for(const f of[path.join(process.argv[2]||root,'cube-check.js'),path.join(root,'solver/complete.js')])vm.runInThisContext(fs.readFileSync(f,'utf8'));
const {fits}=CubeComplete,F='URFDLB';let seed=11;const R=n=>(seed=seed*48271%2147483647)%n,moves=[...F].flatMap(f=>['','2',"'"].map(t=>f+t));
const cube=()=>CubeCheck.replay(CubeCheck.solved,Array.from({length:40},()=>moves[R(18)])),hide=(s,faces)=>[...s].map((x,i)=>i%9===4||faces.includes(F[i/9|0])?x:'?').join('');
let most=0,taps=0;const N=1000;
for(let n=0;n<N;n++){
 const c=cube();assert.deepEqual(fits(c).cubes,[c]);
 for(const faces of['FRBL','FRUB','FRBLU','URFDL']){const r=fits(hide(c,faces));assert(r.cubes.includes(c));assert.equal(new Set(r.cubes).size,r.count);assert([...r.known].every((x,i)=>x==='?'||x===c[i]))}
 const s=[...hide(c,'FRBL')];let r=fits(s.join('')),t=0;while(r.count>1){assert.equal(s[r.ask],'?');s[r.ask]=c[r.ask];r=fits(s.join(''));t++}
 assert.deepEqual(r.cubes,[c]);assert.equal(r.ask,-1);most=Math.max(most,t);taps+=t
}
assert(most<=5);
// Equally useful stickers: the preferred face wins, and the choice is just as good.
let moved=0;for(let n=0;n<300;n++){
 const s=hide(cube(),'FRBL'),a=fits(s),b=fits(s,'D'),worth=(r,i)=>Object.values(r.cubes.reduce((g,q)=>(g[q[i]]=(g[q[i]]||0)+1,g),{})).reduce((t,x)=>t+x*x,0);
 assert.equal(worth(a,a.ask),worth(a,b.ask));if(b.ask>=27&&b.ask<36&&a.ask<9)moved++
}
assert(moved);
for(const s of['?'.repeat(54),hide(cube(),'F'),hide(cube(),'FR')])assert.equal(fits(s).count,null);
assert.equal(fits('????R'+'?'.repeat(49)).count,0);assert.throws(()=>fits('U'));
console.log('ok',N,'cubes: always listed, and',(taps/N).toFixed(2),'more stickers on average after four sides, at most',most);
