"""Copy the web game into the Android app. Stops if a line it has to adapt is no longer there."""
from pathlib import Path
import re
import shutil
import sys

ROOT = Path(__file__).resolve().parents[1]
FILES = ('index.html', 'quest.js', 'palette.js', 'learn.js', 'library.js', 'cube-check.js', 'solve.js', 'shortest.js', 'face-scan.js',
         'tracker.js', 'corner.js', 'race.js', 'privacy.html', 'studio.webmanifest',
         'quest-180.png', 'quest-192.png', 'quest-512.png', 'quest-maskable.png')
SITE = 'https://stewartjjdavies-netizen.github.io/gwil-mosaic-public/'


def adapt(html):
    lines = html.split('\n')
    hosts = [i for i, line in enumerate(lines) if line.startswith("const host=location.protocol==='https:'?")]
    if len(hosts) != 1 or not lines[hosts[0]].endswith("'" + SITE + "';"):
        raise SystemExit('The line that sets the address for shared links has changed. Update copy_game.py.')
    # Shared links must open for people who don't have the app.
    lines[hosts[0]] = "const host='" + SITE + "';"
    html = '\n'.join(lines)
    if html.count('<head>') != 1:
        raise SystemExit('Expected one <head>')
    return html.replace('<head>', '<head><script src="android.js"></script>')


if __name__ == '__main__':
    out = Path(sys.argv[1])
    if out.exists():
        shutil.rmtree(out)
    out.mkdir(parents=True)
    for name in FILES:
        shutil.copy(ROOT/name, out/name)
    if (ROOT/'solver'/'worker.js').exists():
        if not (ROOT/'solver'/'table.bin').exists():
            raise SystemExit('solver/table.bin is missing. See solver/README.md.')
        shutil.copytree(ROOT/'solver', out/'solver', ignore=shutil.ignore_patterns('*.c', '*.sh', '*.mjs', '*.md', '.gitignore', 'trial.html'))
    # Everything the web game keeps for offline use belongs in the app as well, whatever folder it's in.
    listed = re.search(r'^FILES = \((.*?)\)', (ROOT/'offline_release.py').read_text(encoding='utf-8'), re.S | re.M)
    for name in re.findall(r"'([^']+)'", listed[1]):
        if not (out/name).exists():
            (out/name).parent.mkdir(parents=True, exist_ok=True)
            shutil.copy(ROOT/name, out/name)
    (out/'index.html').write_text(adapt((ROOT/'index.html').read_text(encoding='utf-8')), encoding='utf-8')
    shutil.copy(Path(__file__).with_name('android.js'), out/'android.js')
