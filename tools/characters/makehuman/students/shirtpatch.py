# 게임용 학생 모델의 블레이저 V 틈 아래 셔츠 늘리기: python3 shirtpatch.py <game.json> [ylo] [yhi] [xw]
import json,sys,numpy as np
p=sys.argv[1]; ylo,yhi,xw=[float(a) for a in (sys.argv[2:5] or [4.9,6.7,1.5])]
d=json.load(open(p)); M={m['name']:m for m in d['meshes']}
b=M['body']; s=M['shirt']
B=np.array(b['pos'],float); I=np.array(b['idx']).reshape(-1,3)
N=np.zeros_like(B); fn=np.cross(B[I[:,1]]-B[I[:,0]],B[I[:,2]]-B[I[:,0]])
for j in range(3): np.add.at(N,I[:,j],fn)
N/=np.linalg.norm(N,axis=1,keepdims=True)+1e-9
y=B[:,1]; m=(B[:,2]>0.0)&(y>ylo)&(y<yhi)&(np.abs(B[:,0])<xw)
sel=[t for t in I if m[t].any() and (B[t,2]>-0.2).all()]
vs=sorted(set(np.array(sel).ravel().tolist())); mp={v:k for k,v in enumerate(vs)}
n0=len(s['pos'])
SI=np.array(b['skinIndex']).reshape(-1,4); SW=np.array(b['skinWeight']).reshape(-1,4)
s['pos']+=(B[vs]+N[vs]*0.04).round(5).tolist(); s['uv']+=[b['uv'][v] for v in vs]
s['skinIndex']+=SI[vs].ravel().tolist(); s['skinWeight']+=SW[vs].ravel().tolist()
s['idx']+=[n0+mp[v] for t in sel for v in t]
json.dump(d,open(p,'w'),separators=(',',':'))
print('셔츠 삼각형 추가',len(sel))
