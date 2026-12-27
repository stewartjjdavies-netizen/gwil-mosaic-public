from challenges import moves, start, front, bank
from pathlib import Path
import subprocess, tempfile, array, random, json, collections
root=Path(__file__).resolve().parent
colours='ROWYGB'
inputs=[colours.index(c) for c in start]+[i for i in front if i!=front[4]]+sum(moves.values(),[])
with tempfile.TemporaryDirectory() as tmp:
    exe=Path(tmp)/'faces'
    subprocess.run(['g++','-O3','-std=c++17',root/'faces.cpp','-o',exe],check=True)
    raw=subprocess.check_output([exe],input=' '.join(map(str,inputs)).encode())

paths=array.array('Q',raw)
print(collections.Counter((x.bit_length()+4)//5 for x in paths))
def encode(code):
    result=''
    while code:
        result+=chr(64+(code&31))
        code>>=5
    return result

def pattern(seq):
    state=start
    for s in seq:
        perm=list(moves.values())[ord(s)-65]
        state=''.join(state[i] for i in perm)
    return ''.join(state[i] for i in front)

def index(face):
    n=0
    for c in face[:4]+face[5:]:
        n=n*6+colours.index(c)
    return n


# Each remaining pattern requires at least nine turns. The following witnesses
# come from a 4+5 search. For the others, rotate an eight-turn face with F.
hardest=['NIMKADGJC', 'NLMHADGJF', 'QGPKADILC', 'QJPHADILF', 'PJBRAELAG', 'OAJRAHEGD', 'ADJRAIDMJ', 'MJPLAIJNC', 'QFIRAMDMJ', 'KODGAMLDI', 'IFOQARJAI', 'PKOEBIDLC', 'RHMEBJFGA', 'QDJPCOFOI', 'QCLRDMAMG', 'QAGPFOCOL']
fixed={index(pattern(s)) for s in hardest}
for i,p in enumerate(paths):
    if p or i==index('GGGGGGGGG') or i in fixed:
        continue
    t=''.join(colours[i//6**j%6] for j in range(7,-1,-1))
    t=t[:4]+'G'+t[4:]
    for move in 'ONM':
        t=''.join(t[k] for k in (6,3,0,7,4,1,8,5,2))
        code=paths[index(t)]
        if code:
            hardest.append(encode(code)+move)
            break
    else:
        raise ValueError(i)
assert len(hardest)==124 and len(paths)==6**8
assert all(len(s)==9 for s in hardest)

rng=random.Random(884)
def sample(depth,count):
    choices=[i for i,p in enumerate(paths) if (p.bit_length()+4)//5==depth]
    return [encode(paths[i]) for i in rng.sample(choices,count)]
def shuffle(seq):
    rng.shuffle(seq)
    return seq
pools=[sample(1,12),sample(2,146),shuffle(sample(3,365)+sample(4,365)+sample(5,365)),shuffle(sample(6,365)+sample(7,365)+sample(8,365)),shuffle(hardest)]
seen=set()
for pool in pools:
    for seq in pool:
        i=index(pattern(seq))
        assert i not in seen and i!=index('GGGGGGGGG')
        seen.add(i)
        assert ((paths[i].bit_length()+4)//5 or 9)==len(seq)
print(len(seen),'verified challenges')
payload=json.dumps([' '.join(pool) for pool in pools],separators=(',',':'))

assert json.loads((root/'single.js').read_text().split('const dailyCodes = ')[1].split(';')[0])==json.loads(payload)
print('All daily solutions and minimum lengths verified.')
