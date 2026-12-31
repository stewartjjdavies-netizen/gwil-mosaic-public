// Run with node home-dynamic/design/logo.test.cjs. Test the downloaded reference itself.
const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const html = fs.readFileSync(process.argv[2] || __dirname + '/preview.html', 'utf8');
const code = html.split('<script>')[1].split('</script>')[0];
new Function(code); // parse the complete script, including the UI
function section(from, to) {
  const start = code.indexOf(from), end = code.indexOf(to, start);
  assert(start >= 0 && end > start, 'Missing preview section ' + from);
  return code.slice(start, end);
}
// Only the drawing surface and UI feedback are stubbed. Use the real Home turn and replay paths.
const api = vm.runInNewContext([
  section('// Shared Home artwork', "const names=['3×3 Cube'"),
  section('const twoSetup', '// Still images share'),
  section('const logoMoves', 'const sheet='),
  section('function pos(', 'function refresh('),
  section('function newGame(', 'function activate('),
  section('function inv(', 'function updateStep'),
  `const entries=[[],[],[]], stats=[0,0,0], main={hidden:false}, replay=null, launching=false;
   function refresh(){}
   for(let i=0;i<3;i++) boards.push({settle(){},animate(){},show(){}});
   ({cubePaint,pyrPaint,models:[CubeQuestHome.geometry(3),CubeQuestHome.geometry(2),PyrModel],
     select(i){active=i}, pos, plan, undo, playTurn, newGame})`
].join('\n'));
assert.equal(Object.values(api.cubePaint).join(), '#ffe062,#ff962f,#77e37a,#eef0f3,#fe7364,#40b4fd');
assert.equal(Object.values(api.pyrPaint).join(), '#ffe062,#fe7364,#77e37a,#40b4fd');
let tests = 0;
for (const [i, model] of api.models.entries()) {
  api.select(i);
  const initial = api.pos();
  const visible = ['UUUUUUUUURRRRRRRRRFBFFFFFFF','UUUURRRRFFBF','GGGGBGGGG'][i];
  assert.equal(i === 2 ? initial.slice(27) : initial.slice(0, visible.length), visible);
  if (i === 2) assert.equal(initial.slice(9,18),'RRRRRRRRR');
  const legal = i === 2 ? model.moves : [...(i ? 'URFDLB' : 'URFDLBMES')].flatMap(m => [m,m+"'",m+'2']);
  const check = () => {
    const before = api.pos(), {states,moves} = api.plan();
    assert.equal(states[0],before);
    assert.equal(states.length,moves.length+1);
    assert.equal(states.at(-1),model.solved);
    // Prove reachability starting from a solved puzzle, checking every intermediate state.
    let s = model.solved;
    for(let k=moves.length-1; k>=0; --k) {
      const m=moves[k];
      assert(legal.includes(m));
      s=model.turn(s,m.endsWith('2') ? m : m.length===1 ? m+"'" : m[0]);
      assert.equal(s,states[k]);
    }
    assert.equal(s,before);
    assert.equal(api.pos(),before);
    ++tests;
  };
  check();
  for (const m of legal) {
    api.playTurn(i,m);
    check();
    api.undo();
    assert.equal(api.pos(),initial);
  }
  for (let k=0;k<40;k++) {
    api.playTurn(i,legal[(k*7+Math.floor(k/3))%legal.length]);
    check();
  }
  for (let n=0;n<5;n++) {api.newGame();check()}
  api.newGame(true);
  assert.equal(api.pos(),initial);
  check();
}
console.log('Home palettes and ' + tests + ' complete replay checks passed');
