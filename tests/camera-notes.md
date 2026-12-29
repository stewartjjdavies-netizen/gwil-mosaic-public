# Camera trial for issue 18

For the current scanner, see [Two live corner views](#two-live-corner-views). The six-face trial and early worker experiment below are separate paths.

## Six-face trial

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

### My Cube integration (v45, #18)

Load classic scripts `cube-check.js`, `solver/complete.js`, `tracker.js` and `corner.js` in that order. Use an empty, visible container. The embedded scanner owns its own controls and styles. The game supplies navigation, permission handling for the Android wrapper and offline assets. Leave the trial page, scan.js and scan-core.js out of this flow.

```js
const scanner = CubeScan.mount(element, {
  language: 'en', // en, cy, zh-Hans, ja or es
  onConfirm(facelets) { /* 54 URFDLB characters after explicit base confirmation */ },
  onCancel() { /* return to My Cube */ }
})
// When navigating away from the host
scanner.close()
```

Close is silent and safe to repeat. Mounting again on the same host closes its previous scanner. The scanner releases the camera even if permission arrives after closing. There are no partial or preview events to solve from. Leave diagnostics off in the game. Only the standalone trial or an explicit diagnostics:true mount should offer trace export.

- Choosing the displayed colour on a ring is deliberate confirmation. Protect it like an edit, allow undo, and invalidate the previous fit.
- Even a single legal repair can be wrong. Return to the populated, ringed view to verify a proposed change before accepting the base. If recovery has no specific suspect, prioritise colours overrepresented on corners or edges separately.
- The base shortlist assumes other observations are right. Other colours opens the editable base draft when this assumption fails. Keep multiple edits together and the animated final confirmation.

Run `node tests/corner-mount.mjs` with Playwright, optionally setting CHROMIUM and GAME_ROOT to the browser and v74 game checkout. It exercises cancellation, delayed permission, remounting, all five languages and the B6 and D2 review cases. Keep the separate camera rendering tests below.

### Earlier handover

Trial v44 on chatgpt-dev, implementation c07a136, regression test 0d03a6a. This numbering belongs to the camera trial only. Keep the following behaviour when bringing it into My Cube. Review changes against the current game branch and retain its later lessons, solver, translations and offline release preparation.

### What the player sees and why

1. Use camera-trial.html as the wiring reference. Include solver/complete.js and tracker.js before corner.js. Keep the standard centre convention. Show the three coloured centres on the setup cube and wait for a tap. White is above, red on the left, blue on the right. A plain contrasting surface and even light help. A bright sheet, glare and coloured clutter can confuse edge readings.
2. The inverted Y is a guide. Track the cube and sample in face coordinates. Keep the per-face counts and small grids. Pause voting when tracking is lost. Do not erase good readings on a dropout or retain a stale outline indefinitely. Strong repeat observations must be able to displace an early wrong vote. Keep torch by request across camera reopens when supported. Log the actual setting. The light can also cause glare.
3. Review just the two coloured sides after scan one. The shallow top is deliberately muted. A good side scan should not wait for the whole top. Keep its readings for the next view. Allow multiple corrections and undo before confirmation.
4. Stop for the second setup diagram and tap. Turn the whole cube halfway around with white still up, orange left and green right. Do not turn a layer. Reuse the top in reverse order. Run the legal-cube check during scan two with up to six additional unseen stickers beyond the eight hidden base stickers. Review all three faces on the second tilted cube.
5. If a visible square still needs checking, reopen the appropriate populated review. Front/red and right/blue belong to view 1. Top/white, back/orange and left/green belong to view 2. Keep the corrected colours, ring the suspects together, and let the player switch views or edit several stickers before recalculating. Confirming a recheck also confirms unchanged ringed colours. Switching views saves explicit choices only. Never lock a blank. Do not bring back the grey one-square rescan page or make a full rescan compulsory. The centre-only setup diagrams, optional retakes and hand alignment still have a purpose.
6. Prefer the colours that differ among legal candidates. Filter them against draft edits. When there is no useful mathematical split, a likely pair or the camera votes can shorten the list. These are suggestions. Keep Other colours available so a mistaken assumption never traps the player. Unrestricted manual editing may need all six.
7. Preserve the animated underside check, with side colours for orientation. Yellow faces the player with red along the top edge. A base question can distinguish remaining candidates. Let the player change multiple base squares before checking again. Even a unique legal reconstruction can differ from the physical cube. Only explicit base confirmation of a unique result may emit cube-confirmed. Never start a final solve from a partial reading.

### Why the inference safeguard matters

Two reliable centres in the prescribed orientation can identify the third on either scan. This does not verify the geometry or colour of its neighbours. A dim orange centre had previously held one scan for 39.4 seconds. Inference reduced that replay to 3.1 seconds but two other second views advanced with seven and five unmarked errors. Removing inference reproduced the long wait. Keep inference separate from the evidence used to colour stickers.

The v43 guard gives an inferred second view with no usable fit up to three additional seconds beyond the 1.5 second near-completion deadline. A fit or a unique single repair can end that wait early. This is not a total scan timeout. Keep the bounded search, colour counts, piece constraints, repeated top check and protections for user edits. In the two failing replays, second views took 6.0 and 6.4 seconds with no missed errors after the change. The fast example stayed at 3.1 seconds.

V44 replaced the one-square recovery route after a real run with 11 possible repairs. Reopening the populated grids allowed the player to compare adjacent squares, confirm several at once and choose between two colours. A later low-light run without torch matched a previously confirmed state with no retries. Three uncertainties were highlighted but two orange squares on the blue-centred face were shown as red without rings. Keep all visible non-centres editable. Always allow the player to inspect the whole review.

### Regression checks and limits

Run node tests/corner-3d.mjs with Playwright and CHROMIUM set if needed. The v44 run passed 16 simulated views plus the grouped recovery check. In particular, three erroneous green stickers must reopen the coloured first review, allow three edits and require an explicit base confirmation. Test both views, flipped top indexing, undo, Other colours, retaining corrections on switching views, reduced motion, supported and unsupported torch, and saved progress in the game separately. Earlier Python scripts may expect superseded screens. Do not restore old UI to satisfy stale selectors.

Of the initial 16 saved traces, eight had complete replayable pixel evidence and a confirmed reference. All eight reached their saved state with highlighted corrections and base answers in the v43 check. This measures assisted recovery. Replaying sampled colours cannot measure live tracking accuracy. Unfinished logs and runs missing samples are diagnostic only. Do not upload personal traces or photos to this repository.

### Trial diagnostics

Keep copy/save available mid-scan, after giving up and on completion. Trace data includes per-sticker sample times, RGB summaries, votes, retained values, confidence, light changes, screen events, review changes and elapsed choice times. No full video frames are required. The trial stores a local session log. Do not silently send diagnostics to a server. Review any production logging separately.

phaseSeconds separates ready, scan1, review1, turn, scan2, review2 and check. Camera opening and pauses count towards the scan. Rechecks accumulate against their review phase. Do not treat time checking the base as camera latency.

The local faceTiming array contains one entry per camera attempt. firstCentreMs is elapsed time from opening the scan to its first retained centre. Each top, left and right record uses the same start for centreMs and finishMs (first 9/9). fromFirstMs is the interval from the first centre on any face to this face reaching 9/9. known is the final non-disputed count. A null finish means the face never reached nine before reconstruction. endMs includes settling time. Retakes have separate entries. Resuming after a pause keeps the same clock and sets resumed. Hand alignment sets manual.

guideY is the initial guide. firstY and finishY are the fitted Y angles at the corresponding milestones, or null without a fit. The three signed angles in degrees are the left and right arms above horizontal and the stem right of vertical. These are projections on the image, not physical phone pitch. Compare multiple attempts before changing the guide. No camera frames are logged.
