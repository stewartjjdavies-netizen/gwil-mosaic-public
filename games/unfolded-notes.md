# Unfolded — Stewart's approved control concept

Both 2×2 and 3×3 use a fixed flat net of six real cube faces. The player swipes a sticker to turn the touched layer; tap a face to select a clockwise/anticlockwise turn, with explicit move buttons as a fallback. 3×3 includes middle layers. This is a new, separate game; One Face stays as it is.

## Rules
- Start at three legal scramble turns (2×2) or four (3×3); after unaided full solves, increase by one up to seven/nine respectively. This is scramble length, not a claim about minimum distance.
- All six uniform faces count, in any legal global orientation; no timer, score, move cap or loss state.
- Undo or start again. New cube keeps the current challenge depth. A guided solution does not advance the difficulty; resetting one that was shown keeps it assisted.
- Show solve reverses the current legal move path including player turns, compacting consecutive equal-face turns. This is deliberately not a shortest-solution search. The player can stop the animation; the original playable board then returns. Leaving mid-animation persists the pre-demonstration state and the assisted flag.
- Opens on the size supplied by stage.puzzle (falls back to the saved tab); each size keeps its own attempt using the stage's game-specific storage. No shared streak, library, progress or saved-cube writes.
- Preserve the prototype's 230ms travelling sticker animation and the Home's yellow-top/green-front brand colour orientation. Page tint #eaf7ff; full-width net wrapper and host-specific #solo button styles; white panels, 12% sticker corner radii, black primary pill.
- Localised in five app languages (Welsh title Dadblygu per Claude; native-speaker review still recommended).

## Host integration for Claude
The game registers `CubeGames.add({id:'unfolded', tint, open})`. It uses `stage.page` and its own flat board, never the 3D renderer. Add `./games/unfolded.js` after the host initialises CubeGames in index.html; register the Home action on both 2x2 and 3x3 (or the 'any' property with catalogue filtering), routing to openGame('unfolded'). The supplied catalogue and translations/icon are fail-closed until host capability says true. Add the file to offline_release.py FILES and regenerate the changed offline hashes/version as part of the next approved release. No main/Claude branch or release change in this PR.

The standalone preview uses the same game module and CSS with a separate local storage key. Please browser-test touch, slow/normal and reduced motion, back during animation, mobile width and the five languages before release.
