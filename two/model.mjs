// Physical colours are fixed. Array positions follow the player's current hold.
export const faces='URFDLB', solved='UUUURRRRFFFFDDDDLLLLBBBB';
const vectors=[[0,1,0],[1,0,0],[0,0,1],[0,-1,0],[-1,0,0],[0,0,-1]];
const dot=(a,b)=>a.reduce((v,x,i)=>v+x*b[i],0);
const cross=([x,y,z],[a,b,c])=>[y*c-z*b,z*a-x*c,x*b-y*a];
export const tiles=vectors.flatMap((normal,i)=>{
  const up=vectors[i===0?5:i===3?2:0], right=cross(up,normal);
  return [0,1,2,3].map(k=>({normal,up,right,point:normal.map((x,j)=>
    x+(k%2?1:-1)*right[j]+(k<2?1:-1)*up[j])}));
});
const maps=new Map();
for(const m of faces+'xyz'){
  const axis=vectors[faces.indexOf(faces.includes(m)?m:'RUF'['xyz'.indexOf(m)])];
  const rot=v=>cross(v,axis).map((x,i)=>x+axis[i]*dot(axis,v));
  const map=[];
  tiles.forEach(({point,normal},i)=>{
    if(faces.includes(m)&&dot(point,axis)<0){map[i]=i;return}
    const p=rot(point),n=rot(normal);
    map[tiles.findIndex(t=>dot(t.point,p)===3&&dot(t.normal,n)===1)]=i;
  });
  maps.set(m,map);
}
export function turn(s,m){
  if(!/^[URFDLBxyz]['2]?$/.test(m))throw Error('move');
  const map=maps.get(m[0]);
  for(let n=m[1]==='2'?2:m[1]?3:1;n;n--)s=map.map(i=>s[i]).join('');
  return s;
}
export function replay(s,moves){
  if(typeof moves==='string')moves=moves.trim()?moves.trim().split(/\s+/):[];
  return moves.reduce(turn,s);
}
// Each triple is cyclic, with down-back-left last. Its colours define a
// solved reference in this hold, without rotating the player's input.
const groups=[[3,4,9],[2,8,17],[0,16,21],[1,20,5],[13,11,6],[12,19,10],[15,7,22],[14,23,18]];
const triples=s=>groups.map(g=>g.map(i=>s[i]).join(''));
const home=triples(solved);
export function decode(s){
  if(typeof s!=='string'||s.length!==24||[...faces].some(f=>s.split(f).length!==5))throw Error('colours');
  const anchor=triples(s)[7];
  if(!home.some(h=>(h+h).includes(anchor)))throw Error('corner');
  const labels={};
  [...anchor].forEach((c,i)=>{
    labels[c]='DBL'[i];
    labels[faces[(faces.indexOf(c)+3)%6]]='UFR'[i];
  });
  const p=[],o=[];
  for(const t of triples([...s].map(c=>labels[c]).join(''))){
    const j=home.findIndex(h=>(h+h).includes(t));
    if(j<0)throw Error('corner');
    if(p.includes(j))throw Error('duplicate');
    p.push(j);o.push((home[j]+home[j]).indexOf(t));
  }
  if(o.reduce((a,b)=>a+b)%3)throw Error('twist');
  return {p:p.slice(0,7),o:o.slice(0,7)};
}
