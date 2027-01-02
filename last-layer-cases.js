// 3×3 last layer, target colour on top, first two layers complete.
// Start practice from solved with setup. In that hold, moves undoes setup.
// On another cube OLL only promises the top colour. PLL may need a final U
// adjustment. Align to the setup before using the cue.
// The 3×3 lesson shows the top colour (U here) as yellow, with front at the bottom.
// Read each side's top row face-on. Bar = three matching stickers, pair =
// two neighbours, headlights = matching corners. Parts count move tokens
// (including double turns as one) between memory breaks. The lesson owns
// translation and display. PLL includes the teaching sequences agreed on #170.
(root => {
  'use strict';
  const freeze = Object.freeze;
  function entry(id, name, group, turns, parts, look) {
    const moves = freeze(turns.split(' '));
    const setup = freeze(moves.slice().reverse().map(m => m[1] === '2' ? m : m[1] ? m[0] : m + "'"));
    return freeze({id, name, group, moves, setup, parts:freeze(parts), ...(look ? {look} : {})});
  }

  const pll = freeze([
    entry('Ua', 'Ua perm', 'edges', "R2 U' R' U' R U R U R U' R", [4,3,4],
      "Front bar. On the left, the middle colour is opposite the corners."),
    entry('Ub', 'Ub perm', 'edges', "R' U R' U' R' U' R' U R U R2", [4,3,4],
      "Front bar. On the right, the middle colour is opposite the corners."),
    entry('H', 'H perm', 'edges', "R2 U2 R' U2 R2 U2 R2 U2 R' U2 R2", [4,3,4],
      "Headlights on all four sides. Each middle colour is opposite its corners."),
    entry('Z', 'Z perm', 'edges', "F2 R2 U' F2 U R2 F2 R2 U R2 U' R2", [4,4,4],
      "Headlights all round. The front and left rows swap middle colours."),
    entry('Aa', 'Aa perm', 'corners', "R U' R F2 R' U R' U' R2 F2 R2", [4,4,3],
      "Back headlights. The front and left pairs meet at their shared corner."),
    entry('Ab', 'Ab perm', 'corners', "R2 F2 R2 U R U' R F2 R' U R'", [3,4,4],
      "Back headlights. The front and right pairs meet at their shared corner."),
    entry('E', 'E perm', 'corners', "F2 U' R2 U2 R2 F2 U' R2 U' R2 U2 F2 U F2", [3,4,4,3],
      "Opposite corners on every side, with no matching pairs."),
    entry('T', 'T perm', 'adjacent', "R U R' U' R' F R2 U' R' U' R U R' F'", [4,3,4,3],
      "Left headlights. A pair on the left of the front row and the right of the back row."),
    entry('Ja', 'Ja perm', 'adjacent', "R' U L' U2 R U' R' U2 R L", [3,3,4],
      "Front bar. Each of the other three rows has a pair on its left."),
    entry('Jb', 'Jb perm', 'adjacent', "R U R' F' R U R' U' R' F R2 U' R'", [4,4,3,2],
      "Left bar. Each of the other three rows has a pair on its right."),
    entry('Ra', 'Ra perm', 'adjacent', "R U' R' U' R U R D R' U' R D' R' U2 R'", [4,3,4,4],
      "Left headlights. The only pair is on the left of the front row."),
    entry('Rb', 'Rb perm', 'adjacent', "R2 F R U R U' R' F' R U2 R' U2 R", [2,4,4,3],
      "Left headlights. The only pair is on the right of the back row."),
    entry('F', 'F perm', 'adjacent', "R' U' F' R U R' U' R' F R2 U' R' U' R U R' U R", [3,4,4,4,3],
      "Left bar. No two stickers match on any of the other three rows."),
    entry('Y', 'Y perm', 'diagonal', "F R U' R' U' R U R' F' R U R' U' R' F R F'", [5,4,4,4],
      "No headlights. Pairs on the left of the front row and the right of the right row."),
    entry('V', 'V perm', 'diagonal', "R F R F' U F' U' F2 R' F' U' R' U R'", [4,4,4,2],
      "No headlights. Pairs on the right of the back row and the left of the left row."),
    entry('Na', 'Na perm', 'diagonal', "R U R' U R U R' F' R U R' U' R' F R2 U' R' U2 R U' R'", [4,4,4,3,2,4],
      "Each row has a pair on its right and the opposite colour on its left."),
    entry('Nb', 'Nb perm', 'diagonal', "R' U R U' R' F' U' F R U R' F R' F' R U' R", [4,4,4,5],
      "Each row has a pair on its left and the opposite colour on its right."),
    entry('Ga', 'Ga perm', 'double-cycle', "R2 U R' U R' U' R U' R2 D U' R' U R D'", [5,5,5],
      "Left headlights. The only pair is on the right of the front row."),
    entry('Gb', 'Gb perm', 'double-cycle', "R' U' R U D' R2 U R' U R U' R U' R2 D", [5,5,5],
      "Left headlights. The only pair is on the right of the right row."),
    entry('Gc', 'Gc perm', 'double-cycle', "R2 U' R U' R U R' U R2 D' U R U' R' D", [5,5,5],
      "Left headlights. The only pair is on the left of the back row."),
    entry('Gd', 'Gd perm', 'double-cycle', "R U R' U' D R2 U' R U' R' U R' U R2 D'", [5,5,5],
      "Left headlights. The only pair is on the left of the right row.")
  ]);

  // Groups describe the top edges before the algorithm, ignoring corners.
  const oll = freeze([
    entry('OLL26', 'OLL 26 (Anti-Sune)', 'cross', "R U2 R' U' R U' R'", [4,3],
      "One yellow corner on top at back right. Look for yellow on the left of the front face."),
    entry('OLL27', 'OLL 27 (Sune)', 'cross', "R U R' U R U2 R'", [4,3],
      "One yellow corner on top at front left. Look for yellow on the right of the front face."),
    entry('OLL24', 'OLL 24 (T)', 'cross', "R' U' R F R' U R U' F'", [3,3,3],
      "Both right corners are yellow on top. One yellow sticker each on the front and back."),
    entry('OLL25', 'OLL 25 (L)', 'cross', "F U R' U' R F' R' U R", [3,3,3],
      "Yellow on top at front right and back left. Look for yellow on the left face."),
    entry('OLL22', 'OLL 22 (Pi)', 'cross', "R U2 R2 U' R2 U' R2 U2 R", [3,3,3],
      "No yellow corners on top. Two face left, one faces forwards and one faces backwards."),
    entry('OLL23', 'OLL 23 (U)', 'cross', "R' U2 R F U' R' U' R U F'", [3,3,4],
      "Both front corners are yellow on top. Two yellow stickers on the back face."),
    entry('OLL21', 'OLL 21 (H)', 'cross', "R' U2 R U R' U' R U R' U R", [4,3,4],
      "No yellow corners on top. Two yellow stickers face forwards and two face backwards."),
    entry('OLL1', 'OLL 1', 'dot', "R U2 R2 F R F' U2 R' F R F'", [4,3,4]),
    entry('OLL2', 'OLL 2', 'dot', "F R' F' R U2 F R' F' R2 U2 R'", [4,3,4]),
    entry('OLL17', 'OLL 17', 'dot', "R' F' U2 F2 U R U' R' F' U2 R", [3,4,4]),
    entry('OLL19', 'OLL 19', 'dot', "R' U2 F R U R' U' F2 U2 F R", [3,4,4]),
    entry('OLL3', 'OLL 3', 'dot', "R' F2 R2 U2 R' F R U2 R2 F2 R", [4,3,4]),
    entry('OLL4', 'OLL 4', 'dot', "R' F2 R2 U2 R' F' R U2 R2 F2 R", [4,3,4]),
    entry('OLL18', 'OLL 18', 'dot', "R U2 R' F' U2 F R U' R2 F R F'", [3,3,3,3]),
    entry('OLL20', 'OLL 20', 'dot', "R U' R2 F2 U' R F' R' U F2 R2 U R'", [3,4,4,2]),
    entry('OLL45', 'OLL 45', 'line', "F R U R' U' F'", [1,4,1]),
    entry('OLL33', 'OLL 33', 'line', "R U R' U' R' F R F'", [4,4]),
    entry('OLL46', 'OLL 46', 'line', "R' U' R' F R F' U R", [2,4,2]),
    entry('OLL39', 'OLL 39', 'line', "F R' F' U' F U R U' F'", [3,3,3]),
    entry('OLL40', 'OLL 40', 'line', "R' F R U R' U' F' U R", [3,3,3]),
    entry('OLL14', 'OLL 14', 'line', "R' F R U R' F' R F U' F'", [3,4,3]),
    entry('OLL51', 'OLL 51', 'line', "F U R U' R' U R U' R' F'", [1,4,4,1]),
    entry('OLL52', 'OLL 52', 'line', "R' F' U' F U' R U R' U R", [4,3,3]),
    entry('OLL13', 'OLL 13', 'line', "F R U R2 U' R F' R' U R", [3,4,3]),
    entry('OLL34', 'OLL 34', 'line', "R U R2 U' R' F R U R U' F'", [3,4,4]),
    entry('OLL55', 'OLL 55', 'line', "R U2 R2 U' R U' R' U2 F R F'", [4,4,3]),
    entry('OLL15', 'OLL 15', 'line', "F U2 F2 U' F2 R U' R' F2 U F", [3,4,4]),
    entry('OLL16', 'OLL 16', 'line', "R' U2 R2 U R2 F' U F R2 U' R'", [3,4,4]),
    entry('OLL57', 'OLL 57', 'line', "F U R' U' R' U' R' U R U R F'", [1,4,4,2,1]),
    entry('OLL56', 'OLL 56', 'line', "F R' F' R U2 F' U F U' R U2 R'", [5,3,4]),
    entry('OLL43', 'OLL 43', 'L', "R' U' F' U F R", [3,3]),
    entry('OLL44', 'OLL 44', 'L', "F U R U' R' F'", [1,4,1]),
    entry('OLL37', 'OLL 37', 'L', "F R' F' R U R U' R'", [4,4]),
    entry('OLL5', 'OLL 5', 'L', "F' U' F2 R' F' R2 U' R'", [4,4]),
    entry('OLL6', 'OLL 6', 'L', "R U R2 F R F2 U F", [4,4]),
    entry('OLL7', 'OLL 7', 'L', "F R' F' R U2 R U2 R'", [4,4]),
    entry('OLL8', 'OLL 8', 'L', "R U2 R' U2 R' F R F'", [4,4]),
    entry('OLL31', 'OLL 31', 'L', "R' U' F U R U' R' F' R", [3,4,2]),
    entry('OLL32', 'OLL 32', 'L', "F U R' U' F' U F R F'", [3,4,2]),
    entry('OLL35', 'OLL 35', 'L', "R U2 R2 F R F' R U2 R'", [3,3,3]),
    entry('OLL49', 'OLL 49', 'L', "F R' F2 R U2 R U2 R' F", [3,3,3]),
    entry('OLL50', 'OLL 50', 'L', "F' R U2 R' U2 R' F2 R F'", [3,3,3]),
    entry('OLL9', 'OLL 9', 'L', "R' U' R F R' F' U F R F'", [3,3,4]),
    entry('OLL10', 'OLL 10', 'L', "F U F' R' F R U' R' F' R", [3,3,4]),
    entry('OLL47', 'OLL 47', 'L', "R' F' U' F U F' U' F U R", [1,4,4,1]),
    entry('OLL48', 'OLL 48', 'L', "F R U R' U' R U R' U' F'", [1,4,4,1]),
    entry('OLL36', 'OLL 36', 'L', "R' F' U' F2 U R U' R' F' R", [4,3,3]),
    entry('OLL38', 'OLL 38', 'L', "F R U R2 U' F' U F R F'", [4,3,3]),
    entry('OLL29', 'OLL 29', 'L', "F R' U' R2 U' R2 U2 R U' F'", [3,4,3]),
    entry('OLL30', 'OLL 30', 'L', "R' F U F2 U F2 U2 F' U R", [3,4,3]),
    entry('OLL41', 'OLL 41', 'L', "F U' F' U2 F U R U' R' U' F'", [3,4,4]),
    entry('OLL42', 'OLL 42', 'L', "R' U R U2 R' U' F' U F U R", [3,4,4]),
    entry('OLL53', 'OLL 53', 'L', "R' F R F' U' F R' F' R2 U' R'", [4,3,4]),
    entry('OLL54', 'OLL 54', 'L', "F R' F' R U R' F R F2 U F", [4,3,4]),
    entry('OLL11', 'OLL 11', 'L', "R' F' U' F2 R' F' R2 U' R' U2 R", [3,4,4]),
    entry('OLL12', 'OLL 12', 'L', "F R U R2 F R F2 U F U2 F'", [3,4,4]),
    entry('OLL28', 'OLL 28', 'L', "R2 U' R' F R F2 U F2 R F' R", [3,4,4])
  ]);
  root.LastLayerCases = freeze({pll, oll});
})(globalThis);
