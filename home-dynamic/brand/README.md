# Cube Solve Play artwork

These files reproduce the approved orange Home reference with vector lettering, rounded stickers and the blue and orange dots. The SVGs need no installed fonts or linked resources. Use the logos on white. Keep the blue sticker at top centre on the green face.

![Cube Solve Play horizontal logo](logo-horizontal.svg)

| Use | Source | Ready to use |
|---|---|---|
| Square icon, full height | [icon.svg](icon.svg) | [192](icon-192.png) · [512](icon-512.png) · [1024](icon-1024.png) |
| PWA maskable and Apple touch, white background | [icon-maskable.svg](icon-maskable.svg) | [512](icon-maskable-512.png) · [180](icon-180.png) |
| Adaptive Android foreground over white | [android-foreground.svg](android-foreground.svg) | [432](android-foreground-432.png) |
| Header | [wordmark.svg](wordmark.svg) | Blue dot then orange dot |
| Logo beside text | [logo-horizontal.svg](logo-horizontal.svg) | [1600 wide](logo-horizontal-1600.png) |
| Logo over text | [logo-stacked.svg](logo-stacked.svg) | [1600 wide](logo-stacked-1600.png) |

Use the opaque maskable file for the web manifest. The transparent Android foreground has its own larger inset. Place it over a solid white layer without a second inset. Neither needs pre-rounded corners.

For the host integration, map the 180, 192, 512 and maskable exports to the existing quest-180.png, quest-192.png, quest-512.png and quest-maskable.png roles. Update the icon test's artwork source when adopting these files. The current test regenerates from the old inline header. Keep app ID, origin and saved data unchanged. No live assets or cache changes are included here.
