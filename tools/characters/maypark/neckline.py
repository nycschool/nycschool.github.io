# 메이 파커 목둘레 다듬기(2026-12-17 선생님1, 사용자 "옷매무새 다듬기"): 옷 조각(cloth)의 목둘레 끝이 톱니처럼 들쭉날쭉했다.
# 목둘레 끝(한 번만 쓰인 변, 앞쪽 y>4.8)의 점들을 끝선을 따라 이웃 점 평균으로 여러 번 펴서 매끈한 선으로 만든다.
# 끝 점만 움직이면 바로 안쪽 점과 사이가 벌어지므로 안쪽 한 겹도 절반만큼 따라 움직인다. 면을 지우면 밑에 몸이 없어 구멍이 난다(해 봄).
# python3 tools/characters/maypark/neckline.py   (ITER=반복 수, 기본 12)
import json,os,numpy as np
from collections import defaultdict
F='chars/maypark/maypark_game.json';M=json.load(open(F))
cl=next(m for m in M['meshes'] if m['name']=='cloth');P=np.array(cl['pos']);T=np.array(cl['idx']).reshape(-1,3)
key=[tuple(np.round(p,4)) for p in P];uid={};U=np.array([uid.setdefault(k,len(uid)) for k in key])   # 그림 이음새로 갈라진 같은 자리 점을 하나로
cnt=defaultdict(int)
for t in U[T]:
  for a,b in ((t[0],t[1]),(t[1],t[2]),(t[2],t[0])):cnt[(min(a,b),max(a,b))]+=1
Q=np.zeros((len(uid),3))
for i,u in enumerate(U):Q[u]=P[i]
neck=lambda u:Q[u,1]>4.8 and Q[u,2]>-.2
nb=defaultdict(set)
for (a,b),c in cnt.items():
  if c==1 and neck(a) and neck(b):nb[a].add(b);nb[b].add(a)
B=[u for u in nb if len(nb[u])==2]
inner=defaultdict(set)   # 끝 점과 면을 함께 쓰는 안쪽 점
for t in U[T]:
  for a in t:
    if a in nb:
      for b in t:
        if b not in nb:inner[b].add(a)
Q0=Q.copy()
for _ in range(int(os.environ.get('ITER',12))):
  N=Q.copy()
  for u in B:a,b=nb[u];N[u]=.5*Q[u]+.25*(Q[a]+Q[b])
  Q=N
D=Q-Q0
for v,s in inner.items():Q[v]=Q0[v]+.5*np.mean([D[u] for u in s],0)
P2=Q[U];cl['pos']=P2.round(4).tolist()
json.dump(M,open(F,'w'),separators=(',',':'))
print('끝 점',len(B),'안쪽',len(inner),'최대 이동',float(np.abs(D).max()))
