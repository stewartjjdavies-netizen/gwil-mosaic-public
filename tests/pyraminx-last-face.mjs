// How often three scanned Pyraminx faces leave more than one possible last face. Every arrangement of the edges is tried; the corners are always settled by the other three faces.
// Run: node tests/pyraminx-last-face.mjs
import * as m from '../pyraminx/model.mjs';
const ids=[...Array(36).keys()].map(i=>String.fromCharCode(65+i)).join('');
const gens=['U','L','R','B'].map(a=>[...m.apply(ids,[a])].map(c=>ids.indexOf(c)));
// Edge stickers are the ones in orbits of 12; follow the whole puzzle but keep only those.
const orbit=i=>{const s=new Set([i]);for(const x of s)for(const g of gens){s.add(g[x]);s.add(g.indexOf(x))}return s};
const edge=[...Array(36).keys()].filter(i=>orbit(i).size===12);console.log('edge stickers',edge.length,'per face',[0,1,2,3].map(f=>edge.filter(i=>i/9>>0===f).length));
const sol=m.solved,key=a=>a.join(',');let start=edge.map(i=>i),seen=new Map([[key(start),start]]),q=[start];const pos=new Map(edge.map((e,i)=>[e,i]));
while(q.length){const n=[];for(const s of q)for(const g of gens){const t=edge.map(e=>s[pos.get(g[e])]),k=key(t);if(!seen.has(k)){seen.set(k,t);n.push(t)}}q=n}
console.log('all edge arrangements',seen.size);
for(const f of [0,1,2,3]){const groups=new Map();for(const s of seen.values()){const c=s.map(x=>sol[x]),k=c.filter((_,i)=>(edge[i]/9>>0)!==f).join(''),l=c.filter((_,i)=>(edge[i]/9>>0)===f).join('');if(!groups.has(k))groups.set(k,[]);groups.get(k).push(l)}
 const size={},ask={};for(const g of groups.values()){const u=new Set(g);if(u.size!==g.length)throw 'same last face twice';size[g.length]=(size[g.length]||0)+g.length;
  if(g.length>1){const best=Math.max(...[0,1,2].map(j=>new Set(g.map(l=>l[j])).size));ask[g.length+' fit, best single sticker splits into '+best]=(ask[g.length+' fit, best single sticker splits into '+best]||0)+1}}
 console.log('last face',f,'puzzles by how many last faces fit:',size,ask);if(f===0){const ex=[...groups].filter(([,g])=>g.length>1)[0];console.log('example',ex)}}
