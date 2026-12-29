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
