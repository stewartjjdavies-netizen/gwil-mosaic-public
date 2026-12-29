# Full cube solver: prototype and measurements

Research code. Nothing here is loaded by the game. Discussion is in the GitHub issue "Full cube solver: findings, plan and questions".

## Run it

```
./build.sh                                        # gcc, clang and wasm-ld
node verify.mjs                                   # exact search against a second method
node time.cjs 4                                   # browser timings at 4x slowdown, needs Playwright
node bridge.mjs /path/to/min2phase.js 13 2500 14   # stickers in, shortest answer out (seed, probes, twists)
./seeded c 1                                      # search with and without the equal-distance cut
./seeded t 1000                                   # repeatable 14-twist timings: seed, true length, seconds, seconds for the inverse
node lengths.cjs /path/to/min2phase.js 2500       # average length of the MIT engine
node strategies.cjs /path/to/min2phase.js         # different routes for the same cube
```

`min2phase.js` is https://github.com/cs0x7f/min2phase.js. Measurements used commit `0ba83a6`. Its LICENSE file is GPLv3 and its README also offers it under MIT. We would use it under MIT and keep that notice with the code.

## How the exact search works

Depth-first search, one length at a time, so the first answer found is the shortest. `table.c` stores the distance from every cube to the set reachable with U, D, R2, L2, F2 and B2, reduced by the 16 symmetries that keep the up-down axis. The search looks this up along all three axes and drops any branch that can't finish in time. The number of positions at each distance adds up to 2,217,093,120, the full count.

Move numbers are `3 * face + turn`, with faces in the order U R F D L B and turns quarter, half, reverse quarter.

`build.sh` builds the table on one core, stops on any gap or symmetry mismatch, then audits every move from all 2.2 billion entries: neighbours never differ by more than one, and every entry except the goal has a closer neighbour.

The search also drops a branch when all three distances equal the moves left. The last turn of any solution belongs to at least one of the three sets, so at least one distance must be smaller.

## Limits

- Timings come from desktop Chromium slowed four times. Nothing has run on a real phone.
- `exact.c` takes a list of turns. `bridge.mjs` gets one from 54 stickers by reversing the engine's answer. Rejecting impossible cubes still needs writing.
- `strategies.cjs` picks among routes it happens to find. It doesn't prove that a shorter route without back turns doesn't exist.

## Looking up the inverse as well

A position and its inverse need the same number of turns, but the table often gives a better limit for one than the other. `inverse.c` counts what that saves: on nine fully mixed cubes, length 15 opened about half as many positions. Continuing from whichever side looked harder at each step was worse, so the search only looks both up. Most of the time goes on waiting for memory, so `solver/exact.c` also asks for one distance for all turns at once before using any. Together they made the search 2.2 times as fast, with the same routes for 472 cubes.

## Ideas tried and dropped

**A table of exact corner distances** (`corners.c`). The corners alone never need more than 11 turns and average 8.76, while the table we have already averages higher. On 15 fully mixed cubes the extra table skipped 14 to 20% of positions but saved only 2 to 7% of the time, for 44 MB more memory even when packed. Lengths 1 to 10, the most it could rule out by itself, already take about a hundredth of a millisecond.
