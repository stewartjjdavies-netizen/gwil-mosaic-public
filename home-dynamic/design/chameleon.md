# Chameleon and Colour Shift — separate game briefs

**Stewart's decision, 31 December 2026:** keep the two games separate. Chameleon changes the actual legal cube position; Colour Shift only changes the displayed colours. This decision supersedes the earlier use of Chameleon for display-only swaps. No game code, live catalogue changes or release authorised.

Both games follow the [final shared design guide](README.md) and use 3×3 practice first, subject to approval. Start a few turns from solved; full scrambles are an optional harder challenge. Preserve existing games, saved cubes, daily results and streaks.

## Chameleon — the actual puzzle changes

- After a scheduled event, alter the legal underlying position, not simply the colour map. A single unlike-colour sticker swap is never legal on a standard 3×3. A single pair of whole edges or corners cannot be transposed alone either.
- The smallest tested opposite-colour change exchanges **two stickers of one colour with two of its opposite** (four positions). Exactly six of the 784 distinct candidate four-sticker changes are legal for each opposite pair: choose two of the four matched opposite-colour edges and exchange each matching pair. This makes two whole-edge transpositions. Use the validator on all 54 stickers, not trial-and-error or arbitrary sticker swaps. Legal turns and future legal piece-cycle variants are possible later.
- Exhaustive HTM distance checks: a solved cube becomes exactly six moves away for all six changes; from one move away it becomes 5–7 away; from two moves away it becomes 4–8 away. About 62% of the two-away cases become seven or eight away. See the research on #54. Half turns count as one. These are optimal distances, not a player's actual time.
- Stewart's current concept is a visible countdown to a change, perhaps 20 or 30 seconds. Trial a practice version with one disruption and then time to solve; repeated timed challenges can be harder modes. Claude recommends retaining a move-based beginner option to ensure a change and avoid penalising thinking; cadence and timing are not agreed. Possible variant: briefly highlight affected stickers after the change. Do not imply two individual stickers can legally swap.
- Check completion before applying the next event. Pause/hidden/background time must not silently alter the puzzle. Defer due events during a turn animation until the turn has committed; avoid generating changes on rejected turns. Deterministic event selection and undo/reset/replay behaviour need agreement. Keep mutations in isolated Chameleon state, never apply them to the original saved cube.

## Colour Shift — the colours change, not the puzzle

- A global colour mapping changes all occurrences of selected colours, including centres and hidden stickers. The actual piece positions, centre identities, solver symbols and distance from solved do not change.
- Possible introductory level: white ↔ yellow only. Harder levels can cycle the other opposite pairs or change more colours. Timer or move cadence, difficulty, and whether to offer both are pending Stewart's decision.
- Preserve deterministic mapping during regrips and cancelled gestures. Undo/reset/replay restore the correct position and mapping; check completion against the original, unchanged puzzle. Use neutral text naming the last pair, e.g. Yellow ↔ White; optional symbols/patterns and reduced motion.
- The [existing three-screen mock-up](chameleon-preview.html) demonstrates this game's original display-swap mechanism. Its shared header, white panels and rounded artwork are a layout reference for both games; it is not a mock-up of a physical Chameleon mutation. The preview filename remains for stable links.

## Visual design and open decisions

- Chameleon retains its proposed green Home tile #BAF1BD and pale green page #EFFBEF; Colour Shift's own icon, tile and page tint are not chosen. Do not assign the same palette to both without Stewart's decision. The existing mock-up green is a temporary layout reference only. Green is not a correctness cue.
- White start/play/pause/results panels, black primary pill, centred wordmark with game name, physical colours and dark seams in the play area; brand colours and white seams in illustrations, with 0.903 inset and 14% rounded corners throughout.
- Decide cadence, timing, disruption cap, first-change experience, Undo and difficulty independently for each game. No official daily, new streak, crown, ranking or scoring until separate approval. No game code until the closed test opens and Stewart explicitly agrees.

## Acceptance (when implementation is authorised)

Colour Shift: prove the mapping is a bijection, underlying state unchanged by a mapping event, all hidden faces correct, deterministic undo/replay. Chameleon: verify legal whole-cube position after every mutation; verify exact target state, deterministic events, solved check before event and no mutation to shared records. Both: local isolated progress, full-face validation, pause/reset/return flow, accessible labels, reduced motion, phone and offline checks. Never pass a changed display palette to recognition or solver algorithms.
