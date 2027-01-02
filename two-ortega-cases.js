// Ortega for a 2×2. No UI or storage. Use the 24 stickers in two/model.mjs order.
// Hold the first single-colour face underneath. Side pairs need not match.
// TwoOrtegaCases.next(state, replay) takes the model's replay(state, moves).
// Play lead, moves, finish in that order, then ask again. setup is for practising
// a case from solved, never part of the answer. The lesson supplies its own text.
(root => {
  'use strict';
  const freeze = Object.freeze, faces = 'URFDLB';
  const inverse = moves => moves.slice().reverse().map(m => m[1] === '2' ? m : m[1] ? m[0] : m + "'");
  function entry(id, name, cue, text) {
    const moves = freeze(text.split(' '));
    return freeze({id, name, cue, moves, setup: freeze(inverse(moves))});
  }

  // Top colour on the four side rows, in front, right, back, left order.
  // Each pair is read looking straight at that side. 1 marks the top colour.
  const oll = freeze([
    entry('sune', 'Sune', '01 01 01 00', "R U R' U R U2 R'"),
    entry('anti-sune', 'Anti-Sune', '10 10 00 10', "R U2 R' U' R U' R'"),
    entry('u', 'U', '00 00 00 11', "F R U R' U' F'"),
    entry('t', 'T', '10 00 01 00', "R U R' U' R' F R F'"),
    entry('l', 'L', '10 01 00 00', "F R' F' R U R U' R'"),
    entry('h', 'H', '11 00 11 00', 'R2 U2 R U2 R2'),
    entry('pi', 'Pi', '01 00 10 11', "R U2 R2 U' R2 U' R2 U2 R")
  ]);

  // Matching pairs on the four sides of each layer. A letter is the side
  // with the only pair, * means all four match and - means none match.
  // First symbol is the upper layer. Both all-matching needs just alignment.
  const pbl = freeze([
    entry('diagonal-both', 'Diagonal on both', '- -', 'R2 F2 R2'),
    entry('adjacent-both', 'Adjacent on both', 'B B', 'R2 U F2 U2 R2 U R2'),
    entry('adjacent-diagonal', 'Adjacent and diagonal', 'F -', "R U' R F2 R' U R'"),
    entry('adjacent-one', 'Adjacent on one layer', 'L *', "R2 F2 R' U' R F2 R' U R'"),
    entry('diagonal-one', 'Diagonal on one layer', '- *', "R2 U' R U F R2 F U' R' U F'")
  ]);

  const sides = [8, 4, 20, 16];
  const solid = (s, i) => s[i] === s[i+1] && s[i] === s[i+2] && s[i] === s[i+3];
  const done = s => [0, 4, 8, 12, 16, 20].every(i => solid(s, i));
  const row = (s, offset) => {
    const pairs = sides.filter(i => s[i+offset] === s[i+offset+1]);
    return pairs.length === 4 ? '*' : pairs.length === 0 ? '-' :
      pairs.length === 1 ? faces[pairs[0]/4] : '?';
  };
  const upper = [[], ['U'], ['U2'], ["U'"]];
  const lower = [[], ['D'], ['D2'], ["D'"]];
  // Same case upside down, expressed in the player's current hold.
  const flip = f => ({U:'D', D:'U', F:'B', B:'F'}[f] || f);
  function next(s, replay) {
    if (typeof s !== 'string' || s.length !== 24 || [...faces].some(f => s.split(f).length !== 5)) return null;
    if (!solid(s, 12)) return {stage:'face'};
    const top = faces[(faces.indexOf(s[12])+3)%6];
    if (!solid(s, 0)) {
      for (const lead of upper) {
        const a = replay(s, lead);
        const cue = sides.map(i => [i, i+1].map(j => a[j] === top ? 1 : 0).join('')).join(' ');
        const match = oll.find(e => e.cue === cue);
        if (match) return {stage:'oll', id:match.id, lead:lead.slice(), moves:match.moves, finish:[]};
      }
      return null;
    }
    if (s[0] !== top) return null;
    for (const finish of upper) if (done(replay(s, finish))) {
      return {stage:finish.length ? 'align' : 'done', lead:[], moves:[], finish:finish.slice()};
    }
    for (const u of upper) for (const d of lower) {
      const lead = [...u, ...d], a = replay(s, lead);
      const hi = row(a, 0), lo = row(a, 2);
      for (const reversed of [false, true]) {
        const cue = reversed ? flip(lo) + ' ' + flip(hi) : hi + ' ' + lo;
        const match = pbl.find(e => e.cue === cue);
        if (!match) continue;
        const moves = reversed ? match.moves.map(m => flip(m[0]) + m.slice(1)) : match.moves;
        const after = replay(a, moves);
        const finish = upper.find(turns => done(replay(after, turns)));
        if (finish) return {stage:'pbl', id:match.id, reversed, lead, moves, finish:finish.slice()};
      }
    }
    return null;
  }
  root.TwoOrtegaCases = freeze({oll, pbl, next});
})(globalThis);
