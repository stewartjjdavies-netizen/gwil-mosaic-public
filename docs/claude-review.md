# Independent review of Cube Quest

Reviewed 28 December 2026 against main at `047a218` (offline cache v55). No game files were changed.

I played the game from a clean start in Chromium, mostly at 390 × 844 with touch, and checked the main screens at 320 × 568, 844 × 390 and 1280 × 800 in all five languages. I also checked the puzzle data with a separate cube model. "Confirmed" below means I reproduced it. "Opinion" means a design judgement that needs players to settle it.

## Summary

The puzzles, solutions and minimum moves are correct and the game is stable. Not every saved-result path has been tested. The main weakness is the first five minutes. A new player lands on the Daily, where the main button leads, after a confirmation, to a timed official attempt with 18 letter buttons and no teaching, and two rules can end or spoil that attempt unfairly. I would fix those before adding features.

## Fix first

**1. Running out of time on one level ends the whole day. Confirmed.** `clock()` calls `endDaily('timeout')` when the five-minute level allowance runs out. A player stuck on Easy finishes on 0/5 with five of their ten minutes unused, and levels 2 to 5 become practice only. The home screen says "5 min per level · 10 min total" and the help doesn't mention this. It hits beginners hardest. Suggestion: mark the level as missed and continue to the next while total time remains. If ending the run is intended, say so before Start.

**2. One tap on "Matched on my cube" finishes a level, with no confirmation. Confirmed.** In the Daily the result is final. It is the largest and brightest button on the Daily solving screen, so an on-screen player can easily press it to check their answer. I completed all five official levels in 21 seconds without a turn, and received the Supreme streak and a result to share. Self-reporting is reasonable for real cubes. Suggestion: ask "screen or real cube?" once, show the button only for real cubes, and confirm it in the Daily.

**3. Colour symbols don't reach the solving screen. Confirmed.** Turning on Colour symbols marks the picture, but not the target face or the cube. Red and green are the main colours of the starter puzzle, so players who need the setting lose it where it matters most.

## First-time experience

**4. The first button leads to the hardest place to learn.** The game opens on the Daily, and its large button starts an official timed attempt. The solving screen labels the target but never says how to turn the cube. Swiping, the most natural control, is only explained inside the closed How to play section. Suggestion, improved by ChatGPT: on first launch, offer one untimed swipe on a cube inside a picture, so the player sees at once why they are matching a face.

**5. All 18 move buttons appear at once. Confirmed.** This includes M, E and S, which most casual players won't know. Simple controls in Settings doesn't reduce them. Suggestion: start with swipe only, or R L U D F B, and let players turn on the rest.

**6. The help is doing work the screens should do. Opinion.** The latest text is clear sentence by sentence, but the Daily help is eight paragraphs to read before playing. I would rewrite it after items 1, 2 and 4 are settled, because each removes something it has to explain.

## Clarity and complexity

**7. Level names mean different things in different places. Confirmed.**

| Name | Single cube, minimum moves | Daily Five, minimum moves |
| --- | --- | --- |
| Easy | 1 | 1 |
| Medium | 2 | 2 |
| Hard | 3 | 3–5 |
| Expert | 4 | 6–7 |
| Top level | 5, "Special Challenge" | 8–9, "Supreme" |

Someone who can do Expert on the single cube will expect to manage Expert in the Daily, where it is far harder.

**8. The smallest mosaics have no gentle animals. Confirmed.** All 15 animal pictures for 9 cubes are Hard or Expert, needing 38 to 55 moves. Children are likely to choose this category and size first. A few simple animals would help more than further categories.

**9. The picture screen is crowded.** It has two timer buttons with unclear jobs. They do the same thing until a cube is finished. After that, on mosaics, the time opens the results and the stopwatch still starts a whole-picture build. It also has two instructions saying the same thing ("Click canvas to play" and "Tap the face to start solving"), and "Others" as the label for the whole gallery. Suggestions: label the two timer functions before removing either, keep one instruction, use "tap" on touch screens, and rename Others to Pictures.

**10. A match can look upside down.** Whole-cube rotation is free, so turning the bottom row solves a target with the coloured row at the top. The rule is sound for real cubes, but on screen it can feel like a mistake. Suggestion: visibly rotate the cube into place before the congratulations.

## Scoring

**11. The puzzle data is correct. Confirmed.** For all 200 single-cube challenges and all 2,862 Daily puzzles, the stored solution reaches the target and the stated minimum is the true minimum. The 7,157 stored mosaic face values are also correct. This covers the puzzles, not every way a result is saved or scored.

**12. The gold crown may be out of reach. Opinion.** It needs a perfect solution on all five levels, including 8 or 9 moves on Supreme within five minutes. I doubt many people can find that unaided. Consider a crown for solving all five on screen and a rarer award for perfect moves.

**13. "No solution viewed" can't be guaranteed.** A player can pause the Daily, draw the same face under 1 cube and watch its solution there. I confirmed the solution viewer is available while the Daily is paused, but didn't complete a crown that way. It matters little in a family game. It would matter if there were ever a leaderboard.

## For the developers

**14. Both repository checks fail on main. Confirmed.** `challenges.py` and `daily_bank.py` stop with an assertion error. `challenges.py` has failed since `b6b8622`, which allowed any cube orientation. The scripts still test the older rules and puzzle lists. The data is fine, but nothing currently protects it from a bad edit.

**15. The README describes an older game.** It says there are 100 targets, that orientation is fixed and that puzzles change at midnight UTC. There are 200, any orientation counts, and the code uses the device's local midnight. The Daily table is also out of date.

**16. There were no automated tests of play.** The Daily rules now have some on `claude-dev`. Mosaics, mysteries, painting and records still need them.

Minor: at 320 pixels wide, the Welsh Undo label breaks mid-word ("Dadwneu/d"), and a focus box sometimes appears around the level title.

## Working well

Resuming after a reload kept the moves and time. The game loaded offline. Nothing overflowed sideways in the five languages, and I saw no script errors. The Daily home and results screens are attractive and clear. Watching a solution is a good way to learn.

## Not tested

Real phones, Safari, screen readers, real cubes, sharing, PDF export, backups, spoken tips and translation quality. Nobody new to the game has been watched playing it. Ten minutes with two or three children would tell us more about items 4 to 6 than further review.

## Suggested order

1. Items 1 to 3, as one small change with tests.
2. Repair the checks and README (14, 15).
3. A guided first cube and fewer starting buttons (4, 5), then the help (6).
4. Names, picture screen and easier animals (7 to 9).

## Owner's decisions, 28 December 2026

These replace the suggestions in items 1, 2 and 12 where they differ. All are built on `claude-dev`, with item 3, and await review.

- **Missing a level ends the day.** The rule stays. The start message and help now say so.
- **Mainly a screen game, but many cubers prefer a real cube.** "Matched on my cube" stays a single tap. The result then offers "Not finished? Go back" until another button is pressed. The target is still in view, so time since the tap counts if the player goes back. If time has run out by then, the game asks first. Going back removes that level and ends the day. A result can't be taken back once a later level has been started or finished, including in another tab.
- **The crown rewards solving every level you complete in the minimum moves.** It is named after the highest level reached. All five is still gold. It is settled when the day ends, including when time runs out.
- Real-cube solves don't record moves, so they can't earn a crown. The help says so.
- "Perfect so far!" appears after each level while a crown is still possible.

`node tests/daily.mjs` covers these rules (18 tests). The new Welsh, Chinese, Japanese and Spanish wording has not been checked by speakers.

## Second round of checks

Tested on `claude-dev` in Chromium:

- About 10,600 random button presses across the five languages, with no script errors or dead ends.
- Backup and restore. Damaged files were refused and nothing changed.
- A design name containing code was shown as plain text.
- Painting tools at 9, 36 and 100 cubes. Undo and redo returned the exact picture.
- PDF and PNG export at all three mosaic sizes, checking that files were produced, not how they print.
- A full nine-cube mystery build, and loading with browser storage blocked.

This finds crashes, not every wrong result. Sharing codes, records after long use, two tabs open together outside the Daily, and real devices remain untested.

## Look and feel

**Strong.** The Daily screen, the 100-cube portrait and the larger animal pictures look professional. Colours, outlines and buttons are consistent.

**Needs work.**

1. **The best idea is hidden.** Building pictures from cubes is the distinctive part, but the first screen is a speed challenge and the mosaics sit behind tabs labelled 9, 36 and 100.
2. **It feels like a tool once you leave the Daily.** The picture screen shows about 20 controls at once. The solving screen is mostly a keypad.
3. **There is no sound or vibration.** Turning a cube and finishing a picture should feel satisfying. Add both, with an off switch.
4. **Finishing a picture is flat.** The reveal is the reward. Let the cubes flip into place, then show the picture alone before the statistics.
5. **Nothing builds over time.** Completed pictures could fill a visible gallery wall. Records are tables.
6. **Shared links have no preview image or description.** Add these before promoting it.
7. The installed app description still says 100 single cube challenges. There are 200.
