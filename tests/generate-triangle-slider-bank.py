import json,collections,random,re,sys
from pathlib import Path
root=Path(__file__).resolve().parents[1]
p=root/'games/triangle-slider-core.js'
s=p.read_text();m=re.search(r'DATA=(\{.*\});',s);D=json.loads(m.group(1));cells=D['cells'];target=D['target'];adj=D['adj'];original=D['bank'];rows=[r[:12] for r in original];D['bank']=rows
faces=json.loads((root/'tests/triangle-slider-face-seeds.json').read_text());spares=[i for i in range(24) if i not in target];r=random.Random(20270102)
def shortest(start,goal,cap):
 goal=goal.encode();start=start.encode();q=collections.deque([(start,start.index(b'.'),())]);seen={start}
 while q:
  b,g,path=q.popleft()
  if bytes(b[i] for i in target)==goal:return path
  if len(path)==cap:continue
  for j in adj[g]:
   c=bytearray(b);c[j],c[g]=c[g],c[j];c=bytes(c)
   if c in seen:continue
   seen.add(c);q.append((c,j,path+(j,)))
 return None
used={(g,b) for row in rows for g,b,path in row}
for k,(lo,hi) in enumerate([(5,7),(8,11),(12,15)]):
 # Keep the original first twelve IDs intact, then append certified new seeds.
 while len(rows[k])<160:
  goal=r.choice(faces);b=[r.choice('YBRG') for _ in cells]
  for i,c in zip(target,goal):b[i]=c
  g=r.choice(spares);b[g]='.';prev=-1
  for step in range(r.randint(lo,hi+2)):
   j=r.choice([i for i in adj[g] if i!=prev]);b[g],b[j]=b[j],b[g];prev,g=g,j
  b=''.join(b)
  if (goal,b) in used:continue
  path=shortest(b,goal,hi)
  if path is None or not lo<=len(path)<=hi:continue
  used.add((goal,b));rows[k].append([goal,b,list(path)])
 print(k,len(rows[k]),flush=True)
# Do not change the old twelve seed indices and keep appended generation order.
# This reproduces the immutable deck v1 base rows. Do not overwrite or
# resize that version when adding future puzzles: saved cursors reference it.
assert rows==original, 'Certified rows differ from the frozen deck v1 catalogue'
print('All 480 frozen base rows reproduced; no files changed.')
