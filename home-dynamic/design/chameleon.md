# Chameleon — proposed first-game rules and visual trial

Design only. No game implementation. See [three static mock-ups](chameleon-preview.html). The new branding rules from [#43](https://github.com/stewartjjdavies-netizen/gwil-mosaic-public/pull/43#issuecomment-8256850462) govern this page.

## Suggested first version

- 3×3 practice first; keep 2×2 and Pyraminx hidden until a specific implementation is ready. Start from a generated legal scramble; recommend short levels a few turns from solved (as in Par Five), with a full scramble as an optional harder challenge if Stewart agrees. Keep the original hold and puzzle identity fixed. The objective is a fully solved underlying cube, not one face or matching fixed screen colours.
- After each committed face move, swap two distinct display colours globally, including all hidden stickers and centres. Half turn counts once. Keep the underlying piece positions, centre identity and solver symbols untouched. Choose a reproducible sequence from a game seed (not a fresh random swap when redrawing); avoid immediate reversal of the previous swap if feasible. Do not change the mapping on regrip, scroll, cancelled gestures, repeated renders, help or solver work.
- Undo restores both puzzle and mapping and move count; reset restores the original scramble, sequence and count. If returning to a paused game is supported, persist only isolated versioned Chameleon state, never change saved cubes or existing Daily Five keys. Replays must reproduce swaps, and completion must inspect all faces regardless of display mapping.
- Fixed camera-relative move notation and hidden faces keep the game playable; neutral text names the last swapped pair, e.g. Yellow ↔ White, outside the cube arena. No flashing. Optional symbols/patterns and a slower swap cadence are proposed accessibility modes; distinguish modes if later scoring is approved.
- Practice first; no official daily, streak, crown, ranking or timed competition until the move metric and difficulty have been agreed. Track count only in trial results. Keep the same input methods and undo behaviour as shared Solve wherever practical, without changing the shared implementation until approved.

## Visual proposal

Home tile remains #BAF1BD; proposed page tint #EFFBEF across start, playing, pause and results. Every panel including the start card and arena is white, with a black primary pill. The wordmark is centred between Back/settings, small title underneath. Standard real-puzzle colours with dark seams for play; branded white-seam art for start/results, white sticker #D0D7DF. Use the shared 0.903 sticker inset and 14% rounded corners in both palettes. Mockups are static with an illustrative three-turn short level (two turns completed in the playing panel), not claimed game functionality. Green is a page tint only, never a correctness indicator.

## Decisions for Stewart

1. Every turn swaps a pair, or start slower (every 3–5 moves)? Recommend every turn as the defining challenge, with slower practice as a future option.
2. Start 3×3 only, or also a simpler 2×2 introduction? Recommend 3×3 first with a short practice scramble, then add 2×2 if the game proves worthwhile.
3. **How mixed up should the starting cube be?** A full legal scramble is the harder option, best for players who can already solve a 3×3. Short levels a few turns from solved are Claude's recommendation and mine: they demonstrate the colour swaps quickly, and the full scramble can remain an optional expert challenge. Stewart decides whether both should be offered.
4. Does Chameleon need a timer or scored levels? Recommend practice with moves only first; no new shared streak system.
5. Approve or change pale green palette and screen arrangement before implementation.

## Acceptance when implementation is authorised

Compare the underlying generated state after every move against unmodified cube geometry, verify global mapping bijection and deterministic undo/reset/replay through hidden stickers, verify solved check across all orientations, no swap on rejected/cancelled input, no modification to scanner/solver/personal saves, phone narrow/landscape, reduced motion, accessible colour names and symbols, and offline behaviour. No new game code before agreement and after closed test opens.
