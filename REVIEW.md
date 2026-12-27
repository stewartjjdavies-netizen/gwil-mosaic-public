# Stage 2 review

## Picture review

The two sizes were reviewed together. The gallery retains 445 names and 15 categories. Twelve pairs have been redrawn.

| Pictures | Change |
| --- | --- |
| Diamond, Chest, Torch, Water bucket, Bookshelf | Replaced the small block-like silhouettes with a faceted gem, an open treasure chest, an electric torch, a spilling bucket and a bookshelf with leaning volumes. |
| Old oak, Watering garden, Golden apple | Added recognisable branches, a watering can, a flower, fruit lobes and leaf detail. |
| Puppy, Giant knight, Crystal cave, Desk lamp | Strengthened the ears and muzzle, helmet and visor, crystal silhouettes and cone of light. |

See artwork.csv for an editorial screening of each gallery pair. The ratings are judgements from small previews, not user testing or a clearance opinion. National flags and simple symbols are approximations in six colours. Check the Welsh dragon, stars, complex emblems and optical effects on physical cubes before making accuracy claims.

A flat nine-tile sparkle replaces the previous three-dimensional brand mark. The 100 new mystery designs are excluded from the normal gallery, search and review table to avoid spoilers. The pictures are stored in the app and inspectable in its source. The original QR encoder retains its licence notice.

## Touch and navigation review

The Stage 2 preview was checked in a browser at 320 × 568, 390 × 844, 740 × 360, 768 × 1024 and 1024 × 768 CSS pixels. Each layout was checked in all five languages. Both grid sizes were exercised across the runs. These are simulated screen sizes. Physical-device testing is still needed.

- Checked control size, horizontal overflow and visible button centres on the editor, Settings, Toolbox, Zoom, Help, My Designs, adult controls, categories, gallery, menu, mystery chooser, Guess, reveal and replacement prompts. The open menu intentionally covers some category tiles. Close it to use the tiles under it.
- Fixed the narrow Welsh Zoom header and enlarged small colour, size and PIN controls. On small screens, check that the taller palette still leaves enough space to paint comfortably.
- Checked New mystery, cancelling replacement, Continue, ×, Pause, menu resume and returning from a reveal across 25 layout and language combinations. Separate tests covered reopening and finishing across both sizes, three modes and five difficulties. A finished build should leave no pending Continue button for that size.

### Mystery follow-up

- A paused build adds a play symbol and the current cube number to the yellow tile. Only the selected grid size is shown. The opening screen is unchanged.
- In Guess mode, revealing the answer before a correct guess requires confirmation. Cancelling leaves the build untouched. A correct guess or finishing the last cube lets you see the answer immediately.
- Before changing a saved build, the editor checks whether another tab has updated it. If so, the older view offers the latest step instead of overwriting progress. Completed builds cannot be revived by stale taps. Browsers with Web Locks serialise simultaneous writes. Without Web Locks the snapshot check still detects earlier changes but cannot guarantee protection against exactly simultaneous writes.
- Two browser views advanced the same build concurrently on both sizes. The second view offered to load the new step. Tested all five languages for the reveal prompt, and tested stale movement, replacement and completion separately. This protects local mystery progress, not synchronisation across devices.

## Timing and scrolling

- Simulated 98 finishes covering all 30 Mystery records, both picture sizes, faster and slower results, record eligibility after hidden Mystery and picture breaks, practice after an early Mystery reveal, and cancelling the countdown. Verified that faster practice times cannot replace a personal best.
- Checked time controls and colour toggling across five browser sizes in the five languages. Tested a real countdown, history display, hidden Mystery pause, saved time and exact cube after reload, and persistent practice after revealing early. Verified that the individual picture, name and editor were hidden during a pause at four screen sizes. Checked that the clock stayed still, Stop was disabled and a resumed attempt could set a personal best on either grid. Repeated the same drag with drawing disabled and enabled. Only the enabled drag created an undo step.
- Verified that a backup restores timing history, repeated imports skip duplicate attempts, older backups preserve local records and invalid timing data is rejected.
- Check finger scrolling and screen sleep on a real tablet. Keep the app open during timing. Browser storage, device clocks and self-reported finishes are suitable for personal challenges.

## Before a store release

- Review the store name, icon, gallery and screenshots for rights. Reconfirm use of the child's name and pixel portrait for the store listing. The original photograph is not included.
- Ask a fluent Welsh speaker to check terms, long labels, instructions and safety notices. Test local Welsh and English voices with and without internet access.
- Test on a small Android phone and a tablet, installed and in Chrome. Check rotation, the system back button, sleep and resume, pinch zoom, the Move control, TalkBack and large text. Close the app in airplane mode and reopen it. Upgrade from the current version after backing up.
- Print both A4 sizes with Canon PRINT. Inspect all four margins, the row and column labels and the bold 3 × 3 divisions. Test PNG export, sharing, file restore, QR scanning and opening links on a second device.
- Check the adult setup with families. A child who can solve the prompt could set the first PIN. A local switch is not proof of age. A PIN reset by clearing storage loses local data. Review sharing controls before store submission.
- Confirm the developer contact, applicable privacy requirements, retention and rights process. Publish and check the privacy URL. Review the final Android package and any third-party libraries against Google Play Families, Data safety and target audience declarations. GitHub Pages logs IP addresses. No store approval is assumed.
- The preview is a PWA. Android packaging, signing, Play Console declarations and Play testing are separate work.
