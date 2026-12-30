# Cube solver

Works out how to solve a full 3×3 cube in a background worker. The game doesn't load it yet.

- `worker.js`: the solver. The messages it takes and sends are listed at the top.
- `min2phase.js`: the MIT engine by Shuang Chen, unchanged, with its licence. It finds a good route in milliseconds.
- `exact.c`, `exact.wasm`: the exact search. It rules out every shorter route, one length at a time.
- `setup.js`: turns that make a cube from a solved one without giving its short solution away. A separate, small worker.
- `complete.js`: lists the cubes that fit a partly read cube. Needs `cube-check.js`.
- `table.bin`: the search's data, 29.6 MB, 75 MB when open. To make it again, run `research/solver/build.sh`, then `solver/build.sh table`.
- `trial.html`: the phone speed test. Serve it beside the files above, with `tests/solver-cases.json` as `cases.json`.

## The promise

If a cube can be solved in 14 turns or fewer, the first answer sent is a shortest one. `proven` is only true when every shorter length has been ruled out. Without the data the solver still works, reports `coverage: "engine"` and only claims a proof for a solved cube.

Among equally short routes it picks the easiest to turn, using the same weights as the mosaic lessons, and says which way to hold the cube. White stays on top unless `noBack` was asked for. The `noBack` style allows up to two extra turns to avoid the back face. Not every cube has such a route, and `back` says how many back turns are left.

## Tests

`node tests/solver.mjs` needs Playwright and `table.bin`. It replays every route on its own cube, both as entered and as held.
