# Blind Spot

Stewart's rule: if every visible sticker matches its centre, the player has solved the cube. No invisible mistakes.

The exact completion counter considers every cubie identity and cyclic orientation, enforcing unique inventory, edge flip sum, corner twist sum and matching permutation parity. All 150 masks have exactly one legal completion. A legal turn is an invertible permutation of both the real cube and its physical sticker mask, so that count never changes; the fully solved cube would complete any visible-solved arrangement, hence uniqueness forces the real cube to be solved. A fully masked cubie is therefore allowed only when certified. Centres always remain visible.

Level 1–5: exact 2/3/4/5/6 HTM respectively; masks 2–4/6–8/10–12/15/16–20 (actual bank expert 18–20). Levels 4 and 5 require parity to eliminate at least one alternative after inventory and orientation constraints. 30 unique positions per level. No timer limit, reveal tokens, or penalties other than counting Undo as moves; all colours are shown on successful completion. One saved unfinished game, switching levels replaces it. The score is moves taken and elapsed active time.

Tests: `node tests/blind-spot.mjs`, `node home-dynamic/mount.test.mjs`, `node tests/blind-spot-browser.mjs`. First two independent of a browser; browser test needs Chromium. Bank regeneration: `node tests/blind-spot-generate.mjs`.

## Shared stage integration

The own-branch small quest.js changes add optional `mask(canonicalCube)` and `blankLabel` on stage.board, a `masking:true` capability, and initial locked state. Actual cube and undo state stay untouched. Both canvas and rear use the same mask, including during animated and physical slice turns; a failed mask blanks all non-centres rather than leaking colours. The mask follows the cubie's immutable colour set and the individual sticker colour. Keep Claude's colourMap additions when integrating; this patch is only for the display path. No existing data keys or records change.

index.html and offline_release.py register the files in order. The generated v84 service-worker hash table is intentionally unchanged: this is an unreleased branch, **not suitable to publish or serve as an offline release** until Claude combines the approved changes, chooses the next version and runs the normal offline preparation. Browser test blocks service workers. Do not publish from this branch.
