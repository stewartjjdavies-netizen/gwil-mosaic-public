"""Check the file for Google Play before it is uploaded: python3 -B check_release.py [app-release.aab]"""
from pathlib import Path
import re
import subprocess
import sys
import zipfile

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent
sys.path.insert(0, str(HERE))
from copy_game import adapt  # noqa: E402

bundle = Path(sys.argv[1]) if len(sys.argv) > 1 else HERE/'app/build/outputs/bundle/release/app-release.aab'
problems = []


def expect(ok, problem):
    if not ok:
        problems.append(problem)


with zipfile.ZipFile(bundle) as z:
    names = set(z.namelist())
    # Every file is the one in this checkout, not one left over from an earlier build.
    inside = {n.removeprefix('base/assets/game/') for n in names if n.startswith('base/assets/game/')}
    listed = re.search(r'^FILES = \((.*?)\)', (ROOT/'offline_release.py').read_text(encoding='utf-8'), re.S | re.M)
    for name in re.findall(r"'([^']+)'", listed[1]):
        expect(name in inside, f'{name} is missing')
    for name in sorted(inside):
        got = z.read('base/assets/game/' + name)
        if name == 'index.html':
            want = adapt((ROOT/name).read_text(encoding='utf-8')).encode()
        elif name == 'android.js':
            want = (HERE/name).read_bytes()
        else:
            want = (ROOT/name).read_bytes() if (ROOT/name).exists() else None
        expect(got == want, f'{name} is not the version in this folder')
    manifest = z.read('base/manifest/AndroidManifest.xml')
    expect(b'com.gwilscube.app' in manifest, 'The app ID is not com.gwilscube.app')
    # Only what the app asks for. Libraries also name permissions that others need to reach them.
    asked = {m.decode() for m in re.findall(rb'uses-permission\W.*?([a-zA-Z][\w.]*\.[A-Z_]{4,})', manifest, re.S)}
    allowed = {'android.permission.VIBRATE', 'android.permission.CAMERA', 'com.gwilscube.app.DYNAMIC_RECEIVER_NOT_EXPORTED_PERMISSION'}
    expect(asked <= allowed and 'android.permission.CAMERA' in asked, f'It asks for {sorted(asked)}')
    # A debuggable app is refused by Google. The word appears in the manifest only when it is set.
    expect(b'debuggable' not in manifest, 'This is a debug build')
    leaked = [n for n in names if re.search(r'\.(jks|keystore|p12|pem|env)$', n)]
    expect(not leaked, f'Key files inside the app: {leaked}')

signed = subprocess.run(['jarsigner', '-verify', '-verbose:summary', '-certs', str(bundle)], capture_output=True, text=True).stdout
if 'jar is unsigned' in signed or 'jar verified' not in signed:
    problems.append('Not signed yet. Set the upload key and build again')
else:
    owner = re.search(r'X\.509, (.+)', signed)
    print('Signed by', owner[1].strip() if owner else 'an unknown key')
    expect('Android Debug' not in signed, 'Signed with the debug key')

game = re.search(r"const version = 'v(\d+)'", (ROOT/'sw.js').read_text(encoding='utf-8'))[1]
print(f'Game v{game}, {len(inside)} game files, {bundle.stat().st_size/1e6:.1f} MB')
for p in problems:
    print('PROBLEM:', p)
sys.exit(bool(problems))
