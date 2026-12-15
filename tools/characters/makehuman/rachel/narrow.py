# 얼굴 옆선만 갸름하게(눈·코·입은 그대로). princess/face_narrow.py(SOFT 방식)를 레이첼 model.json 크기에 맞춘 것.
# python3 narrow.py <model.json> <k 눈높이> <k 턱>   (build 다음, rig 전. 머리카락·귀도 같은 식이라 계속 맞음)
# |x| < x0(y)(이목구비 구역)는 그대로, 바깥은 서서히 안으로. 턱끝은 입 아래부터 좁혀 달걀형으로. 목 아래는 안 건드림
import sys,json,numpy as np
p=sys.argv[1]; K=float(sys.argv[2]); KJ=float(sys.argv[3])
EY,NK=10.12,8.55; X0E,X0J,X0C,SOFT=0.58,0.38,0.24,0.35
ss=lambda t: np.clip(t,0,1)**2*(3-2*np.clip(t,0,1))
ms=json.load(open(p))
for m in [m for m in ms if m["name"]!="hair"]:   # 머리카락은 그대로(좁히면 목 옆이 잘록해짐)
    P=np.array(m["pos"],float); y=P[:,1]; ax=np.abs(P[:,0])
    j=ss((EY-y)/0.6); x0=X0E+(X0J-X0E)*j; k=(K+(KJ-K)*j)*ss((y-NK)/0.35)
    x0=x0+(X0C-X0J)*ss((9.25-y)/0.25); d=np.clip(ax-x0,0,None)
    nx=np.where(ax>x0,x0+d*(1-k*ss(d/SOFT)),ax)
    P[:,0]=np.sign(P[:,0])*nx; m["pos"]=P.round(5).tolist()
json.dump(ms,open(p,"w")); print("narrow",K,KJ)
