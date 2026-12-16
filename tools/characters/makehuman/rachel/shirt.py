# 블레이저 안 흰 셔츠: python3 shirt.py <출력폴더>  (suitfix 다음, rig 전)
# 몸 앞가슴(V 틈 자리)과 목 둘레 띠의 몸 면을 복사해 바깥으로 조금 띄운 흰 천 조각. 점마다 몸 점의 src(뼈대 무게)를 그대로 써서 몸과 같이 움직인다.
# 앞판 Y_LO~Y_HI(|x|<XW), 깃 띠 C_LO~C_HI(목 둘레 전체, 더 띄움). 블레이저가 바깥에 있어 V 틈으로만 보인다.
import sys,json,os,numpy as np
from PIL import Image
O=sys.argv[1]; ms=json.load(open(O+"/model.json")); ms=[m for m in ms if m["name"]!="shirt"]
b=[m for m in ms if m["name"]=="body"][0]
B=np.array(b["pos"]); I=np.array(b["idx"]).reshape(-1,3); UV=b["uv"]; SRC=b["src"]
Y_LO,Y_HI,XW,C_LO,C_HI=6.4,8.45,1.5,8.2,8.62   # Y_LO 6.9→6.4(2026-12-16 학생들4: 가슴 큰 몸은 V 틈 끝에 살이 보였음)
_lo,_hi=B[:,1].min(),B[:,1].max(); _f=(_hi-_lo)/17.25   # 2026-12-16 학생들4: 키가 다른 몸(동아시아 비율 등)은 깃 높이가 얼굴에 걸렸음 → 기준 몸(-6.11~11.14)에 맞춰 높이를 늘이고 줄임
Y_LO,Y_HI,C_LO,C_HI=[_lo+(t+6.11)*_f for t in (Y_LO,Y_HI,C_LO,C_HI)]
if os.environ.get('SHIRTFIT')=='suit':   # 다른 인물(케이트, 2026-12-16): 몸 높이가 달라서 셔츠 윗단(C_HI)을 옷(suit) 맨 위 높이에 맞춰 통째로 옮김
    dy=max(np.array(m["pos"])[:,1].max() for m in ms if m["name"]=="suit")-C_HI+float(os.environ.get('SHIRTDY','0')); Y_LO,Y_HI,C_LO,C_HI=Y_LO+dy,Y_HI+dy,C_LO+dy,C_HI+dy
N=np.zeros_like(B); fn=np.cross(B[I[:,1]]-B[I[:,0]],B[I[:,2]]-B[I[:,0]])
for j in range(3): np.add.at(N,I[:,j],fn)
N/=np.linalg.norm(N,axis=1,keepdims=True)+1e-9
y=B[:,1]
chest=(B[:,2]>0.15)&(y>Y_LO)&(y<Y_HI)&(np.abs(B[:,0])<XW)
collar=(y>C_LO)&(y<C_HI)
# 2026-12-16 학생들4: 세 점이 모두 안에 있는 삼각형만 고르면 깃 위·아래 끝이 톱니가 됨 → 한 점이라도 걸친 삼각형을 고르고, 바깥 점은 경계선으로 당겨 끝을 곧게
reg=chest|collar
selC=[t for t in I if collar[t].any()]; selH=[t for t in I if chest[t].any() and not collar[t].any() and (B[t,2]>0).all()]
sel=selC+selH; inC=np.zeros(len(B),bool); inC[np.array(selC).ravel()]=True
vs=sorted(set(np.array(sel).ravel().tolist())); mp={v:k for k,v in enumerate(vs)}
P=B[vs].copy()
for k,v in enumerate(vs):
    if reg[v]: continue
    if inC[v]: P[k,1]=np.clip(P[k,1],C_LO,C_HI)
    else: P[k,1]=max(P[k,1],Y_LO); P[k,0]=np.clip(P[k,0],-XW,XW)
off=np.where(collar[vs]|inC[vs],0.075,0.035)
pos=P+N[vs]*off[:,None]
COL=tuple(int(v) for v in os.environ.get('SHIRTCOL','246,245,241').split(','))   # 셔츠 색(케이트 핑크 블라우스, 2026-12-16)
Image.fromarray(np.full((16,16,3),COL,np.uint8)).save(O+"/shirt.jpg",quality=95)
ms.append(dict(name="shirt",pos=pos.round(5).tolist(),uv=[UV[v] for v in vs],idx=[mp[v] for t in sel for v in t],tex="shirt.jpg",alpha=False,order=1,src=[SRC[v] for v in vs]))
json.dump(ms,open(O+"/model.json","w")); print("shirt tris",len(sel))
