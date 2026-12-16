# 광대뼈 살짝 넣기(2026-12-15 레이첼2 사용자 요청): 눈꼬리 아래 광대 자리만 안·뒤로 조금 누른다
# python3 cheekbone.py <model.json> <양>   (cheekfill.py 다음, rig 전)
import sys,json,numpy as np
p=sys.argv[1];A=float(sys.argv[2])
YC,SY,XC,SX=9.85,0.25,0.62,0.2
ss=lambda t: np.clip(t,0,1)**2*(3-2*np.clip(t,0,1))
ms=json.load(open(p))
for m in [m for m in ms if m["name"]!="hair"]:
    P=np.array(m["pos"],float);y,z=P[:,1],P[:,2];ax=np.abs(P[:,0])
    w=np.exp(-((y-YC)/SY)**2)*np.exp(-((ax-XC)/SX)**2)*ss((z-0.2)/0.5)
    P[:,0]-=np.sign(P[:,0])*A*w; P[:,2]-=A*0.6*w
    m["pos"]=P.round(5).tolist()
json.dump(ms,open(p,"w"));print("cheekbone",A)
