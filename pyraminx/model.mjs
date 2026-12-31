// Standalone Pyraminx geometry. Four fixed axes, 36 triangular stickers.
// U is the top apex, L/R the front base vertices, B the back base vertex.
// A face is identified by its opposite vertex; the colour scheme is a
// trial convention, not a claim about any particular physical brand.
export const axes = 'ULRB';
export const vertices = Object.freeze([
  [0,3,0], [-Math.sqrt(6),-1,Math.sqrt(2)],
  [Math.sqrt(6),-1,Math.sqrt(2)], [0,-1,-2*Math.sqrt(2)]
].map(Object.freeze));
export const faceColours = 'YBRG';
export const solved = [...faceColours].map(c=>c.repeat(9)).join('');
const add = (a,b)=>a.map((v,i)=>v+b[i]);
const unit = i=>Array.from({length:4},(_,j)=>+(i===j));
const key = (face, corners)=>face+':'+corners.map(v=>v.join('')).sort().join('/');
const point = weights=>vertices[0].map((_,d)=>weights.reduce((s,w,i)=>s+w*vertices[i][d]/3,0));
const cross = ([x,y,z],[a,b,c])=>[y*c-z*b,z*a-x*c,x*b-y*a];
const dot = (a,b)=>a.reduce((s,v,i)=>s+v*b[i],0);
const sub = (a,b)=>a.map((v,i)=>v-b[i]);

// Barycentric integer coordinates sum to three. Subdivide each face
// into six upward and three downward triangles, orienting them outward.
const cells=[];
for(let face=0;face<4;face++){
  const [a,b,c]=[0,1,2,3].filter(i=>i!==face);
  for(let degree of [2,1])for(let i=0;i<=degree;i++)for(let j=0;j<=degree-i;j++){
    const base=[0,0,0,0];base[a]=i;base[b]=j;base[c]=degree-i-j;
    const offsets=degree===2?[unit(a),unit(b),unit(c)]:
      [add(unit(a),unit(b)),add(unit(b),unit(c)),add(unit(c),unit(a))];
    const corners=offsets.map(v=>add(base,v));
    const coords=corners.map(point);
    if(dot(cross(sub(coords[1],coords[0]),sub(coords[2],coords[0])),vertices[face])>0){
      [corners[1],corners[2]]=[corners[2],corners[1]];
      [coords[1],coords[2]]=[coords[2],coords[1]];
    }
    const bands=Array.from({length:4},(_,axis)=>Math.min(...corners.map(v=>v[axis])));
    const kind=bands.includes(2)?'tip':degree===1?'centre':'edge';
    cells.push(Object.freeze({id:cells.length,face,corners:Object.freeze(corners.map(Object.freeze)),
      points:Object.freeze(coords.map(Object.freeze)),bands:Object.freeze(bands),kind}));
  }
}
export const stickers=Object.freeze(cells);
const index=new Map(stickers.map(s=>[key(s.face,s.corners),s.id]));

// Clockwise when looking from the tip down its axis. Rotating by 120
// degrees permutes the three other tetrahedron vertices.
function cycle(axis,prime){
  const [a,b,c]=[0,1,2,3].filter(i=>i!==axis);
  const positive=dot(cross(vertices[a],vertices[b]),vertices[axis])>0;
  const order=positive!==prime?[a,c,b]:[a,b,c];
  const p=[0,1,2,3];
  for(let i=0;i<3;i++)p[order[i]]=order[(i+1)%3];
  return p;
}
export const moves=Object.freeze([...axes,...axes.toLowerCase()].flatMap(m=>[m,m+"'"]));
export function permutation(move){
  if(!moves.includes(move))throw new Error('Invalid Pyraminx turn: '+move);
  const axis=axes.indexOf(move[0].toUpperCase()),tip=move[0]===move[0].toLowerCase();
  const p=cycle(axis,move.length===2);
  return stickers.map(s=>{
    if(s.bands[axis]<(tip?2:1))return s.id;
    const corners=s.corners.map(weights=>{
      const next=[0,0,0,0];
      for(let i=0;i<4;i++)next[p[i]]=weights[i];
      return next;
    });
    const to=index.get(key(p[s.face],corners));
    if(to===undefined)throw new Error('Non-geometric sticker move');
    return to;
  });
}
const perms=new Map(moves.map(m=>[m,permutation(m)]));
export function turn(state,move){
  if(typeof state!=='string'||state.length!==36)throw new Error('Expected 36 stickers');
  const p=perms.get(move);
  if(!p)throw new Error('Invalid Pyraminx turn: '+move);
  const next=Array(36);
  p.forEach((to,from)=>{next[to]=state[from]});
  return next.join('');
}
export function inverse(move){
  if(!perms.has(move))throw new Error('Invalid Pyraminx turn: '+move);
  return move.length===1?move+"'":move[0];
}
export function apply(state,sequence){
  return sequence.reduce(turn,state);
}
