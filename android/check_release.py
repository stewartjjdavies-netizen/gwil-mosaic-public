"""Check the file for Google Play before it is uploaded: python3 -B check_release.py [app-release.aab]"""
from pathlib import Path
import re
import subprocess
import sys
import tempfile
import zipfile

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent
APP = 'com.gwilscube.app'
GAME = 'base/assets/game/'


def numbers():
    """The two version numbers this folder would build, worked out as app/build.gradle does it."""
    game = int(re.search(r"const version = 'v(\d+)'", (ROOT/'sw.js').read_text(encoding='utf-8'))[1])
    again = int(re.search(r'^def again = (\d+)$', (HERE/'app/build.gradle').read_text(encoding='utf-8'), re.M)[1])
    return str(game*100 + again), f'{game}.{again}' if again else str(game)


def fresh(folder):
    """The game's files as the app should have them, copied again from this folder."""
    out = Path(folder)/'game'
    subprocess.run([sys.executable, '-B', str(HERE/'copy_game.py'), str(out)], check=True)
    return {p.relative_to(out).as_posix(): p.read_bytes() for p in out.rglob('*') if p.is_file()}


def fields(data):
    """The numbered fields of a protocol buffer, which is how a bundle stores its manifest."""
    at = 0

    def number():
        nonlocal at
        value = shift = 0
        while True:
            byte = data[at]
            at += 1
            value |= (byte & 127) << shift
            shift += 7
            if byte < 128:
                return value
    while at < len(data):
        key = number()
        kind = key & 7
        if kind == 0:
            value = number()
        else:
            size = number() if kind == 2 else {1: 8, 5: 4}[kind]
            value = data[at:at+size]
            at += size
        yield key >> 3, value


def elements(node):
    """Every element in the manifest, as (name, attributes). The first is <manifest> itself."""
    for field, body in fields(node):
        if field != 1:
            continue
        parts = list(fields(body))
        attributes = {}
        for n, value in parts:
            if n == 4:
                a = {k: v for k, v in fields(value) if k in (2, 3)}
                attributes[a.get(2, b'').decode()] = a.get(3, b'').decode()
        yield next((v.decode() for n, v in parts if n == 3), ''), attributes
        for n, value in parts:
            if n == 5:
                yield from elements(value)


def check(bundle, want):
    """What is wrong with the contents, whoever signed it. `want` comes from fresh()."""
    problems = []

    def expect(ok, problem):
        if not ok:
            problems.append(problem)

    with zipfile.ZipFile(bundle) as z:
        names = z.namelist()
        inside = {n.removeprefix(GAME) for n in names if n.startswith(GAME) and not n.endswith('/')}
        for name in sorted(want.keys() - inside):
            expect(False, f'{name} is missing')
        for name in sorted(inside - want.keys()):
            expect(False, f'{name} should not be there')
        for name in sorted(inside & want.keys()):
            expect(z.read(GAME + name) == want[name], f'{name} is not the version in this folder')
        everything = list(elements(z.read('base/manifest/AndroidManifest.xml')))
    top, application = everything[0][1], next((a for n, a in everything if n == 'application'), {})
    code, shown = numbers()
    expect(top.get('package') == APP, f'The app ID is {top.get("package")}, not {APP}')
    expect(top.get('versionCode') == code, f'The version number is {top.get("versionCode")}. This folder makes {code}')
    expect(top.get('versionName') == shown, f'It calls itself version {top.get("versionName")}. This folder makes {shown}')
    # Only what the app asks for. The last one is private to the app, and added by a library.
    asked = {a.get('name') for n, a in everything if n.startswith('uses-permission')}
    allowed = {'android.permission.VIBRATE', 'android.permission.CAMERA', APP + '.DYNAMIC_RECEIVER_NOT_EXPORTED_PERMISSION'}
    expect(asked <= allowed and 'android.permission.CAMERA' in asked, f'It asks for {sorted(asked)}')
    expect(application.get('debuggable') != 'true', 'This is a debug build')
    leaked = [n for n in names if re.search(r'\.(jks|keystore|p12|pem|env)$', n)]
    expect(not leaked, f'Key files inside the app: {leaked}')
    return problems


def signature(bundle):
    """Who signed it, and what is wrong with that."""
    said = subprocess.run(['jarsigner', '-verify', '-verbose:summary', '-certs', str(bundle)], capture_output=True, text=True).stdout
    if 'jar is unsigned' in said or 'jar verified' not in said:
        return None, ['Not signed yet. Set the upload key and build again']
    owner = re.search(r'X\.509, (.+)', said)
    return owner[1].strip() if owner else 'an unknown key', ['Signed with the debug key'] if 'Android Debug' in said else []


if __name__ == '__main__':
    bundle = Path(sys.argv[1]) if len(sys.argv) > 1 else HERE/'app/build/outputs/bundle/release/app-release.aab'
    if not bundle.exists():
        sys.exit(f'PROBLEM: {bundle} is not there. Build it first.')
    with tempfile.TemporaryDirectory() as folder:
        want = fresh(folder)
    owner, problems = signature(bundle)
    problems = check(bundle, want) + problems
    if owner:
        print('Signed by', owner)
    code, shown = numbers()
    print(f'Expected version {shown} ({code}), {len(want)} game files. The file is {bundle.stat().st_size/1e6:.1f} MB')
    for p in problems:
        print('PROBLEM:', p)
    sys.exit(bool(problems))
