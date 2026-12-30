# Interactive Home (#40/#41) — isolated draft

Real 3×3 or 2×2 challenge; face, whole-cube and 3×3 middle-slice turns; completion, undo, returning context; direct My Cube and both Dailies. No app storage writes or automatic launch. English only. Not the rejected #52.

Load home-dynamic/home.js as classic script. It owns its scoped styling.

```js
const home=CubeQuestHome.mount(host,{size:3,context:{dailyScramble:2,dailySolve:1,resume:{destination:'mosaic',label:'Continue your picture'}},onRoute:detail=>{ /* host routing */ }});
// home.updateContext(context); home.close() before replacing host.
```

Routes: {destination:'own',puzzle:'3x3'} retains existing My Cube choice; Home challenge size does not override it. {destination:'challenge',puzzle:'2x2'|'3x3',position,frame:'physical-URFDLB-WRGYOB'} sends actual visible state/hold (URFDLB row-major, U back edge uppermost, D front edge uppermost; U white, R red, F green, D yellow, L orange, B blue). For 3×3 remap relative to current centres and retain physical colours/hold for replay, not old red-front solverInk directly. No substitution of another cube. Remaining routes dailyScramble, dailySolve, learn, faces, mosaic, saved, records send destination only. Resume context allowlisted and never launches itself.

Serve index.html over HTTP; ?return=1 simulates returning state. Demo routes show payload only. node home-dynamic/test.mjs /path/to/exact-4318458/two/model.mjs (optional comparator). Independent 3×3 CubeCheck replay, 2×2 comparison, slice identities and state/route tests. Browser/touch/narrow/landscape/physical phone, translations and app navigation remain outstanding. Claude owns quest.js; no production wiring or release.