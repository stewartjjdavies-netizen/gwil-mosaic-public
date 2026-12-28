"""Audit the shipped single-cube bank without regenerating or reordering it."""
from collections import Counter
from hashlib import sha256
from itertools import product
from pathlib import Path
import json
import re

ROOT = Path(__file__).resolve().parent
COLOURS = 'ROWYGB'
# Right, left, up, down, front and back for each possible starting centre.
FRAMES = dict(G='ROWYGB', B='ORWYBG', R='BGWYRO', O='GBWYOR', W='ROBGWY', Y='ROGBYW')
POINTS = [p for p in product(range(-2, 3), repeat=3) if sum(abs(x) == 2 for x in p) == 1]
start = ''.join(COLOURS[next(i*2 + int(n < 0) for i, n in enumerate(p) if abs(n) == 2)]
                for p in POINTS)
front = [POINTS.index((x, y, 2)) for y in (1, 0, -1) for x in (-1, 0, 1)]


def require(condition, message):
    if not condition:
        raise ValueError(message)


def permutation(axis, sign):
    # Map destination sticker to its source on a clockwise turn.
    def source(p):
        if p[axis] * sign < 1:
            return p
        a, b = (axis + 1) % 3, (axis + 2) % 3
        t = list(p)
        t[a], t[b] = -sign * p[b], sign * p[a]
        return tuple(t)
    return [POINTS.index(source(p)) for p in POINTS]


moves = {}
for side, name in enumerate('RLUDFB'):
    quarter = permutation(side // 2, 1 if side % 2 == 0 else -1)
    perm = list(range(54))
    for suffix in ('', '2', "'"):
        perm = [quarter[j] for j in perm]
        moves[name + suffix] = perm

# Rotation about the front axis is free. A route can end in a z rotation.
TOKENS = [*moves, 'z', 'z2', "z'"]


def rotations(face):
    for _ in range(4):
        yield face
        face = ''.join(face[k] for k in (6, 3, 0, 7, 4, 1, 8, 5, 2))


def replay(path):
    state = start
    for move in path:
        if move not in moves:
            break
        state = ''.join(state[i] for i in moves[move])
    face = ''.join(state[i] for i in front)
    if path and path[-1] in TOKENS[18:]:
        return list(rotations(face))[TOKENS.index(path[-1]) - 17]
    return face


def score(path, label):
    require(isinstance(path, list) and path and all(m in moves for m in path[:-1])
            and path[-1] in TOKENS, f'{label}: invalid turn sequence {path!r}')
    return sum(m in moves for m in path)


def read_bank(name):
    src = (ROOT / 'quest.js').read_text(encoding='utf-8')
    match = re.search(r'const\s+' + name + r'\s*=\s*', src)
    require(match, f'{name} missing from quest.js')
    return json.JSONDecoder().raw_decode(src, match.end())[0]


def fingerprint(value):
    return sha256(json.dumps(value, separators=(',', ':')).encode()).hexdigest()


def short_distances():
    # Five is the largest single-cube cost. A witness plus exhaustive search
    # through four is sufficient. Consecutive turns on one face collapse.
    best = {}
    def visit(state, depth, last):
        face = ''.join(state[i] for i in front)
        if depth < best.get(face, 5):
            best[face] = depth
        if depth < 4:
            for move, perm in moves.items():
                if move[0] != last:
                    visit(''.join(state[i] for i in perm), depth+1, move[0])
    visit(start, 0, None)
    return best


def audit(bank):
    best = short_distances()
    seen, counts = set(), Counter()
    for i, (face, path) in enumerate(bank, 1):
        label = f'Single cube #{i}'
        require(len(face) == 9 and set(face) <= set(COLOURS), f'{label}: invalid face')
        require(face not in seen, f'{label}: duplicate {face}')
        seen.add(face)
        cost = score(path, label)
        standard = face.translate(str.maketrans(FRAMES[face[4]], COLOURS))
        require(replay(path) == standard, f'{label}: route misses {face}')
        minimum = min(best.get(view, 5) for view in rotations(standard))
        require(cost == minimum, f'{label}: {cost} moves, minimum {minimum}')
        counts[cost] += 1
    require(counts == {1: 30, 2: 42, 3: 43, 4: 43, 5: 42}, f'Unexpected counts: {counts}')
    # Records use the position in this list. Equivalent routes are fine.
    require(fingerprint([f for f, _ in bank]) == '81684f83f5510ecfa2720dac36b408d9c90c24f187cb49c2bb308b04248dda9d',
            'Single-cube IDs changed. Review saved-record compatibility.')
    print(f'{len(seen)} distinct single-cube targets, routes and minimum moves verified.')


if __name__ == '__main__':
    audit(read_bank('bank'))
