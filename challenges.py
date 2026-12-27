"""Generate the fixed puzzle bank. Run python challenges.py to audit single.js."""
from itertools import product
from pathlib import Path
import json
import random

# One point per sticker, normal coordinate +/-2, positive x right, y up, z front.
S = [p for p in product(range(-2,3),repeat=3) if sum(abs(x)==2 for x in p)==1]
start = ''.join('ROWYGB'[next(i*2+int(n<0) for i,n in enumerate(p) if abs(n)==2)] for p in S)
front = [S.index((x,y,2)) for y in (1,0,-1) for x in (-1,0,1)]
moves = {}
for axis,sign in product(range(3),[1,-1]):
    def source(p):
        if p[axis]*sign < 1:
            return p
        a,b = (axis+1)%3,(axis+2)%3
        t = list(p)
        t[a],t[b] = -sign*p[b],sign*p[a]
        return tuple(t)
    perm = list(range(54))
    for suffix in ['', '2', "'"]:
        perm = [S.index(source(S[j])) for j in perm]
        assert sorted(perm)==list(range(54))
        moves['RLUDFB'[axis*2+int(sign<0)]+suffix] = perm

best = {}
def visit(cube,path):
    pattern = ''.join(cube[i] for i in front)
    if pattern not in best or len(best[pattern])>len(path):
        best[pattern] = path
    if len(path)==4:
        return
    for move,perm in moves.items():
        # Adjacent turns of the same side always collapse to one or zero.
        if not path or move[0]!=path[-1][0]:
            visit(''.join(cube[i] for i in perm),path+[move])

visit(start,[])
rng = random.Random(37)
bank = []
for depth in range(1,5):
    choices = sorted(p for p in best if len(best[p])==depth)
    assert len(choices)==[12,146,1580,15458][depth-1]
    for p in rng.sample(choices,12 if depth==1 else 22):
        bank.append([p,best[p]])
while len(bank)<100:
    path = rng.choices(list(moves),k=5)
    state = start
    for move in path:
        state = ''.join(state[i] for i in moves[move])
    face = ''.join(state[i] for i in front)
    if face not in best:
        bank.append([face,path])
        best[face] = path
assert len(set(p for p,_ in bank))==100
if __name__=='__main__':
    source = Path(__file__).with_name('single.js').read_text()
    assert json.loads(source.split('const bank = ')[1].split(';')[0])==bank
    print('100 distinct faces, verified minimum lengths 1–5')
