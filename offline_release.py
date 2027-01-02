"""Check the offline release, or prepare it once just before merging."""
import argparse
import base64
import hashlib
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parent
# The solver's 30 MB table is not here. solver/worker.js keeps its own copy once someone asks for it.
FILES = ('index.html', 'library.js', 'wca-speed-catalogue.js', 'quest.js', 'palette.js', 'learn.js', 'learn-words.js', 'cube-check.js', 'solve.js', 'enter.js', 'shortest.js', 'solver/complete.js',
         'face-scan.js', 'race.js', 'coach.js', 'replay.js', 'games/slider-visibility.js', 'games/triangle-slider-core.js', 'games/triangle-slider.js', 'coach-small.js', 'coach-methods.mjs', 'coach-last-layer.mjs', 'games/pocket-model.js', 'games/plot-twist-two-bank.js', 'games/plot-twist-pyraminx-bank.js', 'games/plot-twist-bank.js', 'games/plot-twist.js', 'night-colours.js', 'night.js', 'games/timer.js', 'two-ortega-cases.js', 'last-layer-cases.js', 'games/cases.js', 'scramble-names.js', 'scramble-share.js', 'solve-log.js', 'my-times.js', 'my-stats.js', 'history/attempts.mjs', 'games/solve-a-cube-bank.js', 'games/solve-a-pyraminx-bank.js', 'games/solve-a-cube.js', 'games/par-five-banks.js', 'games/par-five.js', 'games/race.js', 'games/rate-me.js', 'games/mosaic-two.js', 'games/mosaic-pyraminx.js', 'games/mosaic-pyraminx-faces.mjs', 'games/draw-two.js', 'games/chameleon-bank.js', 'games/chameleon-two-bank.js', 'games/chameleon.js', 'games/cube-slider-core.js', 'games/cube-slider.js', 'games/memory-cube-two-bank.js', 'games/memory-cube-pyraminx-bank.js', 'games/memory-cube-bank.js', 'games/memory-cube.js', 'games/blindfolded.js', 'games/blind-spot-two-math.js', 'games/blind-spot-two-bank.js', 'games/blind-spot-pyraminx-math.js', 'games/blind-spot-pyraminx-bank.js', 'games/blind-spot-math.js', 'games/blind-spot-bank.js', 'games/blind-spot.js', 'games/unfolded-pyraminx-model.js', 'games/unfolded-pyraminx.js', 'games/unfolded.js', 'games/unfolded-levels.js', 'pyraminx/net.mjs', 'games/pyraminx.js', 'pyraminx/saved.js', 'pyraminx/model.mjs', 'pyraminx/board.mjs', 'pyraminx/solver.mjs', 'pyraminx/early-lesson.mjs', 'pyraminx/edge-lesson.mjs', 'pyraminx/last-edge-cases.mjs', 'pyraminx/input.mjs', 'pyraminx/playback.mjs', 'pyraminx/scan.mjs', 'pyraminx/scan-guide.mjs', 'pyraminx/last-face.mjs', 'pyraminx/worker.mjs', 'home-dynamic/pyraminx.mjs', 'games/starters.js', 'games/one-face-small.js',
         'solver/worker.js', 'solver/setup.js', 'solver/min2phase.js', 'solver/exact.wasm',
         'cube-art.mjs', 'two/advice.js', 'two/pocket.mjs', 'two/shelf.mjs', 'two/model.mjs', 'two/input.mjs', 'two/saves.mjs', 'two/solver.mjs', 'two/worker.mjs',
         'home-dynamic/mount.mjs', 'home-dynamic/layout.mjs', 'home-dynamic/secret.mjs', 'home-dynamic/spin.mjs', 'home-dynamic/mount.css', 'home-dynamic/catalog.mjs', 'home-dynamic/words.mjs', 'home-dynamic/puzzles.mjs',
         'home-dynamic/cubes.mjs', 'home-dynamic/stickers.mjs', 'home-dynamic/design/tiles.json', 'home-dynamic/brand/wordmark.svg', 'home-dynamic/brand/wordmark-light.svg',
         'home-dynamic/brand/logo-horizontal.svg', 'home-dynamic/fonts/poppins-400.woff2', 'home-dynamic/fonts/poppins-700.woff2')


# One number, written the same way in both places: digits only, with no zero in front.
VERSION = re.compile(r"(?<=const version = 'v)[^']*(?=';)")
# The number shown in About & privacy. It's part of the page, so an old copy still says what it is.
SHOWN = re.compile(r'(?<=id="buildNumber">v)[^<]*(?=<)')


def number(pattern, source, what):
    found = pattern.findall(source)
    if len(found) != 1 or not re.fullmatch('[1-9][0-9]*', found[0]):
        raise ValueError(f'Expected one {what}, such as 80. Found {found}')
    return int(found[0])


def render(root, bump=False):
    """The worker and the page as they should be. Nothing is written here, so a failure changes nothing."""
    source = (root/'sw.js').read_text(encoding='utf-8')
    version = number(VERSION, source, 'cache version')
    # Bytes, so that nothing else in the page changes.
    page = (root/'index.html').read_bytes()
    shown = number(SHOWN, page.decode('utf-8'), 'release number in About')
    if bump:
        version += 1
        source = VERSION.sub(str(version), source)
        page = SHOWN.sub(str(version), page.decode('utf-8')).encode('utf-8')
    elif shown != version:
        raise SystemExit(f'About says v{shown} but the offline copy is v{version}. Run python3 offline_release.py --prepare before merging.')
    before, rest = source.split('// BEGIN generated release\n')
    _, after = rest.split('// END generated release')
    lines = ['// BEGIN generated release', 'const integrity = {']
    for file in FILES:
        data = page if file == 'index.html' else (root/file).read_bytes()
        if not data:
            raise ValueError(f'Empty file: {file}')
        digest = base64.b64encode(hashlib.sha256(data).digest()).decode()
        lines.append(f"  '{file}': 'sha256-{digest}',")
    return before + '\n'.join(lines) + '\n};\n// END generated release' + after, page


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--prepare', action='store_true',
                        help='increment the release number, show it in About and refresh the file integrity values')
    args = parser.parse_args()
    worker = ROOT/'sw.js'
    expected, page = render(ROOT, args.prepare)
    if args.prepare:
        (ROOT/'index.html').write_bytes(page)
        worker.write_text(expected, encoding='utf-8')
        print('Prepared sw.js and the number in index.html. Include both in the release commit.')
    elif worker.read_text(encoding='utf-8') != expected:
        raise SystemExit('Stale offline release. Run python3 offline_release.py --prepare before merging.')
    else:
        print('Offline release matches all the game files.')
