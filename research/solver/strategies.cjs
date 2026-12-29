const m=require(process.argv[2]);m.initFull();const F='URFDLB',S=['','2',"'"],all=[];for(const f of F)for(const s of S)all.push(f+s);
const Q=a=>a.reduce((x,y)=>x+(y[1]==='2'?2:1),0),R=k=>Math.floor(Math.random()*k);
const tidy=a=>{const o=[];for(const x of a){const l=o.at(-1);if(l&&l[0]===x[0]){const v=y=>y[1]==='2'?2:y[1]==="'"?3:1,t=(v(l)+v(x))%4;o.pop();if(t)o.push(l[0]+['','','2',"'"][t])}else o.push(x)}return o};
const rows=[],t0=Date.now();while(Date.now()-t0<15000){const scr=Array.from({length:30},()=>all[R(18)]);const start=Date.now(),sols=[];
 // Same cube, many different first turns: each gives a genuinely different route.
 let first;while(Date.now()-start<2500){const pre=first?[all[R(18)],all[R(18)]]:[];const a=new m.Search().solution(m.fromScramble([...scr,...pre].join(' ')),20,1e9,first?0:1500,0);if(/Error/.test(a)){first??=1;continue}const s=tidy([...pre,...a.trim().split(/\s+/)]);first??=s;if(s.length<=22)sols.push(s);globalThis.n=(globalThis.n||0)+1;const end=m.fromScramble([...scr,...s].join(' '));if(end!==[...'URFDLB'].map(f=>f.repeat(9)).join(''))globalThis.w=(globalThis.w||0)+1}
 const back=s=>Math.min(...[...F].map(f=>s.filter(x=>x[0]===f).length)); // hold the cube so the least-used face is at the back
 const short=sols.reduce((a,b)=>b.length<a.length?b:a),none=sols.filter(s=>back(s)===0).sort((a,b)=>a.length-b.length)[0],q=sols.reduce((a,b)=>Q(b)<Q(a)?b:a);
 rows.push({routes:sols.length,short:short.length,shortQ:Q(short),shortB:short.filter(x=>x[0]==='B').length,shortBHeld:back(short),none:none&&none.length,noneQ:none&&Q(none),qLen:q.length,q:Q(q)})}
const av=k=>{const v=rows.map(r=>r[k]).filter(x=>x!=null);return (v.reduce((a,b)=>a+b,0)/v.length).toFixed(1)};
console.log(rows.length,'cubes; routes tried each',av('routes'));console.log('shortest:',av('short'),'moves,',av('shortQ'),'quarter turns,',av('shortB'),'back turns;',av('shortBHeld'),'if held the best way');console.log('no back turns at all: found for',rows.filter(r=>r.none).length,'| average',av('none'),'moves,',av('noneQ'),'quarter turns');console.log('fewest quarter turns:',av('q'),'in',av('qLen'),'moves')
console.log('replayed',n,'wrong',globalThis.w||0)
