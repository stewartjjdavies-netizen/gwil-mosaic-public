# Camera trial for issue 18

Serve the repository root on HTTPS or localhost. Open camera-trial.html for the independent scanner. It needs scan-core.js, cube-check.js and scan.js beside it. Include the new helper when updating the test APK. No frame is uploaded or saved. Facelet strings and timings remain in the tab until closed.

Use a standard cube with red in front, white on top and blue on the right. Capture front, right, back, left, top and bottom. Review all faces, especially dashed stickers, before confirming. Face letters refer to the starting hold. Corrections are labelled by face and sticker number, 1–9 in reading order. A suggested rotation is a clockwise correction to the photo. Only a unique legal result is applied. Legality does not establish a match with the real cube.

Compare the same scramble in daylight, warm light and shadow against hand entry. Include logos, partial glare, an intentional duplicate, a rotated photo and an interrupted rescan. Record wrong but legal readings as mismatches. Compare total time including corrections, not capture time alone.

## Connecting the worker

- Set window.onFaces = (facelets, revision) => ... before capture. The same data arrives via cube-partial and cube-preview CustomEvents on window with detail {facelets, revision, kind}. Choose one subscription path. Each update replaces all previous observations. The format is 54 URFDLB stickers with ? for unknowns. All ? means invalidate. Reset, rescan, pause and mismatch retract work.
- The optional preview uses four U edges after two stable samples, while the player lines up photo five. All six photos remain required. Earlier classifications can change when centres become available. Manual colour changes also emit revisions.
- Listen separately for cube-confirmed on window. Only the player's explicit match after validation emits it. Never use a speculative answer without confirming the identical full state, depth, strategy and a successful replay. Ignore stale request IDs.
- For integration only, place the solver directory from claude-solver (tested at 25932ba) including its locally generated table.bin alongside the page, then open camera-trial.html?early=1. This opts into tests/head-start.js, a disposable test adapter that asks for depth 15 when one completion remains. It logs the verified route in the entered orientation after confirmation. Do not load this adapter alongside the production scheduler. The solver and data are intentionally not duplicated on this branch.

## Reproduce

Run node tests/scan-core.mjs and node tests/cube-check.mjs --ten. For Python Playwright run python -m http.server 8732 --bind 127.0.0.1 and, in another terminal, python tests/camera-trial.py. Set CHROMIUM to a local executable if necessary. With the solver assets above, set EARLY=1 to include worker checks. Synthetic video cannot establish real camera accuracy or Android performance.

## Two live corner views

Include corner.js and solver/complete.js (identical to Claude's 7ea5033) in the APK as well. Select Live scan and place the cube on the table. Look down at the white top with red on the left and blue on the right. Align the three meeting edges to the yellow Y. The camera closes after six steady samples. The coloured diagram replaces the frame. Tap a wrong sticker to change it, then confirm. When the prompt changes, rotate the whole cube halfway around the vertical axis, keeping white up. No shutter button or saved photo is needed. On view two the dots show the expected top colours, rotated by 180 degrees. Mismatches show the original expected colour inside a ring. The second view is accepted only when the rotated top agrees, the colours are sufficiently clear and at least one legal completion exists. The camera stops before the bottom check.

The guide is fixed. Stability and sampled colour checks are not automatic outline detection. If the perspective differs, tap Adjust by hand to freeze a frame and drag the seven dots. If multiple completions remain, answer the marked bottom stickers with red along the top edge of the yellow face. Check all faces before accepting. An incorrect but legal reading is possible. Compare against six-view and manual modes. Run tests/corner.py on the same server for synthetic video checks.

After each stable view the camera stops and only a projected colour diagram remains. Tap a non-centre square, then a colour to correct it. The second guide overlays the first top in reversed order. If the two disagree, confirmation stays disabled until corrected or rescanned.

When a sticker is unclear for several samples, a ring marks it. The arrow suggests moving the phone slightly towards the affected face, then lining up the Y again. This is a suggestion based on face position. It cannot locate a light source. The top white centre supplies limited colour correction. If doubt persists for four seconds and the view is steady, the diagram requires a tap and colour choice for each question mark. Confirmation also requires agreement on top and a possible cube after view two.

The synthetic checks include red/orange ambiguity on all three faces, a steady ambiguous reading, a warm cast, a small offset, tilt, a dimmer side and interruption. Try on physical cubes with shiny stickers and white-centre logos before relying on these thresholds. New translations await review.

The three live outlines show the required centres. A green tick means that centre currently matches. An unmatched outline pulses unless reduced motion is enabled. On the second view eight small dots plus the hollow white centre represent the first top after the half turn. These guides are drawn only on the display canvas. They cannot alter the sampled pixels. The progress bar requires all three centres and steady readings. A tick alone does not confirm the other stickers.
