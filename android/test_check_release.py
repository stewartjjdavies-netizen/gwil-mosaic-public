"""Tests for check_release.py, on made-up bundles: python3 -B test_check_release.py [a real .aab]"""
from pathlib import Path
import sys
import tempfile
import zipfile

sys.path.insert(0, str(Path(__file__).resolve().parent))
from check_release import APP, GAME, check, elements, fresh, numbers  # noqa: E402


def number(n):
    out = b''
    while n > 127:
        out += bytes([n & 127 | 128])
        n >>= 7
    return out + bytes([n])


def field(n, data):
    return number(n << 3 | 2) + number(len(data)) + data


def element(name, attributes=None, children=()):
    body = field(3, name.encode())
    for k, v in (attributes or {}).items():
        body += field(4, field(2, k.encode()) + field(3, v.encode()))
    return field(1, body + b''.join(field(5, c) for c in children))


def manifest(app=APP, code=None, name=None, asks=('VIBRATE', 'CAMERA'), **application):
    want = numbers()
    return element('manifest', {'package': app, 'versionCode': code or want[0], 'versionName': name or want[1]},
                   [element('uses-permission', {'name': 'android.permission.' + a}) for a in asks] + [element('application', application)])


with tempfile.TemporaryDirectory() as folder:
    game = fresh(folder)
    # The big table is stored, not squeezed, so each made-up bundle is quick to write.
    made = Path(folder)/'made.aab'

    def found(files=None, more=(), **settings):
        with zipfile.ZipFile(made, 'w') as z:
            for name, data in (game if files is None else files).items():
                z.writestr(GAME + name, data)
            for name in more:
                z.writestr(name, b'x')
            z.writestr('base/manifest/AndroidManifest.xml', manifest(**settings))
        return check(made, game)

    def without(name):
        return {k: v for k, v in game.items() if k != name}

    assert found() == [], found()
    for name in game:
        assert found(without(name)) == [f'{name} is missing'], name
    for name in ('android.js', 'solver/table.bin', 'privacy.html', 'learn.js', 'solver/worker.js'):
        assert name in game, name + ' belongs in the app'
        assert found({**game, name: game[name][:-1] + b'?'}) == [f'{name} is not the version in this folder']
    assert found({**game, 'notes.txt': b'x'}) == ['notes.txt should not be there']
    code, shown = numbers()
    old = str(int(code) - 1)
    assert found(code=old) == [f'The version number is {old}. This folder makes {code}']
    assert found(name='1') == [f'It calls itself version 1. This folder makes {shown}']
    assert found(app=APP + '.test') == [f'The app ID is {APP}.test, not {APP}']
    assert found(debuggable='true') == ['This is a debug build'] and found(debuggable='false') == []
    assert 'INTERNET' in found(asks=('VIBRATE', 'CAMERA', 'INTERNET'))[0] and len(found(asks=('VIBRATE',))) == 1
    assert found(more=['base/root/upload.jks']) == ["Key files inside the app: ['base/root/upload.jks']"]
    print(f'Made-up bundles: all right, with each of the {len(game)} game files left out in turn')
    if len(sys.argv) > 1:
        with zipfile.ZipFile(sys.argv[1]) as z:
            top = next(elements(z.read('base/manifest/AndroidManifest.xml')))
        print('A real bundle says', top[0], {k: v for k, v in top[1].items() if k in ('package', 'versionCode', 'versionName')}, check(sys.argv[1], game) or 'and has no problems')
