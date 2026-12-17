# 메이 파커 바지 가랑이 흰 조각 고침(2026-12-17 선생님1): 옷 조각(cloth)에 저장된 법선(n)이 가랑이에서 모양과 반대로 뒤집혀 빛을 받아 하얗게 보였다.
# 같은 자리 점을 하나로 묶어 면에서 법선을 다시 구하고, 저장된 법선과 크게 다른(내적 < MIN) 점만 바꾼다. 모양은 그대로.
# python3 tools/characters/maypark/crotch.py [조각 이름…]  (기본 cloth)
import json,os,sys,numpy as np
F='chars/maypark/maypark_game.json';M=json.load(open(F));MIN=float(os.environ.get('MIN',.3))
for nm in (sys.argv[1:] or ['cloth']):
  for m in [x for x in M['meshes'] if x['name']==nm and x.get('n')]:
    P=np.array(m['pos']);T=np.array(m['idx']).reshape(-1,3);N0=np.array(m['n']).reshape(-1,3)
    key=[tuple(np.round(p,4)) for p in P];uid={};U=np.array([uid.setdefault(k,len(uid)) for k in key])
    fn=np.cross(P[T[:,1]]-P[T[:,0]],P[T[:,2]]-P[T[:,0]]);A=np.zeros((len(uid),3))
    for k in range(3):np.add.at(A,U[T[:,k]],fn)
    Nn=A[U];Nn/=np.linalg.norm(Nn,axis=1,keepdims=True)+1e-9
    bad=(N0*Nn).sum(1)<MIN;N=N0.copy();N[bad]=Nn[bad]
    m['n']=N.round(4).ravel().tolist();print(nm,'바꾼 법선',int(bad.sum()),'/',len(P))
json.dump(M,open(F,'w'),separators=(',',':'))
