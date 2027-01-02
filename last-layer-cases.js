// 3×3 last layer, target colour on top, first two layers complete.
// Start practice from solved with setup. In that hold, moves undoes setup.
// On another cube OLL only promises the top colour. PLL may need a final U
// adjustment. The lesson owns recognition, alignment, translation and display.
// All sequences were found by matching pairs of R/U/F paths on the lower
// cubies. Case labels follow the usual CFOP numbering and PLL lettering.
(root => {
  'use strict';
  const freeze = Object.freeze;
  function entry(id, name, group, turns) {
    const moves = freeze(turns.split(' '));
    const setup = freeze(moves.slice().reverse().map(m => m[1] === '2' ? m : m[1] ? m[0] : m + "'"));
    return freeze({id, name, group, moves, setup});
  }

  const pll = freeze([
    entry('Ua', 'Ua perm', 'edges', "R2 U' R' U' R U R U R U' R"),
    entry('Ub', 'Ub perm', 'edges', "R' U R' U' R' U' R' U R U R2"),
    entry('H', 'H perm', 'edges', "R2 U2 R' U2 R2 U2 R2 U2 R' U2 R2"),
    entry('Z', 'Z perm', 'edges', "F2 R2 U' F2 U R2 F2 R2 U R2 U' R2"),
    entry('Aa', 'Aa perm', 'corners', "R U' R F2 R' U R' U' R2 F2 R2"),
    entry('Ab', 'Ab perm', 'corners', "R2 F2 R2 U R U' R F2 R' U R'"),
    entry('E', 'E perm', 'corners', "F2 U' R2 U2 R2 F2 U' R2 U' R2 U2 F2 U F2"),
    entry('T', 'T perm', 'adjacent', "R U R' U' R' F R2 U' R' U' R U R' F'"),
    entry('Ja', 'Ja perm', 'adjacent', "F' U' R F R' U' R F' R' U2 F"),
    entry('Jb', 'Jb perm', 'adjacent', "R U2 F U' R' U R U F' U R'"),
    entry('Ra', 'Ra perm', 'adjacent', "R U' R F2 U R U R U' R' U' F2 R2"),
    entry('Rb', 'Rb perm', 'adjacent', "R' U2 R U2 R' F R U R' U' R' F' R2"),
    entry('F', 'F perm', 'adjacent', "R2 F R F' R' U' F' U F R2 U R' U' R"),
    entry('Y', 'Y perm', 'diagonal', "R' U' R F2 R' U R U F2 U' F2 U' F2"),
    entry('V', 'V perm', 'diagonal', "R F R F' U F' U' F2 R' F' U' R' U R'"),
    entry('Na', 'Na perm', 'diagonal', "F' U F2 R2 U F' R2 F U' R2 F2 U' F"),
    entry('Nb', 'Nb perm', 'diagonal', "R U' R2 F2 U' R F2 R' U F2 R2 U R'"),
    entry('Ga', 'Ga perm', 'double-cycle', "F2 R2 U F2 U F2 U' R U' R F2 R' U R"),
    entry('Gb', 'Gb perm', 'double-cycle', "R' U' R F2 R' U R' U F2 U' F2 U' R2 F2"),
    entry('Gc', 'Gc perm', 'double-cycle', "R2 F2 U' R2 U' R2 U F' U F' R2 F U' F'"),
    entry('Gd', 'Gd perm', 'double-cycle', "F U F' R2 F U' F U' R2 U R2 U F2 R2")
  ]);

  // Groups describe the top edges before the algorithm, ignoring corners.
  const oll = freeze([
    entry('OLL26', 'OLL 26 (Anti-Sune)', 'cross', "R U2 R' U' R U' R'"),
    entry('OLL27', 'OLL 27 (Sune)', 'cross', "R U R' U R U2 R'"),
    entry('OLL24', 'OLL 24 (T)', 'cross', "R' U' R F R' U R U' F'"),
    entry('OLL25', 'OLL 25 (L)', 'cross', "F U R' U' R F' R' U R"),
    entry('OLL22', 'OLL 22 (Pi)', 'cross', "R U2 R2 U' R2 U' R2 U2 R"),
    entry('OLL23', 'OLL 23 (U)', 'cross', "R' U2 R F U' R' U' R U F'"),
    entry('OLL21', 'OLL 21 (H)', 'cross', "R' U2 R U R' U' R U R' U R"),
    entry('OLL1', 'OLL 1', 'dot', "R U2 R2 F R F' U2 R' F R F'"),
    entry('OLL2', 'OLL 2', 'dot', "F R' F' R U2 F R' F' R2 U2 R'"),
    entry('OLL17', 'OLL 17', 'dot', "R' F' U2 F2 U R U' R' F' U2 R"),
    entry('OLL19', 'OLL 19', 'dot', "R' U2 F R U R' U' F2 U2 F R"),
    entry('OLL3', 'OLL 3', 'dot', "R' F2 R2 U2 R' F R U2 R2 F2 R"),
    entry('OLL4', 'OLL 4', 'dot', "R' F2 R2 U2 R' F' R U2 R2 F2 R"),
    entry('OLL18', 'OLL 18', 'dot', "R U2 R' F' U2 F R U' R2 F R F'"),
    entry('OLL20', 'OLL 20', 'dot', "R U' R2 F2 U' R F' R' U F2 R2 U R'"),
    entry('OLL45', 'OLL 45', 'line', "F R U R' U' F'"),
    entry('OLL33', 'OLL 33', 'line', "R U R' U' R' F R F'"),
    entry('OLL46', 'OLL 46', 'line', "R' U' R' F R F' U R"),
    entry('OLL39', 'OLL 39', 'line', "F R' F' U' F U R U' F'"),
    entry('OLL40', 'OLL 40', 'line', "R' F R U R' U' F' U R"),
    entry('OLL14', 'OLL 14', 'line', "R' F R U R' F' R F U' F'"),
    entry('OLL51', 'OLL 51', 'line', "F U R U' R' U R U' R' F'"),
    entry('OLL52', 'OLL 52', 'line', "R' F' U' F U' R U R' U R"),
    entry('OLL13', 'OLL 13', 'line', "F R U R2 U' R F' R' U R"),
    entry('OLL34', 'OLL 34', 'line', "R U R2 U' R' F R U R U' F'"),
    entry('OLL55', 'OLL 55', 'line', "R U2 R2 U' R U' R' U2 F R F'"),
    entry('OLL15', 'OLL 15', 'line', "F U2 F2 U' F2 R U' R' F2 U F"),
    entry('OLL16', 'OLL 16', 'line', "R' U2 R2 U R2 F' U F R2 U' R'"),
    entry('OLL57', 'OLL 57', 'line', "F U R' U' R' U' R' U R U R F'"),
    entry('OLL56', 'OLL 56', 'line', "F R' F' R U2 F' U F U' R U2 R'"),
    entry('OLL43', 'OLL 43', 'L', "R' U' F' U F R"),
    entry('OLL44', 'OLL 44', 'L', "F U R U' R' F'"),
    entry('OLL37', 'OLL 37', 'L', "F R' F' R U R U' R'"),
    entry('OLL5', 'OLL 5', 'L', "F' U' F2 R' F' R2 U' R'"),
    entry('OLL6', 'OLL 6', 'L', "R U R2 F R F2 U F"),
    entry('OLL7', 'OLL 7', 'L', "F R' F' R U2 R U2 R'"),
    entry('OLL8', 'OLL 8', 'L', "R U2 R' U2 R' F R F'"),
    entry('OLL31', 'OLL 31', 'L', "R' U' F U R U' R' F' R"),
    entry('OLL32', 'OLL 32', 'L', "F U R' U' F' U F R F'"),
    entry('OLL35', 'OLL 35', 'L', "R U2 R2 F R F' R U2 R'"),
    entry('OLL49', 'OLL 49', 'L', "F R' F2 R U2 R U2 R' F"),
    entry('OLL50', 'OLL 50', 'L', "F' R U2 R' U2 R' F2 R F'"),
    entry('OLL9', 'OLL 9', 'L', "R' U' R F R' F' U F R F'"),
    entry('OLL10', 'OLL 10', 'L', "F U F' R' F R U' R' F' R"),
    entry('OLL47', 'OLL 47', 'L', "R' F' U' F U F' U' F U R"),
    entry('OLL48', 'OLL 48', 'L', "F R U R' U' R U R' U' F'"),
    entry('OLL36', 'OLL 36', 'L', "R' F' U' F2 U R U' R' F' R"),
    entry('OLL38', 'OLL 38', 'L', "F R U R2 U' F' U F R F'"),
    entry('OLL29', 'OLL 29', 'L', "F R' U' R2 U' R2 U2 R U' F'"),
    entry('OLL30', 'OLL 30', 'L', "R' F U F2 U F2 U2 F' U R"),
    entry('OLL41', 'OLL 41', 'L', "F U' F' U2 F U R U' R' U' F'"),
    entry('OLL42', 'OLL 42', 'L', "R' U R U2 R' U' F' U F U R"),
    entry('OLL53', 'OLL 53', 'L', "R' F R F' U' F R' F' R2 U' R'"),
    entry('OLL54', 'OLL 54', 'L', "F R' F' R U R' F R F2 U F"),
    entry('OLL11', 'OLL 11', 'L', "R' F' U' F2 R' F' R2 U' R' U2 R"),
    entry('OLL12', 'OLL 12', 'L', "F R U R2 F R F2 U F U2 F'"),
    entry('OLL28', 'OLL 28', 'L', "R2 U' R' F R F2 U F2 R F' R")
  ]);
  root.LastLayerCases = freeze({pll, oll});
})(globalThis);
