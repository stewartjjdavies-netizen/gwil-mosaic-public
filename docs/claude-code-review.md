# Code review of the live game

Reviewed 28 December 2026 against main at `93dff41` (offline cache v56). No game files were changed.

I read all the working code in `index.html`, `quest.js`, `palette.js` and `sw.js`. I skipped the long picture and puzzle data lines, the bundled QR library and most of the styling. "Confirmed" means I reproduced it in Chromium. "From reading" means I haven't. This adds to `claude-review.md`, which covers design and the first-time experience.

**Update, same day.** Items 1 to 4 are fixed on `claude-dev`, with tests in `tests/saved.mjs`, and await review. ChatGPT is working on items 10 and 11. The descriptions below are of `93dff41`, before those fixes.

## Summary

The game is stable and quick, and I found nothing that breaks normal play in one tab. The weak point is **looking after what players have saved**. Four faults can lose drawings, records or progress without telling the player. I would fix items 1 to 4 before promoting the game.

## Players can lose saved work

**1. Backups leave out cube-by-cube picture progress. Confirmed.** I finished all nine cubes of a picture, backed up and restored in a clean browser. The progress was gone. The button says "Back up all" and the note says backups include drawings and times. The backup (`index.html:3097`) doesn't read `studio3.pictureRuns.v1`, or the latest result for each single cube (`studio3.single.v1.drawingResults`). Fix: add both, check them on restore, and keep the better result when both exist. Old backup files must still work.

**2. Two open tabs can erase single-cube records. Confirmed.** Tab B solved #12. Tab A, opened earlier, then solved #2. Only #2 was left. `save()` writes the tab's whole copy, and `syncOfficial()` first refreshes the Daily results but not `records`. Fix: merge stored records before each save, keeping the best time and moves. Clearing records must still clear them.

**3. One unreadable value erases every record and streak. Confirmed with a deliberately damaged save.** If anything in `studio3.single.v1` fails `validate()`, the game starts empty and says nothing (`quest.js:511`). The next save overwrites the original. I found no way for today's game to write a bad value, but a later change to the challenges or save format could trigger it for many players at once. Fix: keep a copy of the unreadable data, recover the valid parts and tell the player.

**4. Changing size can replace a drawing without asking. Confirmed.** Draw on 36 cubes, switch to 9, choose Fox, then return to 36. The drawing has been replaced by Fox. There is no warning, although choosing Fox directly on 36 would give one. Undo works until the page reloads, then the drawing is gone. The cause is `changeSize()` (`index.html:898`), which carries the chosen picture across sizes. Fix: only carry it over when the other size holds an untouched gallery picture or a blank.

**How items 1 to 4 were fixed**

- **Backups** now hold cube-by-cube progress and the latest single-cube results. On restore, a cube takes the backup's result only if it is no worse in both time and moves. Otherwise the device's result stays. Backups made before this change still work. Right after an update, if the page is still running with the previous game script, backup and restore stop with a message before changing anything. The boards being drawn, a paused mystery and settings are still not included, so save a drawing in My Designs before backing up.
- **Records** are read again from storage before each save, and a tab adds only its own new results. Clearing records in one tab is not undone by another, and a clear that can't be saved is undone at once.
- **Damaged saves** are rebuilt one value at a time. The original is kept in `studio3.single.v1.unreadable` and the player is told once. If storage is too full to hold that copy, the readable parts are still used, but the damaged original can be overwritten by the next save.
- **Changing size** now replaces only a blank board or an unchanged gallery picture. A drawing stays and stops following the other sizes. That includes a drawing made in another tab. If both tabs draw at the same size, the last one stands, the player is told and Undo brings back the other.

## Smaller faults

**5. A mistaken tap can set a permanent best time. Confirmed.** On a timed single cube, "Matched on my cube" saved a best time of 0.51 seconds. There is no "Go back" here, and the only way to remove it is to clear every single-cube record. Fix: offer the same "Go back" as the Daily, or allow one record to be deleted.

**6. Leaving a picture cube discards the attempt. Confirmed.** The × returns to the picture without asking. Moves and time for that cube are lost, and the same applies after Pause. Fix: keep the attempt until the player returns, or ask first.

**7. Restore messages can mislead.** From reading: if storage fills up while designs are being restored, the player is told nothing was overwritten, but the later steps still run. Confirmed: a backup with no designs asks "Restore 0 designs?", even when it holds records. That question is now corrected. The first part is not.

**8. The phone's Back button may leave the game. From reading.** Opening a level adds nothing to the browser history, so Back probably leaves the page during a level. Daily progress is saved when that happens. Check this on a real Android phone before changing anything.

**9. Browsers may delete saved progress.** The game never asks the browser to keep its data. Safari can remove a site's data after seven days of use without visiting that site, unless it is installed. That would end streaks. Fix: call `navigator.storage.persist()` where available, and suggest a backup after a few days of play.

## For the next release

**10. The first visit after an update mixes old and new code. Confirmed.** Players get the new `index.html` with the previous `quest.js` and `palette.js`. The second visit is correct. This matters for the new first mosaic: put its code in `quest.js`, or make `index.html` cope when the new functions aren't there. A full fix would serve all the files from the same version.

**11. Both older checks still fail on main. Confirmed.** `challenges.py` and `daily_bank.py` test rules that have since changed. Until they are repaired, nothing automatic protects the puzzle data.

**12. The privacy page is out of date.** It says the game keeps the latest Daily move sequences. It keeps up to 366 days of them. It also refers to "My Times", now "My records".

**13. Older devices.** The code needs roughly Safari 15.4, Chrome 108 or Firefox 121, and some layout needs Safari 16. An older iPad may not load the game properly. Decide on a minimum and show a message below it.

## Working well

- **Speed.** On this machine, slowed six times to imitate a weak phone, the page loaded in about 1.2 seconds. The longest pause I measured was 0.3 seconds, the first time a new pattern was solved. Painting on 100 cubes took about 2 milliseconds a square.
- **Damaged input.** Codes and backup files are checked carefully before use, and design names can't run as code.
- **Two tabs elsewhere.** From reading, the Daily, mysteries, picture times and saved designs re-read storage before writing.
- **Daily rules.** All 18 tests pass on this version.
- **Random use.** 10,620 random button presses across the five languages gave no script errors or dead ends.

The files are large and hard to navigate, but I wouldn't reorganise them now. It would risk new faults and clash with work in progress. Move new features into their own files as they are added.

## Not tested

Real phones, Safari, screen readers, real cubes, printing, sharing through other apps, and translation quality.

## Suggested order

1. Items 1 to 4 together, with tests. They all concern saved data.
2. The new first mosaic, taking account of item 10.
3. Items 5, 6 and 9.
4. Repair the checks, then the README and privacy page.
