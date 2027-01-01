# Mosaic feasibility: 2×2 cubes and Pyraminx

Design evidence for #103. No production routes, drawing dimensions, saves or records are changed by this proposal.

## 2×2: recommend implementation in a later increment

Every ordered four-sticker target using the six real cube colours is physically attainable. There are 6⁴ = **1,296**.

The exhaustive breadth-first test (`node docs/two-mosaic-feasibility.mjs`) uses the project's actual 2×2 turn model. Holding a corner fixed permits U/R/F turns; an opposite face turn differs from one of these by a whole-cube regrip. The six faces and all four visible rotations are considered for each reached position. First occurrence gives the shortest move count under the mosaic's free-hold convention. Every recorded route is replayed on the actual model.

| Exact minimum moves | New ordered face patterns |
| ---: | ---: |
| 0 | 6 |
| 1 | 60 |
| 2 | 312 |
| 3 | 798 |
| 4 | 120 |
| Total | 1,296 |

The maximum **minimum** is four turns. A lookup of 1,296 exact witnesses is enough; do not reuse the 3×3 face difficulty/score scale or claim a fifth exact face level. This bound assumes that choosing and rotating the exposed face is free, as when physically placing a cube in a mosaic.

| Artwork dimensions | Exact 2×2 tiling? | Physical cubes |
| --- | --- | ---: |
| 3 × 3 | No | — |
| 9 × 9 | No | — |
| 18 × 18 | Yes | 9 × 9 = 81 |
| 30 × 30 | Yes | 15 × 15 = 225 |

If keeping the existing **1 / 9 / 36 / 100 puzzle-size progression** is more important than retaining the exact raster, the corresponding 2×2 pictures are instead 2 × 2, 6 × 6, 12 × 12 and 20 × 20. Recreate/resample artwork explicitly; do not overwrite the original 3×3 designs or records. Alternatively, a 9 × 9 raster can be padded to 10 × 10 (25 cubes), or intentionally cropped to 8 × 8 (16 cubes); neither is an exact preservation of the original mosaic layout.

**Implementation recommendation:** retain the six colours, make a separate 2×2 mosaic/drawing save and backup namespace, show exact four-turn maximum guidance, and start with the existing compatible 18 × 18 images or puzzle-count-preserving 6 × 6 / 12 × 12 generated art. A 225-cube 30 × 30 picture may be a substantial real-cube project; test performance and real-world playability before making it a default. Existing drawings, streaks and records must remain unchanged.

## Pyraminx: recommend a feasibility preview only

A single Pyraminx face has nine triangular stickers and four colours. The target is ordered (rotating it changes the image unless the whole tile is rotated into the corresponding position).

The actual geometric model has three pairs of vertex stickers on a face: the point and axial centre at each vertex. Each pair can only use the three colours of that vertex; it excludes the opposite face's colour. The three vertices have distinct excluded colours. The three remaining edge stickers can each take any of the four colours: distinct physical edge cubies can be selected, and the three hidden edge positions can fix permutation and flip parity. These are constraints on a complete physical puzzle, not just on the pictured face.

All 12 proper tetrahedral holds (four faces × three in-plane rotations) are considered. A reflection is not a physical rotation.

| Ordered nine-sticker patterns | Count | Share |
| --- | ---: | ---: |
| All possible four-colour patterns | 262,144 | 100% |
| Attainable on one fixed face/hold | 46,656 | 17.80% |
| Attainable with a free face/hold | 252,928 | 96.48% |
| Impossible even with a free hold | 9,216 | 3.52% |

The exhaustive proof constructs a complete 36-sticker witness for **every** attainable target, checks it with the actual project's `inspect`, and checks reachability in the exact solver's full coordinate table. The `--full` option also runs and replays the optimal solver for all 252,928 witnesses. All 9,216 impossible patterns have a feasible pattern at exactly one sticker change (no zero-change solution, one-change witness). For example, if each vertex's tip is blue and each axial centre yellow, the three pairs all use both blue and yellow; only red and green remain as possible excluded colours, but three distinct excluded colours are required.

### Original sample (not a production design)

![64-tile triangular mosaic: requested landscape compared with legal approximation](pyraminx-mosaic-sample.svg)

The sample uses 64 physical Pyraminx faces (8 subdivisions along an edge), each split into nine real-size triangles: 576 stickers. The requested original geometric landscape has one impossible tile. One sticker correction is sufficient; it is marked by a ring. Every selected legal face has a complete state and actual solver replay.

A later editor could show a feasibility result per tile, preview the nearest legal pattern, outline corrections and let the player choose whether to accept them. Do **not** silently alter artwork or assign the nearest legal colour as if it were exact. In a real mosaic the triangular pieces would have to be arranged alternating up/down with a freely chosen face. Physical tabletop packing, viewing angle, accessibility, score difficulty, input gestures and performance have not yet been tested on hardware.

**Recommendation:** keep Pyraminx mosaics and Draw as a design experiment, not a production feature in this overnight release. The four-colour triangular renderer and legal pattern correction are feasible, but the result is a different artwork format and needs Stewart's judgement and physical testing. Do not modify the existing 3×3 or future 2×2 galleries to fit it.

## Reproduce

```sh
node docs/two-mosaic-feasibility.mjs
node docs/pyraminx-mosaic-feasibility.mjs --full
# Regenerate the illustrative SVG:
node docs/pyraminx-mosaic-feasibility.mjs --generate
```

The sample is programmatic mathematical artwork, not a source image or a production tile. The proof and example use the app's actual models at the agreed integration snapshot `47f7a0feb3ae765c8c1210e4c1fe2460ccc75afb`.
