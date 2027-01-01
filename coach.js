// Coach: looks back at a finished solve and works out how it was done, so that Learn can suggest something worth learning.
// It compares with a method a person can use, never with the solver, and says nothing about a solve it doesn't recognise.
// Load cube-check.js first. There are no screens in here and nothing is saved, so tests can run it on its own.
// A cube is 54 letters, U R F D L B, each naming a centre.
(root=>{
'use strict';
const C=root.CubeCheck,F='URFDLB',across={U:'D',D:'U',R:'L',L:'R',F:'B',B:'F'};
const normal={U:[0,1,0],R:[1,0,0],F:[0,0,1],D:[0,-1,0],L:[-1,0,0],B:[0,0,-1]},right={U:[1,0,0],R:[0,0,-1],F:[1,0,0],D:[1,0,0],L:[0,0,1],B:[-1,0,0]},down={U:[0,0,1],R:[0,-1,0],F:[0,-1,0],D:[0,0,-1],L:[0,-1,0],B:[0,-1,0]};
// Every sticker, and the piece it belongs to. Two stickers are on one piece if they're at the same place.
const stickers=[...F].flatMap(f=>Array.from({length:9},(_,i)=>({f,at:[0,1,2].map(k=>normal[f][k]+(i%3-1)*right[f][k]+((i/3|0)-1)*down[f][k])})));
const pieces=[...new Set(stickers.map(s=>s.at.join()))].map(k=>{const on=stickers.flatMap((s,n)=>s.at.join()===k?[n]:[]);return {on,faces:on.map(n=>stickers[n].f)}}).filter(p=>p.on.length>1);
const of=(kind,f)=>pieces.filter(p=>p.on.length===kind&&(!f||p.faces.includes(f))),home=(s,p)=>p.on.every((n,k)=>s[n]===p.faces[k]),all=(s,list)=>list.every(p=>home(s,p));
const edges=Object.fromEntries([...F].map(f=>[f,of(2,f)])),corners=Object.fromEntries([...F].map(f=>[f,of(3,f)]));
const middle=Object.fromEntries([...F].map(f=>[f,of(2).filter(p=>!p.faces.includes(f)&&!p.faces.includes(across[f]))]));
const cross=(s,f)=>all(s,edges[f]),layer=(s,f)=>cross(s,f)&&all(s,corners[f]),two=(s,f)=>layer(s,f)&&all(s,middle[f]);
// The stickers on top of the last layer: which edges, going round, and which corners show its colour.
const ring={U:'BRFL',D:'FRBL',R:'UBDF',L:'UFDB',F:'URDL',B:'ULDR'};
const topOf=(p,f)=>p.on[p.faces.indexOf(f)],lit=(s,f)=>[...ring[f]].map(g=>s[topOf(edges[f].find(p=>p.faces.includes(g)),f)]===f);
const shape=(s,f)=>{const on=lit(s,f),n=on.filter(Boolean).length;return n===4?'cross':n<2?'dot':on[0]===on[2]?'line':'bend'};
// White edges waiting as petals, and the ones that are in the cross already.
const petals=(s,f)=>edges[across[f]].filter(p=>s[topOf(p,across[f])]===f).length,feet=(s,f)=>edges[f].filter(p=>home(s,p)).length;
/* How the cross was made: 'daisy', 'direct', or '' when it can't be told. A daisy can be three petals with the fourth edge in place already.
   An edge often passes through a petal's place on its way in, so one or two with the rest in place could be either way. */
function crossWay(states,f){
 const ready=states.filter(s=>petals(s,f)+feet(s,f)>3).map(s=>petals(s,f));
 return Math.max(0,...ready)>2?'daisy':ready.length?'':'direct'
}
const topped=(s,f)=>shape(s,f)==='cross'&&corners[f].every(p=>s[topOf(p,f)]===f);
const where=(s,p)=>{const colours=p.faces.slice().sort().join('');return pieces.find(q=>q.on.length===p.on.length&&q.on.map(n=>s[n]).sort().join('')===colours)};
// Turns of the same face in a row are one turn.
const joined=turns=>{const out=[];for(const m of turns){const n=m.endsWith("'")?3:m.endsWith('2')?2:1,last=out.at(-1);if(last?.f===m[0]){last.n=(last.n+n)%4;if(!last.n)out.pop()}else out.push({f:m[0],n})}return out};
const quarters=turns=>turns.flatMap(m=>m.endsWith('2')?[m[0],m[0]]:[m]),flip=m=>m[1]?m[0]:m+"'";
// Which of the sequences Learn teaches for the yellow L these turns are, held with any side in front: 's' for each go of the first way and 'q' for the
// quick one. Lining up the last layer and undoing a slip don't count. '' if there's anything else in there, because then it's a way we don't know.
function goesOf(turns,top){
 const all=quarters(turns),ways=[...ring[top]].flatMap((a,n)=>{const b=ring[top][(n+3)%4];return [['s',[a,b,top,b+"'",top+"'",a+"'"]],['q',[a,top,b,top+"'",b+"'",a+"'"]]]});let out='';
 for(let k=0;k<all.length;){
  const way=ways.find(([,w])=>w.every((m,i)=>m===all[k+i]));
  if(way){out+=way[0];k+=6}else if(all[k][0]===top)k++;else if(all[k+1]===flip(all[k]))k+=2;else return ''
 }
 return out
}
// Twisting a corner the usual way: the same four turns, of one side and the first layer, over and over.
const twists=(turns,f)=>{const q=quarters(turns);return q.some((a,k)=>{const b=q[k+1];return a[0]!==f&&a[0]!==across[f]&&b?.[0]===f&&q[k+2]===flip(a)&&q[k+3]===flip(b)&&[0,1,2,3].every(n=>q[k+4+n]===q[k+n])})};
/* `cube` is what they started from and `turns` is every turn that counted. The answer says how it was done, or is null if it doesn't look like
   layers: {colour, daisy, direct, paired, twisted, turns:{cross,layers,last}, chances:{facing:[missed,taken],bend:[…],finish:[…]}}. */
function look(cube,turns){
 if(!C.solves(cube,turns)||turns.length<20)return null;
 const s=[cube];for(const m of turns)s.push(C.replay(s.at(-1),[m]));
 // The colour they built on: the one whose two layers were whole first, with some of the last layer still to do.
 const seen=[...F].map(f=>({f,two:s.findIndex(c=>two(c,f))})).sort((a,b)=>a.two-b.two||0)[0],{f,two:whole}=seen,top=across[f];
 if(whole<1||whole>=turns.length)return null;
 const crossed=s.findIndex(c=>cross(c,f));if(crossed>=whole)return null;
 const steps={cross:joined(turns.slice(0,crossed)).length,layers:joined(turns.slice(crossed,whole)).length,last:joined(turns.slice(whole)).length};
 // Unwinding the mix-up also ends with whole layers, but only in the last few turns.
 if(steps.layers<8||steps.last<4)return null;
 const layered=s.findIndex(c=>layer(c,f)),chances={facing:[0,0],bend:[0,0],finish:[0,0]};
 // Corners and middle edges together, or one layer and then the next.
 const paired=middle[f].filter(p=>home(s[layered],p)).length>2;
 // A white corner facing out. Five Rightys, when the same thing backwards does it in one.
 const single=quarters(turns),before=turns.flatMap((m,k)=>m.endsWith('2')?[k,k]:[k]),same=(a,b)=>!a[1]===!b[1];
 const goes=k=>{const [a,b,c,d]=single.slice(k,k+4);return d&&a[0]!==top&&b[0]===top&&a[0]!==f&&same(a,b)&&c===flip(a)&&d===flip(b)};
 for(let k=0;k<single.length;k++){
  if(before[k]<crossed||before[k]>=whole)continue;
  let n=0;while(goes(k+4*n)&&single.slice(k,k+4).join()===single.slice(k+4*n,k+4*n+4).join())n++;
  if(n>3){
   const end=before[k+4*n-1]+1,from=s[before[k]],out=corners[f].filter(p=>!home(from,p)&&where(from,p).faces.includes(top));
   // It started above its gap: one that's twisted in the gap takes four, and there's no quick way for that.
   // It's over once the corner is in. The last turn of the top may be left off, or joined to the next one.
   if([end-1,end,end+3].some(i=>s[i]&&cross(s[i],f)&&out.some(p=>home(s[i],p))))chances.facing[0]++;
   k+=4*n-1;continue
  }
  const [a,b,c,d]=single.slice(k,k+4);
  // Righty backwards starts U R, or U′ L′ for the other hand. U′ R U R′ is a plain Righty after lining up, so the first two have to go the same way.
  if(d&&a[0]===top&&b[0]!==top&&b[0]!==f&&same(a,b)&&c===flip(a)&&d===flip(b)){
   const at=s[before[k]],then=s[before[k+3]+1],p=corners[f].find(p=>!home(at,p)&&home(then,p));if(p&&cross(at,f)&&cross(then,f))chances.facing[1]++
  }
 }
 // The first time the last layer shows an L, and which way they made a cross from there. A way Learn doesn't teach says nothing.
 const last=s.map((c,k)=>k>=whole&&two(c,f)?shape(c,top):''),bent=last.indexOf('bend');
 if(bent>0){const made=last.findIndex((v,k)=>k>bent&&v==='cross');const way=made>0?goesOf(turns.slice(bent,made),top):'';if(way==='q')chances.bend[1]++;else if(/^ss+$/.test(way))chances.bend[0]++}
 // All one colour on top, the edges matched, and three corners to go round.
 const lined=(c)=>['',top,top+'2',top+"'"].map(m=>m?C.replay(c,[m]):c).find(c=>all(c,edges[top])),three=s.findIndex((c,k)=>{if(k<whole||!two(c,f)||!topped(c,top))return false;const l=lined(c);return !!l&&corners[top].filter(p=>home(l,p)).length===1});
 // The quick way keeps the top all one colour. Niklas doesn't.
 // A slip that's put right leaves everything as it was, so it's neither.
 const left=three>0?s.findIndex((c,k)=>k>three&&!two(c,f)):-1,again=left>0?s.findIndex((c,k)=>k>left&&two(c,f)&&!['',top,top+'2',top+"'"].some(m=>(m?C.replay(c,[m]):c)===s[three])):-1;if(again>0)chances.finish[topped(s[again],top)?1:0]++;
 const way=crossWay(s.slice(0,crossed),f);
 const twisted=twists(turns.slice(whole),f);
 return {colour:f,daisy:way==='daisy',direct:way==='direct',paired,twisted,turns:steps,chances}
}
// What's kept about each solve, newest last. It's small, and there are never more than twelve.
const kinds=['facing','bend','finish'],few=n=>Number.isSafeInteger(n)&&n>=0&&n<100;
const clean=list=>Array.isArray(list)?list.filter(v=>v&&kinds.every(k=>Array.isArray(v[k])&&v[k].length===2&&v[k].every(few))).map(v=>({...Object.fromEntries(kinds.map(k=>[k,[...v[k]]])),daisy:v.daisy===true,...v.direct===true&&{direct:true},paired:v.paired===true,...typeof v.twisted==='boolean'&&{twisted:v.twisted}})).slice(-12):[];
const note=(list,seen)=>seen?clean([...clean(list),{...seen.chances,daisy:seen.daisy,direct:seen.direct,paired:seen.paired,twisted:seen.twisted}]):clean(list);
// How someone builds the first two layers is the same every time, and so is how they finish, so those wait until there's nothing else to say.
// No daisy seen isn't the same as going straight to the cross, so that has to have been seen too. Older notes didn't say.
const habits=[['straight',v=>v.daisy||(v.direct?false:undefined)],['pair',v=>!v.paired],['gold',v=>v.twisted],['last',v=>v.twisted]];
// The one thing most worth suggesting: missed in at least three solves, and not used in any of the last three. `known(k)` is whether it has been learnt.
function suggest(list,known=()=>false){
 const from=clean(list).map(v=>({...v,...Object.fromEntries(habits.map(([k,long])=>[k,long(v)===undefined?[0,0]:long(v)?[1,0]:[0,1]]))})),late=from.slice(-3),wait=k=>habits.findIndex(([h])=>h===k)+1;
 return [...kinds,...habits.map(([k])=>k)].map(k=>({k,n:from.filter(v=>v[k][0]).length})).filter(({k,n})=>n>2&&!known(k)&&late.every(v=>!v[k][1])).sort((a,b)=>wait(a.k)-wait(b.k)||b.n-a.n)[0]?.k||''
}
// What a list of solves shows, most often seen first: {k, quick, n, of}. The longer way or the quicker one, whichever they do more, in `n` of the `of` solves where it came up.
const noticed=list=>{
 const from=clean(list);
 return ['straight','facing','pair','bend','finish','gold'].map(k=>{
  const long=habits.find(([h])=>h===k)?.[1],seen=from.map(v=>long?long(v):v[k][0]?true:v[k][1]?false:undefined).filter(v=>v!==undefined),n=seen.filter(Boolean).length,quick=n*2<seen.length;
  return {k,quick,n:quick?seen.length-n:n,of:seen.length}
 }).filter(v=>v.of)
};
root.CubeCoach=Object.freeze({look,note,clean,suggest,noticed})
})(globalThis);
