# Gwil’s Cube Studio · Stage 3 preview

Single Cube has 100 front-face targets. Start solved with green towards you, white on top and red on the right. Count one outer face turn (90° or 180°) as one move. Keep the cube orientation fixed. Only the front has to match. Physical matches are self-reported. Fewest Moves checks the virtual face. Daily puzzles rotate at midnight UTC. Progress and best times are saved locally and included in backups. Free play keeps the last face locally. Run `python3 challenges.py` to verify the shortest solutions against all shorter sequences.

This development branch contains 445 gallery pictures and 100 separate mystery pictures. Each has its own 6 × 6 and 10 × 10 cube artwork. The original portrait is the starting picture. Builds are self-timed. The app does not use a camera or judge physical accuracy.

Open index.html in a browser to try the editor. For installation and offline caching, serve the folder using HTTPS or localhost. The downloaded HTML is a preview only. In a browser, choose Settings → Install app on the hosted site. An installed copy shows installation information instead. The main branch still supplies the public website. The download uses the public website for QR codes and links. Only the design travels in the code.

- The app opens in Scroll mode with every colour unticked. Choose a colour to draw. The tool button opens the toolbox. Try Four ways, then tap a few squares. Tap Zoom to paint details, and Move to pan. Tap the selected colour again to scroll safely over the picture. Choose any colour to draw again.
- Choose Others and the yellow question mark. Pick Classic, Surprise or Guess. A full finish unlocks the picture. Pause and × both keep your place. Open Mystery build and tap Continue, or use Resume mystery in the three-dot menu. Each grid size remembers one build. New mystery takes you back to the choices and asks before replacing your progress. Each difficulty has a separate 20-picture rotation.
- Save with an empty name for automatic numbering. My Designs also holds favourites, recent pictures, mystery unlocks, completions, badges and draft recovery.
- Tap Language in Settings to cycle through English, Welsh, Spanish, Simplified Chinese and Japanese. Settings also offers colour symbols, simple controls, device speech, help and privacy information. Voices must be installed locally.
- A grown-up should set up sharing before giving the device to a child. It starts off. The first setup uses an arithmetic prompt and a new local PIN, not verified parental identity. Enabling sharing allows incoming as well as outgoing codes. Files and screenshots remain under device control.
- Backups include saved pictures, the collection journal, completed attempts and custom pictures used for timing. They exclude the PIN, unsaved drafts, temporary mystery position and settings. Storage is local. Keep a backup before clearing data.

## Timed builds

- Tap the stopwatch beside Zoom for the current picture. Start gives you a three-second countdown. The board stays read-only while you build. Use Pause at the top left for a break. Tap the red Stop button below the clock to finish. Repeat with the same picture and size to beat your own time.
- For Mystery, choose a mode and switch on Timed challenge. Each level shows its best time. Pick a difficulty to start the countdown. The last cube finishes the timer. Three modes, five levels and two sizes have 30 separate records.
- In a timed Mystery, Pause, × or hiding the app conceals the build and stops the clock. Continue shows the saved time and resumes the same cube. Breaks do not count towards your time or cost you a record. Revealing the answer early makes the rest of that attempt practice, even after reopening. For individual pictures, Pause or hiding the app conceals the picture and stops the clock. Tap Continue to resume with personal-best eligibility. Closing a picture challenge with × and confirming ends the attempt. Cancelling the countdown leaves your previous Mystery intact.
- Go to My Designs → My Times. Choose a grid size and expand any row to see earlier attempts and improvements. The × next to an attempt lets you delete it after confirmation. Timing a custom picture saves a copy with its results. Delete all its attempts to remove that copy.

The privacy page is in privacy.html. See REVIEW.md for quality checks and outstanding real-device tests. This branch has not been submitted to Google Play.
