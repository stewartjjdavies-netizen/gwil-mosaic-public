# Home comparison — independent design trial (#40, #38, #41)

Open index.html directly in a mobile browser. This is self-contained, offline HTML; it does not change the live app, launch actual cameras/solves, or save personal data. All destination dialogs are navigation previews. The "Current" tab is an approximation of v79, not a pixel-accurate live capture.

Compare the four layouts with the tabs at the bottom; use New player/Returning player and the language switch to test the same journey. The brand screen compares the existing artwork and two original cube icon directions, including small sizes. Name selection changes only the local preview.

- Current: familiar two-sided entry, retained as reference.
- A: least disruption, explicit Solve my cube above Scramble/Solve split.
- B (recommended for the next user test): a prominent Solve my cube entry, with both daily challenges, One Face, Learn/Rate me, Mosaic, saved scrambles, records and Race directly visible. Keep the distinction between free solves and competitive challenges.
- C: a larger, tappable 3D cube adds interaction, but uses more vertical space before the actual activities. Avoid making a moving decoration a gate.
- I: name/icon comparisons, not a decision to rename.

The puzzle selectors are scoped to the activity, not a global shared state: 3×3, 2×2 and Pyraminx in Solve/My scrambles/Race; 4×4 is shown only in Learn as parity practice. Only the 3×3 has a scanner route. Daily and Mosaic are still 3×3. These routes show future intent, not promises that an engine, camera or lesson is shipping.

## Evidence and checks

Run from repository root with Playwright installed and CHROMIUM pointing to an installed Chromium executable:

    CHROMIUM=/path/to/chromium node tests/home-study.cjs
    CHROMIUM=/path/to/chromium node tests/home-study-layout.cjs

250 mobile screen/language/new-or-returning combinations and destination checks; 1,650 layout/selector render checks across five viewport sizes and simulated 100%, 130%, 200% text scaling. No horizontal clipping, page errors or external requests in the navigation suite; touch flow and local brand switch passed. Text scaling is a browser approximation, not a device accessibility certification. The five languages are provisional translations, not native-speaker approval.

At 320×568 in every language, both A and B fit Solve, both daily entries, Learn and Mosaic fully on the first screen for new users. For returning users the continue-picture row pushes Mosaic below the fold; C puts Mosaic below the fold even for new users, and both Learn and Mosaic below for returning users. Current also fits those entries; its Solve entry and other destinations are less explicit. This is layout evidence only, not evidence of actual conversion or preference.

## Store discovery (30 December 2026)

Existing competitors include [Cube Solver](https://play.google.com/store/apps/details?id=com.jeffprod.cubesolver), which already covers more puzzle types, and [3D Cube Solver: Cube Quest](https://play.google.com/store/apps/details?id=com.cubequest.cubesolver). Both weaken the distinctiveness of a purely generic solver name or Cube Quest. Apple's listings include [Cube Solver 3D](https://apps.apple.com/gb/app/cube-solver-3d/id1673039373) and [Cube Solver - Scan & Solve](https://apps.apple.com/gb/app/cube-solver-scan-solve/id6446096806). This is not an estimate of download uplift.

Both [Google Play's metadata policy](https://support.google.com/googleplay/android-developer/answer/9898842) and [Apple's app information guidance](https://developer.apple.com/help/app-store-connect/reference/app-information/app-information/) specify a 30-character app-name limit. The current name is 17 characters, Gwil’s Cube Solver is 18, Gwil’s Cube: Solve & Learn is 26. A descriptive cube-solver name makes the category explicit while retaining Gwil's identity; use descriptive store text for other features. Indexed exact-name searches are not trademark clearance; the [UKIPO search](https://www.gov.uk/search-for-trademark) still needs a direct check and other markets may require checks. No claim of availability or ranking improvement.

Suggested phone comparison: from a cold opening, try (1) scan a physical 3×3, (2) learn a 2×2, (3) locate a saved Pyraminx, (4) find the Daily Five, (5) return to a mosaic. Then compare the icons at small size. Ask Stewart which layout and name he prefers before changing production. Keep Gwil's portrait in the app and credits.
