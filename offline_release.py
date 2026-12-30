"""Check the offline release, or prepare it once just before merging."""
import argparse
import base64
import hashlib
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parent
# The solver's 30 MB table is not here. solver/worker.js keeps its own copy once someone asks for it.
FILES = ('index.html', 'library.js', 'quest.js', 'palette.js', 'learn.js', 'cube-check.js', 'solve.js', 'shortest.js', 'solver/complete.js',
         'face-scan.js', 'tracker.js', 'corner.js', 'race.js',
         'solver/worker.js', 'solver/setup.js', 'solver/min2phase.js', 'solver/exact.wasm',
         'two/pocket.mjs', 'two/model.mjs', 'two/input.mjs', 'two/saves.mjs', 'two/solver.mjs', 'two/worker.mjs')


VERSION = re.compile(r"(?<=const version = 'v)\d+(?=';)")
# The number shown in About & privacy. It's part of the page, so an old copy still says what it is.
SHOWN = re.compile(r'(?<=id="buildNumber">v)\d+(?=<)')


def number(pattern, source, what):
    found = pattern.findall(source)
    if len(found) != 1:
        raise ValueError(f'Expected one {what}')
    return int(found[0])


def render(root, bump=False):
    source = (root/'sw.js').read_text(encoding='utf-8')
    version = number(VERSION, source, 'cache version')
    # Bytes, so that nothing else in the page changes.
    page = (root/'index.html').read_bytes().decode('utf-8')
    shown = number(SHOWN, page, 'release number in About')
    if bump:
        version += 1
        source = VERSION.sub(str(version), source)
        # Before the integrity values below are worked out from it.
        (root/'index.html').write_bytes(SHOWN.sub(str(version), page).encode('utf-8'))
    elif shown != version:
        raise SystemExit(f'About says v{shown} but the offline copy is v{version}. Run python3 offline_release.py --prepare before merging.')
    before, rest = source.split('// BEGIN generated release\n')
    _, after = rest.split('// END generated release')
    lines = ['// BEGIN generated release', 'const integrity = {']
    for file in FILES:
        data = (root/file).read_bytes()
        if not data:
            raise ValueError(f'Empty file: {file}')
        digest = base64.b64encode(hashlib.sha256(data).digest()).decode()
        lines.append(f"  '{file}': 'sha256-{digest}',")
    return before + '\n'.join(lines) + '\n};\n// END generated release' + after


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--prepare', action='store_true',
                        help='increment the release number, show it in About and refresh the file integrity values')
    args = parser.parse_args()
    worker = ROOT/'sw.js'
    expected = render(ROOT, args.prepare)
    if args.prepare:
        worker.write_text(expected, encoding='utf-8')
        print('Prepared sw.js and the number in index.html. Include both in the release commit.')
    elif worker.read_text(encoding='utf-8') != expected:
        raise SystemExit('Stale offline release. Run python3 offline_release.py --prepare before merging.')
    else:
        print('Offline release matches all the game files.')
