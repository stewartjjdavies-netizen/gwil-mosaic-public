# Standalone Pyraminx trial (#41)

Not connected to v79, no camera, no competition scramble generator, no release or production integration. English interaction trial. Open index.html from a local HTTP server or build an offline file:

    node tests/pyraminx-standalone.mjs > pyraminx-trial.html

Run the tests from the repository root. The last two require Playwright and Chromium (set CHROMIUM to an installed browser executable if needed).

    node tests/pyraminx-model.mjs
    node tests/pyraminx-geometry.mjs
    node tests/pyraminx-solver.mjs
    node tests/pyraminx-proof.mjs
    node tests/pyraminx-screen.mjs
    node tests/pyraminx-entry-solve.mjs

## Geometry and notation

Four tetrahedron vertices: U top, L/R front base corners, B rear base corner. Each face is indexed by the opposite vertex, in U L R B order, with nine stickers in the order produced by model.mjs. Each triangle has integer barycentric vertices summing to three. Uppercase turns move a main layer including its tip; lowercase moves only the tip. A prime reverses the clockwise direction viewed straight down the named corner. A view rotation does not mutate stickers or notation.

Default trial colours by opposite vertex: Y B R G. Manual input infers the actual four face colours from the axial pieces, checks counts, tip/centre handedness, all six edges, even edge permutation and even edge flip parity. The physical orientation, face entry labels and colour convention still need checks with a real puzzle. Gesture direction is deliberately rejected if it is ambiguous. All 16 turns have explicit accessible buttons.

## Exact solver

The core factors into 360 even edge permutations, 32 edge orientations and 81 axial twists. A worker explores every core position with eight 120° directions. The independent sticker-string BFS checks all 933,120 distances, maximum 11. The tip residual is independent of the chosen core solution because each main move advances its axial centre and tip by the same twist. Thus solving the shortest core, followed by each required tip correction, minimizes the combined count under this metric. We display the two counts separately and replay on all 36 original stickers before showing the result.

The tests do not yet establish latency, battery, visual orientation or interaction quality on a physical phone.


## Final 31 December branding preview

This is a standalone, English-only Pyraminx trial, not shared-game integration. It opens on the playable board as before; Back shows the tinted start page with a white panel, Continue restores the exact puzzle, and Back during replay exits to the original puzzle. Settings offers Reset view and respects device motion settings. The proposed activity tint is pale lilac (`#f3edff` page throughout), pending Stewart's approval. It is deliberately distinct from My Scrambles' tentative yellow and Chameleon's green. An alternative pale rose (`#fcecf5`) is a design option only, not a second installed theme. Every panel including the start card and play arena is white. Both art and physical sticker triangles use a 0.903 inset and 14% rounded corners; entry hit regions remain unchanged. The flat entry body is a dark triangle rather than a square; all playable colours are flat and unshaded. Landscape and replay reserve the same vertex-label margin. The physical play/entry colours remain as before, with dark body `#191b20`. The static start illustration uses only brand colours and white seams. The wordmark and embedded Poppins fonts are copied from the approved Home source; see fonts-OFL.txt. No teaching engine, solver, save format, shared routes or release changes. Trial and layout remain subject to phone testing and 11 January decision.
