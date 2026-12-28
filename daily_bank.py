"""Check the actual Daily Five pools against an independent search through depth 8."""
from array import array
from collections import Counter
from pathlib import Path
import subprocess
import tempfile

from challenges import (COLOURS, ROOT, TOKENS, fingerprint, front, moves,
                        read_bank, replay, require, rotations, score, start)

LEVELS = [{1: 20}, {2: 266}, {3: 365, 4: 365, 5: 365},
          {6: 550, 7: 550}, {8: 365, 9: 16}]


def distances():
    inputs = [COLOURS.index(c) for c in start] + front[:4] + front[5:]
    for perm in moves.values():
        inputs.extend(perm)
    with tempfile.TemporaryDirectory() as tmp:
        exe = Path(tmp) / 'faces'
        subprocess.run(['g++', '-O3', '-std=c++17', ROOT/'faces.cpp', '-o', exe], check=True)
        raw = subprocess.check_output([exe], input=' '.join(map(str, inputs)).encode())
    paths = array('Q', raw)
    require(len(paths) == 6**8, 'Incomplete search table')
    # Five bits per turn. Zero marks both the solved face and unvisited faces.
    return bytes((p.bit_length()+4)//5 for p in paths)


def index(face):
    n = 0
    for c in face[:4] + face[5:]:
        n = n*6 + COLOURS.index(c)
    return n


def audit(pools, table):
    require(len(pools) == len(LEVELS), 'Expected five Daily pools')
    seen = set()
    for level, (pool, expected) in enumerate(zip(pools, LEVELS), 1):
        counts = Counter()
        for i, code in enumerate(pool.split(' '), 1):
            label = f'Daily level {level} #{i} ({code})'
            require(code and all('A' <= c <= 'U' for c in code), f'{label}: invalid code')
            path = [TOKENS[ord(c)-65] for c in code]
            cost = score(path, label)
            # The app derives the target from this route, then relabels colours
            # for the day's centre. A bijective relabelling preserves distances.
            face = replay(path)
            require(face != 'G'*9 and face not in seen, f'{label}: solved or duplicate {face}')
            seen.add(face)
            # All four front rotations count. A missing depth-8 entry gives a
            # lower bound of nine, established exactly by a nine-turn witness.
            minimum = min(table[index(view)] or 9 for view in rotations(face))
            require(cost == minimum, f'{label}: {cost} moves, minimum {minimum}')
            counts[cost] += 1
        require(counts == expected, f'Daily level {level}: unexpected counts {counts}')
    # Calendar offsets must remain stable for the history and crown checks.
    require(fingerprint(pools) == '253f6749dc5845c4bfe650b8ed7fdadfdae1036bc048baf216b44838fb4533ce',
            'Daily schedule changed. Review compatibility with recorded days.')
    hardest = [s for s in pools[-1].split() if len(s.rstrip('STU')) == 9]
    require(sorted(read_bank('hardCodes')) == sorted(hardest),
            'The custom solver and Daily nine-turn witnesses differ')
    print(f'{len(seen)} distinct Daily targets, level distributions and minimum moves verified.')


if __name__ == '__main__':
    audit(read_bank('dailyCodes'), distances())
