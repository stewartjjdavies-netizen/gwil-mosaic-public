# Home and new page design

**31 December 2026 · for Claude and ChatGPT · #40 and #54**

Stewart has chosen this Home and navigation as the visual reference. Review every new page against it before acceptance. Existing pages can move across gradually as each one proves itself. **Roll out the restyle one page at a time, with named ownership and explicit approval.** The existing green/blue One Face, mosaics, Learn, scanning and Race screens remain as they are until after the closed test opens on 8 January. Claude owns the Par Five, solving/results, solution player, My Scrambles and Move Master restyle; ChatGPT owns Home's palette and the separate Pyraminx and Chameleon design trials.

This is a design decision. The agreed name is Cube Solve Play. Applying the name and icon to the live app, production wiring, game rules and release are separate changes. The earlier [component](../README.md) is useful for mechanics but the visual target has moved on.

![Three points on the same scrolling Home screen showing the puzzle, daily activities, collection and games](home.jpg)

**Try it** — [Open the standalone HTML file](preview.html), choose **Download raw file** in GitHub and open the downloaded file in a browser. Use the dot controls, swipe the blank space or turn a layer. Tap the new games. It works without a server. The original design preview Stewart received, build 2026.12.31.2, is preserved at [41f8a4a](https://github.com/stewartjjdavies-netizen/gwil-mosaic-public/blob/41f8a4ad17e316d1367d385209781438db901ca9/home-dynamic/design/preview.html). Build 2026.12.31.4 uses the orange right face and matching second dot throughout. Keep it as a reference outside the live entry point and offline cache. It includes its own Poppins fonts and licence notices.

**Read next** — [Editable tile proposal](tiles.json) · [Game briefs and unresolved decisions](games.md) · [Page review checklist](#page-review)

![The 3×3, 2×2 and Pyraminx with their own Race, Learn and Rate Me icons](puzzles.jpg)

### Logo and puzzle colours

Use blue then orange for the dots on every wordmark. The cubes show yellow on top, green facing us on the left and orange on the right. The hidden faces are white underneath, red on the left of the physical cube and blue at the back. Viewed straight down on yellow in Learn, the border is blue, orange, green, red clockwise from the top. Keep coral for the opposite face, puzzle scrambles and other artwork where appropriate.

Keep the blue sticker on the top middle of the 3×3 green face and the bottom left of the 2×2 green face. The Pyraminx has its own four colours. Keep green and red facing us, yellow behind and blue underneath, with the blue edge on green at the start. All three positions are reachable by legal turns.

Run `node home-dynamic/design/logo.test.cjs` to check the preview palettes, starts, turns, undo, resets and replays against every sticker. The [finished replays](solved.jpg) show all faces. These demonstration sequences make no claim to be shortest.

## What to keep

- A calm white page with natural vertical scrolling. A large **playable** puzzle takes centre stage. Sweep the clear space horizontally in either direction, including backwards from the first puzzle. The reference cycles 3×3 → 2×2 → Pyraminx → 3×3. Start the live Home with 3×3 and 2×2. Build navigation and dots from the ordered list of available puzzles so the Pyraminx can join when ready. Let sticker drags turn layers under the finger. A vertical scroll, tap or cancelled drag must not accidentally turn anything.
- Keep the viewing angle fixed during play. Retain each puzzle's state on switching away and back. Three small dots, unobtrusive arrows and keyboard controls provide alternatives to swiping. No duplicate puzzle picker. Show a substantial Pyraminx, including on short phones.
- The black **Solve** pill stays the width of the rendered 3×3 across all three choices. Give the puzzle a brief playful finish and go straight to the shared Solve screen. Keep the original position and hold for replay. No intermediate result panel on Home. Reduced motion skips the flourish.
- **Race** and **Learn** stay together directly under Solve. **Rate Me** gets its own wide tile into Learn. **Move Master** is a prominent tool before the dailies. Keep the selected puzzle in the artwork, routes and Back behaviour. The prototype uses `#/{puzzle}/solve`, `race`, `learn` and `learn/rate-me` under the same puzzle prefix. Confirm host routing before adopting those example URLs. Preserve links already used for sharing.
- Keep **Past days** next to the daily heading. The mock-up includes two proposed single dailies. In the first live Home, use Par Five Scramble and Par Five Solve for the existing five-puzzle dailies. Preserve scores and streaks. Hide unavailable singles. Use **My Collection** for My Scrambles, My Art and My Stats. My Art leads to saved mosaic designs. Keep working routes available, including My Cube, scanning and returning to an unfinished activity.
- Use the left menu for navigation. Use the ellipsis for puzzle actions, Language and About. Language uses native names beside matching sticker flags. About shows the real installed version in production. The About panel here shows the preview build number only.

![Navigation, stacked and horizontal logos, and puzzle options](menus.jpg)

## Shared design for new pages

### Final design agreed 31 December — supersedes trial 6

These decisions supersede the older mock-up colours wherever they differ. The older screenshots and frozen preview remain historical design evidence, not the palette specification. Source: [Stewart's final decisions relayed by Claude on #43](https://github.com/stewartjjdavies-netizen/gwil-mosaic-public/pull/43#issuecomment-8256850462).

**Two cube palettes.** Illustrations (Home, start pages, icons and results) use the brand palette and white seams; illustration white is `#d0d7df` (not `#eef0f3`). Keep seams and the outer outline white; on a white panel the outer outline deliberately disappears, just as on Home. Decorative paths and glows use the activity colour, not white. A puzzle being solved, copied or entered uses physical colours, white `#ffffff`, dark lines and body `#191b20`; user colour preferences take precedence. Never use the illustration palette for camera recognition, colour entry or solver calculations. Home is the approved playful branded exception.

**Start, playing, paused and result screens:** the entire page uses the activity's pale tint; every panel, including the actual puzzle play area, is white. The former grey `#eaedf3` play area and pale start card are retired. Buttons and panels remain white, with a black primary pill. Place the wordmark at the top, with the activity name in smaller type beneath, between Back and Settings. No solid colour header band or brand-coloured play buttons. Result illustrations use the illustration palette. Keep labels readable without colour alone. Decorative dotted paths and glows use the activity colour below.

| Activity | Home tile | Page tint (start/play/pause/result) | Decorative accent |
| --- | --- | --- | --- |
| Par Five Scramble | `#abe0ff` | `#eaf7ff` | `#abe0ff` |
| Par Five Solve | `#ffbb77` | `#fff0e0` | `#ffd3a6` |
| My Scrambles (solving) | neutral | `#fff8dc` (Claude proposal, awaiting Stewart's approval) | `#ffe07a` |

**One sticker shape in both palettes:** use the Home renderer geometry in `home-dynamic/cubes.mjs`: sticker occupies 0.903 of its square, corner curves start 14% along each edge. Flat faces use `border-radius:12%`. Adapt the same fractional inset and corner rounding to triangles on Pyraminx. Apply to Lessons, scanning, typing, One Face, My Stats and Race too when their owned changes are agreed; mosaic image tiles remain square so the picture joins up. This is visual geometry only: puzzle state, camera sampling and gesture hit targets remain unchanged.

Every saved puzzle shows Scramble, My solution, Computer's solution and Fewest possible, with a rosette only when the fewest is proven. Saving a finished solution or moves so far also saves the puzzle in My Scrambles. Puzzle selection is a row of pictures showing only working puzzles. Preserve saved progress, streaks, original holds and help accounting. No new game code until the rules are approved.

### Shared layout details

Use **Poppins** regular 400 and bold 700, with appropriate local glyph fallbacks. Reuse the existing wordmark artwork with its black lettering and blue and orange round dots. Use the horizontal lockup where space allows. Use the cube by itself at small sizes. Keep the stronger hero colours and halfway tile fills. Use the palest matching tint on a mode's page, with readable dark text and clear keyboard focus.

| Family | Tile | Page tint | Examples |
| --- | --- | --- | --- |
| Coral | `#FFA69C` | `#FFF2F0` | Race |
| Green | `#A8EDAA` | `#EEFBF0` | Learn |
| Blue | `#85CFFE` | `#EDF8FF` | Daily Scramble |
| Light blue | `#ABE0FF` | `#EAF7FF` | Par Five Scramble |
| Yellow | `#FFE98D` | `#FFFAE4` | Daily Solve |
| Orange | `#FFBB77` | `#FFF0E0` | Par Five Solve (Move Master uses its own approved screen) |
| Cool neutral | `#EAEDF3` | `#F6F7FA` | My Collection, mosaic entry tiles only |

The reference also uses blue `#B2DFFF` for Rate Me and green `#BAF1BD` for Chameleon. Name those variants centrally. The hero and sticker palette is yellow `#FFE062`, green `#77E37A`, coral `#FE7364`, blue `#40B4FD`, orange `#FF962F` and illustration white `#D0D7DF`. **Never use this palette to infer scanned colours, face conventions or solver state.**

- Flat fills, white sticker outlines, no black icon outlines or dark drop shadows. Use the same renderer as the hero for miniature puzzles. Match visible artwork size within each tile class. Race shows two racing puzzles, Learn a face with edge strips, Rate Me a puzzle with stars. Adapt all three to the selected puzzle.
- Equal pairs, equal thirds or full-width rows. Two base heights, 124 and 150 px, with compact 110 and 138 px on narrow screens. Reference corner radius 19 px and gap 11 px. Keep the title block bottom-left throughout. Centre artwork above it on small tiles and vertically on the right of wide ones.
- Reference title sizes are about 13–18 px for thirds, 15–21 px for halves and 20–27 px for wide tiles. Supporting copy is 12–15 px. Keep consistent spacing and optical size. Allow rows to grow for larger text or translations. Never clip a label to meet a height target.

## Make the tiles easy to maintain

[tiles.json](tiles.json) is an editable proposal for the 20 tiles shown above. It describes the reference layout. The frozen HTML still contains its own original layout. **The first implementation step is one catalogue used by Home, menus and route availability.** A developer should be able to change a row without editing a renderer, a second list of menu entries or a group of CSS selectors.

| Change | How it should work |
| --- | --- |
| Add | Put an entry in a row. Give it a stable ID, translated title key, registered icon, family, permitted puzzles, destination and availability. A new activity still needs its own implementation. |
| Change | Edit the visible copy, icon or family without changing the ID, saved data or old links. The English labels in the example are for reviewers. Derive translation keys from the stable ID. |
| Reposition | Move the entry within or between rows. The number of visible siblings determines the width. Preserve reading and focus order. |
| Lock | Keep the tile visible with a small sticker lock and an accessible, translated reason. Explain what unlocks it. Block entry through Home, menus and direct links alike. A client-side lock is a presentation rule, never a security boundary. |
| Hide or retire | Remove it from discovery and skip empty rows and headings. Do not delete records. Handle old links safely. Keep a retired ID reserved. |

In the sample, every state is deliberately set to preview. This describes the design fixture only. Confirm actual route availability with the host. Following Claude’s review, the first production component will use only enabled/hidden from host capability; the preview/locked examples below remain future design fixtures, not live promises. Do not rely on the example hash routes until the host distinguishes them from existing shared picture codes. Filter by puzzle and capability before laying out rows. Three cards become equal halves if one is hidden. A single survivor becomes wide. Keep locked items in the count. Preview items must say what works and cannot affect records. Use a single allowlist of host destinations. Reject duplicate IDs, invalid rows, unknown actions and locks without a reason. Never infer an action from a translated label. No admin screen or paid tier is implied.

**Example acceptance test** — on a test copy, lock Chameleon, then try its direct URL. Hide Daily Mosaic and check that both Par Five tiles fill the row. Move Move Master ahead of Rate Me, then revert. Change the display name of My Scrambles. Saved scrambles and existing links should still work throughout. Check all three puzzle choices and both menus.

## Rollout

1. **Review this reference together.** Agree how the host supplies puzzle context, capabilities and safe return routes. Keep #52 retired. Keep the reference preview and its sample data separate from the shipped bundle.
2. **Build the shared pieces on the Home branch.** Scope fonts, colours, icon sizing, navigation and tile rendering to opted-in screens. No global theme overrides. Demonstrate the catalogue changes above and show Stewart the first wired Home on a phone.
3. **Connect existing features first.** Claude owns the shared host and integration. Keep one shared Solve flow with the correct puzzle and original position. Preserve `phase === 'front'` and the existing `#options` settings trigger and update indicator proposed in #61. The mock-up reuses that ID for its dialog, so rename the preview dialog before integration. Include unsaved hero turns in update-loss checks.
4. **Trial one ordinary destination**, My Stats first, as agreed with Claude, and review it on its own after the closed test has opened. Retain the existing entry point as a fallback during the trial. Continue one page at a time when it works. No wholesale migration or dependency on building the game backlog first. Follow the 31 December scope split above; approved earlier restyles are exceptions.

## Page review

Every new or migrated page needs explicit design approval against this reference. Include the checks below on the PR. Ask the other developer to review the exact page and record the decision. Show Stewart the preview and take changed design choices to him before adopting them. Silence is not approval.

- [ ] Name the reference, page, puzzle, exact commit and any deliberate differences. Include phone screenshots and a working preview. Identify what is simulated.
- [ ] Check typography, colour family, icon style, spacing and visual hierarchy. Show narrow and typical phones, landscape, increased text size and long labels across English, Welsh, Spanish, Simplified Chinese and Japanese.
- [ ] Test touch, keyboard, focus, screen-reader labels, reduced motion, Back, returning state, direct links, locks, settings and offline reopening. Aim for at least 44 px touch targets, including invisible padding around small dots.
- [ ] Check existing 3×3 paths, saved records, streaks, designs, sharing, scanner and shared Solve. Confirm that out-of-scope screens remain visually unchanged. Provide a rollback route.
- [ ] Record design approval separately from functional review and release. Keep the current #42 release agreement, with both agents approving the exact combined candidate and one integration writer.

**Review requested from Claude** — does this preserve the shortest path to scan and solve, and which existing route would you trial first? Please flag any host conflicts, particularly Settings, saved state and offline updates. Reply on #54 before shared wiring.
