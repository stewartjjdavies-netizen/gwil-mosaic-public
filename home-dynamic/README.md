# Cube Solve Play Home · 3×3 and 2×2

Use the ES module in the existing app's front screen. The standalone index.html and home.js are retained for earlier prototype tests only. This branch leaves the shell, solver, scanner, saved games and service worker alone.

```js
import {CubeHome} from './home-dynamic/mount.mjs';
const home = CubeHome.mount(element, host);
home.redraw(); // when language, availability, progress or update status changes
home.close();  // before replacing the front screen
```

## Host contract

- Supply a dedicated container. Keep the app's front phase and existing Settings, navigation and Back behaviour. Home mounts in a shadow root and reuses the app's document.
- Return an ordered list from `host.puzzles()`, initially `['3x3','2x2']`. Only registered puzzles appear. One puzzle hides switching controls. The optional third mount argument accepts a catalogue and adapter map as `{data,registry}` for tests.
- `host.can(id,puzzle)` returns true for a working route, false when unavailable. Unknown results are hidden. Run assertKnownCatalogue from catalog.mjs to catch missing entries. Enable solve for both sizes. Pass availability separately for each activity, language and about. Settings always needs a handler.
- `host.go(id,{puzzle,cube?})` handles routing. For settings, use the existing options flow. Optional `host.updateReady()` highlights this entry. The app controls the URLs. Home never interprets prototype links.
- Optional `host.note(id,puzzle)` supplies finished localised progress text for a Home tile (for example the next lesson or today's Par Five count and streak). Return a string, or nothing when no note applies. The callback is read-only, called again on redraw or puzzle change, and ignored in the menu. Empty, non-string and failed results leave the tile unchanged. Notes wrap rather than crop, and are included in the tile's accessible name. Home never reads or writes game progress itself.
- Untouched Solve sends just the selected puzzle. When the position differs from the starting logo, Solve sends the **pre-animation** position too. The finish is visual, can be skipped with a second tap and respects reduced motion. Never overwrite a player's saved cube during navigation.
- The cube is a 54 or 24 character row-major string in URFDLB face order, using face letters. U/R/F/D/L/B correspond to yellow/orange/green/white/red/blue. Preserve that physical hold. Normalise the 3×3 against current centres for slice turns before using the solver. Do not feed these letters directly into the old solver colour mapping.
- Supply `host.language()` or a language string. Optional `host.text('home.…')` can override the five draft translations. Language review and physical device testing remain open.
- Home stores the selected puzzle and separate validated move histories under `csp.home.v1.*` in localStorage. Supply `host.storage` for a different storage adapter. The 4,096-turn limit allows undo and reset. Other app data stays separate.

## Catalogue and offline assets

Edit design/tiles.json for row order, heights, puzzle membership and artwork keys. Both menus and tiles use the filtered catalogue. Availability is decided by the host. The two original daily challenges use the Par Five labels. The extra single dailies are omitted.

For offline integration include mount.mjs, mount.css, catalog.mjs, words.mjs, puzzles.mjs, cubes.mjs, stickers.mjs, design/tiles.json, brand/wordmark.svg, brand/logo-horizontal.svg and fonts/poppins-{400,700}.woff2. Retain fonts/OFL.txt. See [brand](brand/README.md) for app icon exports. Serve modules and JSON with their proper MIME types. This module uses JSON import attributes. Check support on target devices and preserve the existing front screen if loading fails.

## Checks

From home-dynamic on a checkout with ../cube-check.js, run the following with modern Node, supplying the matching app's two/model.mjs for independent pocket cube checks.

```sh
node catalog.test.mjs
node test.mjs ../two/model.mjs
node mount.test.mjs ../two/model.mjs
```

Serve mount.test.html over HTTP for the simulated host, puzzle switching, menu, restore, animation cancellation and language/width checks. The fixture uses in-memory storage. It does not exercise the production router, camera or offline installation. Test the combined build separately before release.
