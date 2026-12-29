# Race trial

Open race-trial.html with cube-check.js, race-fixtures.js and race.js. The trial cycles eight predetermined scrambles. The routes were calculated separately with Claude's worker at 7ea5033 and checked using the independent sticker model. No extra solver download is needed. These fixtures belong only to the trial.

For integration call CubeRace.mount(element, {solve, language, depth:15}). Without fixtures it generates a new scramble and passes only the state to solve(cube, {depth}). Return the entered tokens in the starting orientation, early and ms. Pass the game language code (en, cy, zh-Hans, ja or es). The trial's zh alias still works. Load CubeCheck and race.js once and use an empty container. Call the returned close() on navigation. It is safe to repeat. The older destroy() name remains an alias. Mounting again on the same container closes the old race, removes its private shadow tree, stops its clock and releases its input handlers and screen wake lock. A late solver reply is ignored. The game owns the shared worker and its lifetime.

Run node tests/race-mount.mjs with Playwright for game integration. GAME_ROOT can point to the current game checkout and CHROMIUM to a browser executable. Use tests/race.py for the trial and timer checks. No saved progress is modified.

The computer solves its own cube on screen, starting from the player's scramble. After GO it takes 15% of the target, at most three seconds, to pick the cube up and look round it. Its turns are then evenly spaced and the last one ends on the target time. With seconds per turn, that pause is added on top. The host can pass paint(canvas, cube, move, progress, view) and click() so Race uses the game's moving cube and sound. Without paint, as on the trial page, the picture changes once per turn. With reduced motion the cube still changes turn by turn, without the look round or the moving layers.

Use a solved cube with red front and white up. Follow the full list or step through using the arrows. The ready button is the player's assertion that they have matched the scramble. The countdown starts both competitors together. The finish is self-reported. Setup includes overlapping solver work, so do not add setup and solver wait together. Leaving the page during a race abandons the attempt.

Run tests/race.py using the camera trial server. EARLY=1 also checks the real worker with a fresh scramble when the solver directory and table are present.

A late first frame after countdown starts both timers at zero. Subsequent frames follow elapsed time. Results compare the displayed hundredths. The browser tests also delay that first frame, check both sides of a draw, abandon a countdown, hide a running race and reject an obsolete solver request.

During timing, a primary-button pointer press anywhere in the page finishes the race at the event timestamp. The New race control returns on the result screen. A press begun during countdown does not finish on release. The Solved button still supports keyboard activation. The Chromium test sends touch input over the header, checks the result while still pressed and simulates an event delivered after the computer finishes. Physical phone testing and translation review remain outstanding.

Race asks for a screen wake lock during countdown and releases it on result, cancellation, interruption or teardown. A visibility return retries a lost lock only while the race is active. Hiding the page still abandons the attempt. Unsupported or denied requests allow the race to continue. Tests simulate the wake lock API and require real-device follow-up.

The timer starts from zero as before. To prevent false finishes, the finish button and touch input arm after one second, capped at half the target for very short paced races. The guard uses the original event timestamp even if the event arrives late. Mosaic timers are unchanged.
