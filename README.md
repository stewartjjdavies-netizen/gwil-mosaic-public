# Cube Solve Play

[Open Cube Solve Play](https://stewartjjdavies-netizen.github.io/gwil-mosaic-public/). On Home, choose 3×3, 2×2 or Pyraminx at the top, then tap **Cube**, **Solve** or **Play** to open it.

- **Solve** helps you solve a puzzle in your hands. Choose **Learn** to practise the steps yourself.
- **Full Solve** mixes up a 3×3, 2×2 or Pyraminx for you to solve on screen, or on a real one against the clock.
- **My Scrambles** holds saved 3×3s, 2×2s and Pyraminxes. **Move Master** looks for the fewest turns to solve a saved 3×3.
- **Par Five Scramble** starts with a solved cube and gives you a pattern to make. **Par Five Solve** starts with a mixed cube and asks you to solve it. Both are there for all three puzzles.
- **Mosaics** opens the picture collection. It’s there for all three puzzles. On the Pyraminx each triangle is one face, and a ring of taped card stands a real one point down, with that face on top. Choose **Draw** to start a picture or carry on with your drawing. **My Art** opens My Designs.

## One Face and Mosaics

One Face has 200 targets. Match the nine squares on one face. Align the centre with the target and turn the whole cube freely. Use the on-screen cube or report a physical match yourself. Run `python3 challenges.py` to replay the shipped solutions, check minimum moves and guard the saved challenge IDs.

Choose 1 cube, 9 cubes, 36 cubes or 100 cubes. The nine-cube gallery has 196 pictures across 15 categories and 25 separate mysteries, drawn for 9 × 9 stickers. The 36- and 100-cube galleries each have 445 pictures and 100 mysteries. Little rocket is available only at nine cubes, under Space & Science. Switching sizes loads the matching artwork where available and otherwise returns to the draft for that size.

Settings → Cube colours lets you change any of the six colours. Tap a slot, choose a preset or a custom shade and tap Apply. Choosing a shade already in use swaps the two slots. Reset colours followed by Apply restores the defaults. The last slot remains the background and eraser. Move counts and solutions depend on the original sticker positions. Use colours that match your own cube, including the relative positions of the centres.

The palette is a device preference. Designs, backups and sharing codes retain their six sticker IDs, so they use the palette of the device that opens them. PDFs and PNGs retain the colours visible at export.

The minimum below the mosaic assumes each cube starts solved. Positioning a whole cube costs nothing. Each 90° or 180° outer face turn counts once. Each cube can be built independently, so the sum of the minimum lengths is exact. The gallery uses an offline lookup, with the same local solver handling new faces. Mystery builds don’t show it until the picture is revealed.

Mosaic difficulty uses the minimum turns from solved for each face. The total contributes up to 70 points, the average for the hardest fifth of cubes (rounded up) contributes up to 20, and the number of distinct non-solid faces as a share of the board contributes up to 10. The first two measures use nine moves per cube as the maximum. Each size is ranked separately. Gallery levels start at approximately the 0th, 24.5th, 60th, 86th and 96th percentiles, keeping equal scores together. Mysteries use the same score with five equal groups per size so every level has a full rotation.

In Solve mode, tap a cube to play it. Plain faces tick immediately. Tap the time or move total to retry a cube. The app saves completed cube results locally for each picture and size.

You time your own physical mosaic builds. The app does not use the camera to check your finished picture.

For installation and offline play, open the public site or serve the project using HTTPS or localhost. Choose Settings → Install app where available. The downloaded HTML is a preview. QR codes and links open the design on the public site.

- In Draw, tap a colour and paint a square. The tool button opens the toolbox. Try Four ways, then tap a few squares. Tap Zoom to paint details, and Move to pan. Tap the selected colour again to scroll safely over the picture. Choose any colour to draw again.
- Choose Others and the yellow question mark for a Mystery build. The picture opens on the board as question marks, at the difficulty picked at the top. Solve any cube to uncover its piece. Guess from four names at any time. The score is the number of cubes solved plus 4 for each wrong guess. Going over the total reveals the picture with no score. A right guess that is then revealed, or a full build, unlocks the picture. Revealing it ends the mystery, and the picture stays on the board. Each grid size remembers one mystery. Each difficulty rotates through five pictures for 9 cubes or 20 for either larger size.
- Save with an empty name for automatic numbering. My Designs also holds favourites, recent pictures, mystery unlocks, completions, badges and draft recovery.
- Tap Language in Settings to cycle through English, Welsh, Spanish, Simplified Chinese and Japanese. Settings also offers Night mode, which makes the top of Home dark, colour symbols, simple controls, device speech, help and privacy information. Voices must be installed locally.
- A grown-up should set up sharing before giving the device to a child. It starts off. The first setup uses an arithmetic prompt and a new local PIN, not verified parental identity. Enabling sharing allows incoming as well as outgoing codes. Files and screenshots remain under device control.

## Backing up before changing devices

Open **••• (Settings) → Backup and restore → Back up all**. Keep the downloaded JSON file somewhere you can reach from the new device. Use **Restore** there and check your saved work before clearing the original browser.

The file includes saved designs, pictures used for timing, times, mosaic progress, One Face results, Par Five results, lesson progress and saved scrambles for all three puzzles. From v94 it also includes every game's progress, a Teach Me lesson on your own cube and what the coach has learnt. The daily results carry your streak history, and from v96 that includes Par Five on the 2×2 and Pyraminx.

Restoring adds to what's already on the device. It keeps the better results, and if you'd started the same game in both places, the one on the device you're holding stays. If it says there wasn't room, make some space and restore the same file again.

**Some things stay on this device.** The file leaves out settings, the sharing PIN, unsaved mosaic drafts, unfinished mysteries and the search Move Master is part-way through. The depths it has already ruled out travel with the saved cube. Save a drawing in My Designs before moving it.

## Timed builds

- Tap the stopwatch beside Zoom for the current picture. Start gives you a three-second countdown. The board stays read-only while you build. Use Pause at the top left for a break. Tap the red Stop button below the clock to finish. Repeat with the same picture and size to beat your own time.
- Mystery times from v69 and earlier are kept on the device and in backups, but no longer shown. A mystery left paused in those versions cannot be resumed.
- For timed pictures, Pause or hiding the app conceals the picture and stops the clock. Tap Continue to resume with personal-best eligibility. Closing a picture challenge with × and confirming ends the attempt.
- Go to My Designs → My Times. Choose a grid size and expand any row to see earlier attempts and improvements. The × next to an attempt lets you delete it after confirmation. Timing a custom picture saves a copy with its results. Delete all its attempts to remove that copy.

The privacy page is in privacy.html. See REVIEW.md for quality checks and outstanding real-device tests. This branch has not been submitted to Google Play.

## Par Five Scramble

The five targets change at local midnight. Play them in order with up to five minutes per level and ten minutes in total. Pauses and time between levels are excluded. Running out of time ends the official run. Each completed level must be solved on screen, unaided and in the minimum moves to earn a crown. All five earn gold. Physical solves count for time and streaks. If you mistakenly confirm a physical solve, choose Go back before pressing another button. The elapsed time still counts. After the official run you can practise all five. The game keeps up to 366 days of results locally.

| Daily level | Minimum outer turns | Stored routes |
| --- | ---: | ---: |
| Easy | 1 | 20 |
| Medium | 2 | 266 |
| Hard | 3–5 | 1,095 |
| Expert | 6–7 | 1,100 |
| Supreme | 8–9 | 381 |

## Par Five Solve

Five mixed-up cubes a day, exactly one to five outer turns from solved. `daySolves(day)` makes them from the local date, so every device gets the same five offline. Changing it would change past days, and `tests/home.mjs` checks a fixed day. There is no clock. Extra turns are allowed, and the fewest turns without help earns a crown. Results are kept per day as `solves` in the single-cube save. The better result always stands when tabs or backups are combined. The most help used on each cube is saved separately as `solveHelp`. It only goes up, and it's checked every time a cube is scored. After a clue, that cube can't earn a crown. After watching the solution, solving it again is practice and changes nothing. A result earned before the help was used is kept.

Finish a level of Par Five Scramble or solve a Par Five Solve cube without viewing the solution to keep your daily streak. A clue still counts towards the streak, but costs the crown. Earlier versions called Par Five Scramble **Daily Five** and then **Daily Scramble**. The original save keys are still in use.

Run `node tests/home.mjs` to check the daily puzzles and `node tests/new-home.mjs` for the interactive Home screen.

## Par Five on the 2×2 and Pyraminx

Each has five levels of its own every day, from one to five turns, in both Scramble and Solve. They come from fixed lists in `games/par-five-banks.js`, where every level has been checked to need exactly that many turns. The order of those lists must never change, or past days would.

There's no time limit. Taking a turn back costs a move. Each level can be played again, and the best result counts: fewest moves, then the quickest in Scramble. Once the solution has been watched, more tries that day are practice. A 2×2 that's right but facing another way still counts.

A level on any puzzle keeps the daily streak going, and a day counts once however many puzzles are played. The puzzle played last is shown beside the streak. Each puzzle's results are kept apart, in `cubeQuest.game.parFiveSolve.2x2.v1` and three more like it, and listed in My records. Run `node tests/par-five.mjs` to check all this.

## Timing a real cube

In **Full Solve**, choose **Real cube**, or open any saved puzzle in My Scrambles and tap **Time a real one**. It gives the turns that mix it up. Hold the cup to peek at what it should look like, and tap **Start timer** for a 3-2-1. The cup lifts at the end, and a tap anywhere stops the clock. It then asks whether it's solved, and **Not yet, carry on** goes back to it without losing any time.

Times on a real cube are kept apart from times on screen, and are saved with the puzzle in My Scrambles.

## Solving a real cube

Tap **Solve** on Home, or **Scan or enter a puzzle** in My Scrambles. They open the same page, in `enter.js`, with the three puzzles at the top. It starts on the one you were using. Scan a 3×3 or a 2×2 one side at a time, type the colours in, or type the moves that mix it up. Check the colours against the real puzzle before following the turns. What you've half typed for each puzzle is kept while you look at another.

A puzzle saved in My Scrambles can have your own solution too. Open it, tap **My solution**, then **Enter my solution**, and type the turns you used. The picture follows them, and it only saves once they solve it. On a 3×3 you can write whole-cube turns (x y z), wide turns (r or Rw) and middle turns (M E S).

The camera runs only when you choose to scan. Images are processed on the device and are neither saved nor sent. See the [privacy page](privacy.html).

In **Race** you and the computer solve the same scramble, on a 3×3, 2×2 or Pyraminx. The computer aims to finish at the target time. Leaving the race ends it. A saved puzzle can be raced from its page in My Scrambles. `games/race.js` opens `race.js` with the 2×2's or the Pyraminx's own turns and solver.

## Learn on the Pyraminx

**Learn** solves a Pyraminx in four parts: points, centres, bottom layer, last edges. Put in your own or use one on screen. Each part starts with a picture of what you're aiming for, then gives a few turns at a time. A wrong turn is pointed out and can be turned back. You can leave and carry on later, and it's in the backup.

**Rate me** on the 2×2 and the Pyraminx has three steps. It gives you a few part done to find how far you can get, then says what to learn next. It's in `games/rate-me.js`, and uses the 3×3's rating rules from `learn.js`.

The rules are in `pyraminx/early-lesson.mjs` and `pyraminx/edge-lesson.mjs`. The pages are in `games/pyraminx.js`.

`tests/enter-kit.mjs` has the steps for tests that put a puzzle in, and `tests/enter.mjs` and `tests/my-own-solution.mjs` check those pages.

`solve.js` lists the scanners in `scanners`. Each supplies its files and a `mount(element, {language, onConfirm, onCancel})` function that returns `{close}`. For a 3×3, `onConfirm` receives 54 `URFDLB` letters. Run `node tests/my-cube.mjs` to check scanning with a simulated camera, racing and leaving part way.

## Learn

The lessons are currently in English only, even when you choose another language for the menus.

The twelve core 3×3 lessons cover a complete solve. They are Daisy, White cross, Righty, White corners, Lefty, Middle layer, Yellow cross, Sune, Match the edges, Niklas, Corners home and Twist the corners. Righty is R U R′ U′, Lefty is its mirror, L′ U′ L U, Sune is R U R′ U R U2 R′ and Niklas is U R U′ L′ U R′ U′ L. Each has its own lesson, marked on the turns themselves. Learn suggests the next one, but any can be opened. The cube is always held with yellow on top. In the first five, when a step is about something underneath, on the left or at the back, the cube tips round to show it and comes back before the move is shown.

`learn.js` holds the rules with no screens: how an example is made and marked, what to do next, and what a player's practice adds up to. The screens are in `quest.js`.

- **Marking** looks only at the result, so any way of doing it counts. A daisy is four white edges round the yellow centre. A white cross needs every side to match its centre too. White corners needs one more corner home, with the cross and every corner that was home at the start still home. Middle layer needs both lower layers finished, and goes in as a turn of the top, Righty, a turn of the whole cube and Lefty, or the mirror of that. Yellow cross needs all four yellow edges facing up with both lower layers still finished, and is made by F, Righty, F′ up to three times. Match the edges needs every side of that cross to match its centre too, which takes one or two Sunes. Corners home needs all four yellow corners between their own colours with the edges still matched, twisted or not. It uses Niklas, up to three times. Twist the corners needs the whole cube solved. The cube is turned over so yellow is underneath, and each twisted corner takes two or four Rightys at the bottom front right, with only the bottom layer turned in between. Doing that from memory shows the first-solve celebration, and so does solving a real cube.
- **Names:** from the Righty lesson onwards, those four turns are called Righty wherever they come up, and the same goes for Lefty, Sune and Niklas. When help is full, the cube plays the whole pattern as one flowing move before the player starts it. In the chain a pattern is one named block, which opens into its letters when the player reaches it. Alone, making the four turns brings up its name. `learnNames` in `quest.js` works this out from the order of the lessons. Sune ends by undoing the turn it starts with, so one cube can be read as two places in it. The turns just made decide which.
- **Help** in the daisy, the white cross and Righty is full on every led step: the cube rocks the next side while its letter and key grow in time with it, over the chain of turns. When a player works alone, the big letter comes straight after each turn to name it. `help` in each step of `learn.js` can ease this off for later lessons: the side only marked, then only the big letter, then the chain with the place marked, then the chain alone. A wrong turn or Show me brings everything back until that chain is done.
- **Advice** is worked out afresh from the cube after every turn, so hints work from any position. The daisy and cross only ever need the front, the right side, the top and turning the whole cube.
- **Levels** are New, Followed (did it with prompts), From memory (two cubes with no hint, the second one mixed up further) and Remembered (did it again on a later day). Practice on a real cube is the player's own word and is shown separately.
- **Checks** come due 1, 3 and 6 days after From memory. Being late costs nothing, and after forgetting, the next check is the following day and the level stays. Learn doesn't affect the streak.
- **Saving:** `data.learn.best` only goes up. `data.learn.log` holds each attempt under its own ID, so tabs and backups can be combined in any order. The 400 newest attempts are kept.

Words a newcomer wouldn't know are underlined in the lessons, and a tap explains one with a picture. They're in `wordBook` in `quest.js`, and `node tests/cube-words.mjs` checks them. Run `node tests/learn.mjs` for the rules and `node tests/learn-screen.mjs` for the lesson itself. The quicker techniques have separate lessons, including The quick corner, The quick L and The quick finish.

## Why nine turns?

With one solved orientation and the front centre fixed, eight stickers have six colour choices each. This gives 1,679,616 patterns. Starting solved, match the front only. A clockwise quarter turn, anticlockwise quarter turn or half turn of an outer face counts as one. The search uses outer turns. The audit compares all four in-plane rotations because whole-cube rotations are free.

Run `python3 daily_bank.py` with Python 3.11 and g++ to reproduce the search and check the embedded paths. The C++ code tracks the eight sticker positions backwards through each sequence in increasing length. A shortest path never needs adjacent moves of the same face. Opposite turns commute, so one order suffices. A last back turn cannot affect the target. The first depth reaching each pattern is therefore minimal. Counts from zero to eight are 1, 12, 146, 1,580, 15,458, 123,986, 598,477, 846,628 and 93,204. Exactly 124 remain. With free rotation, only 16 of these patterns need nine turns. The audit checks their witnesses against the custom solver and verifies all 2,862 Daily routes. The daily bank needs no search on the player’s device.

## Animated solutions

Turn off the pen by tapping the selected colour again. Tap any 3 × 3 block in a mosaic or its zoomed view to see the row, column, starting orientation, target and turning sequence. Dragging to scroll cancels a tap. Use a solved cube with the standard colour layout. The viewer starts paused, with slow playback selected. Use Play for the sequence or the arrows to take it one move at a time. A solid face requires no moves.

One Face also offers the viewer in Free Play, practice and finished challenges. Watching a solution during untimed play marks the attempt as practice. Timed solutions appear only after the finish.

The viewer always keeps the minimum move count. Among tied routes it favours moves that are easier to follow with a real cube. It adds six difficulty points for a final rotation, four per back turn, one per bottom turn and two per half turn. These are preferences for the demonstration only. They have no effect on scores. Opposite face turns are shown separately so each animation matches the written instruction.

One Face and Par Five Scramble lesson routes are precomputed separately from the challenge IDs and dates. Run `node tests/lessons.mjs` to check them. To rebuild the routes after a solver or bank change, run `node tests/lessons.mjs --prepare` before the checks and offline release preparation.

The daily bank remains precomputed. For custom faces, the offline solver maps the centre to green and uses the 16 nine-turn solutions or a local search. It indexes solved-cube states up to four turns deep, then matches up to four final moves backwards from the requested stickers. Each route is replayed and checked against the original target before display.

## Offline releases

- Run `python3 offline_release.py` to check the current worker against the exact bytes of every file it lists. Serve these files unchanged. Keep LF line endings.
- Once the final game changes are combined, run `python3 offline_release.py --prepare` **once per release** in place of manually editing the version. It raises the release number, shows it in About & privacy and refreshes the integrity values. Commit the resulting sw.js and index.html with the release. Recheck before merging. If another game change lands first, refresh the worker against the combined files. Stale integrity values will prevent installation.
- The number at the top of About & privacy is the release that's running, so an older installed copy shows its own. Never edit it by hand: the check fails if it differs from sw.js. After publishing, open About on the live page and check it there too. `node tests/about.mjs` covers all five languages.
- A new version downloads by itself, and the running game keeps its own files until it has been closed. Once the download is complete, ⚙ gets a dot and Settings starts with “New version ready. Tap to update”. It only works from Home, asks first if a cube has been put into My Cube, and waits if the game is open anywhere else. Nothing can be played while it’s updating, and a copy opened meanwhile waits for the new version. `node tests/update.mjs` covers it.
- Run `node tests/offline.mjs` with Playwright and Chromium for the upgrade tests. Run `python3 tests/checks.py` for negative checks on the puzzle audits.
- An installed game uses one release until its open tabs and installed windows close. The next launch uses the complete new copy once installation has succeeded. An interrupted installation leaves the old release available. Existing v56 clients still use the previous navigation policy during the transition, so ship the worker change separately before incompatible game changes.
