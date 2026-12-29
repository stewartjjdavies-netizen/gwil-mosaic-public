// Independent sticker model. Each face is read from outside, row-major.
// U has B above it, D has F above it, and all side faces have U above.
(function (root) {
  'use strict';
  const faces = 'URFDLB';
  const solved = [...faces].map(f => f.repeat(9)).join('');
  const corners = [[8,9,20],[6,18,38],[0,36,47],[2,45,11],
                   [29,26,15],[27,44,24],[33,53,42],[35,17,51]];
  const edges = [[5,10],[7,19],[3,37],[1,46],[32,16],[28,25],
                 [30,43],[34,52],[23,12],[21,41],[50,39],[48,14]];
  const read = (s, ids) => ids.map(i => s[i]).join('');
  const fail = (code, indices = []) => ({ok:false,code,indices});
  function inspect(s, groups, kind) {
    const pieces = groups.map(g => read(solved,g));
    const seen = new Map();
    let sum = 0, parity = 0;
    for (const ids of groups) {
      const colours = read(s, ids);
      let piece = -1, rotation = 0;
      // Allow cyclic rotations only. A reflected corner is impossible.
      for (; rotation < ids.length; rotation++) {
        piece = pieces.indexOf(colours.slice(rotation) + colours.slice(0,rotation));
        if (piece >= 0) break;
      }
      if (piece < 0) return fail(kind, ids.slice());
      if (seen.has(piece)) return fail('duplicate-'+kind, seen.get(piece).concat(ids));
      for (const prev of seen.keys()) if (prev > piece) parity ^= 1;
      seen.set(piece, ids);
      sum += rotation;
    }
    if (sum % groups[0].length) return fail(kind+'-orientation');
    return {ok:true, parity};
  }
  function check(s) {
    if (typeof s !== 'string' || s.length !== 54) return fail('length');
    const counts = Array(6).fill(0);
    for (let i=0;i<54;i++) {
      const k = faces.indexOf(s[i]);
      if (k < 0) return fail('symbol',[i]);
      if (i%9===4 && k!==Math.floor(i/9)) return fail('centre',[i]);
      counts[k]++;
    }
    if (counts.some(n=>n!==9)) return fail('count',
      Array.from({length:54},(_,i)=>i).filter(i=>i%9!==4 && counts[faces.indexOf(s[i])]>9));
    const c = inspect(s,corners,'corner');
    if (!c.ok) return c;
    const e = inspect(s,edges,'edge');
    if (!e.ok) return e;
    if (c.parity !== e.parity) return fail('parity');
    return {ok:true,code:'ok',indices:[]};
  }
  // Clockwise face as seen from outside, followed by its four adjoining strips.
  const strips = [
    [[18,19,20],[36,37,38],[45,46,47],[9,10,11]],
    [[20,23,26],[2,5,8],[51,48,45],[29,32,35]],
    [[6,7,8],[9,12,15],[29,28,27],[44,41,38]],
    [[24,25,26],[15,16,17],[51,52,53],[42,43,44]],
    [[0,3,6],[18,21,24],[27,30,33],[53,50,47]],
    [[2,1,0],[36,39,42],[33,34,35],[17,14,11]]
  ];
  const turns = new Map();
  strips.forEach((ring,f)=>{
    const p = Array.from({length:54},(_,i)=>i);
    [6,3,0,7,4,1,8,5,2].forEach((v,i)=>p[9*f+i]=9*f+v);
    ring.forEach((strip,j)=>strip.forEach((src,k)=>p[ring[(j+1)%4][k]]=src));
    let q=p;
    for (const suffix of ['', '2', "'"]) {
      turns.set(faces[f]+suffix,q);
      q=q.map(i=>p[i]);
    }
  });
  function replay(s,moves) {
    if (!check(s).ok) throw new TypeError('Invalid cube');
    if (typeof moves==='string') moves=moves.trim()?moves.trim().split(/\s+/):[];
    if (!Array.isArray(moves)) throw new TypeError('Invalid route');
    for (const token of moves) {
      const p=turns.get(token);
      if (!p) throw new TypeError('Invalid turn');
      s=read(s,p);
    }
    return s;
  }
  function solves(s,moves) {
    try { return replay(s,moves)===solved; } catch { return false; }
  }
  root.CubeCheck=Object.freeze({check,replay,solves,solved});
})(globalThis);
