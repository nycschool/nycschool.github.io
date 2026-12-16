# 눈 양옆(눈높이 얼굴 옆선)만 안으로 넣기(2026-12-15 레이첼2 사용자 요청 "눈 양옆의 튀어나온 것 조금 들어가게")
# python3 eyeside.py <model.json> <세기 0~1> [바깥 시작 x0, 기본 0.55(눈꼬리 0.49 바깥)]   (narrow.py 다음, rig 전)
# 눈높이(EY)를 가운데로 위아래 SIG 폭의 종 모양으로만 좁힌다. |x|<x0(눈·눈꼬리)는 그대로, 바깥만 서서히
import sys,json,numpy as np
p=sys.argv[1];K=float(sys.argv[2]);X0=float(sys.argv[3]) if len(sys.argv)>3 else 0.55
EY,SIG,SOFT=10.02,0.32,0.3
ss=lambda t: np.clip(t,0,1)**2*(3-2*np.clip(t,0,1))
ms=json.load(open(p))
for m in [m for m in ms if m["name"]!="hair"]:
    P=np.array(m["pos"],float);y=P[:,1];ax=np.abs(P[:,0])
    k=K*np.exp(-((y-EY)/SIG)**2);d=np.clip(ax-X0,0,None)
    nx=np.where(ax>X0,X0+d*(1-k*ss(d/SOFT)),ax)
    P[:,0]=np.sign(P[:,0])*nx;m["pos"]=P.round(5).tolist()
json.dump(ms,open(p,"w"));print("eyeside",K,X0)
