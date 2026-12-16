# 볼살 채우기(2026-12-15 레이첼2 사용자 요청 "볼살 살짝 채우고"): 광대 아래~턱 위(입 양옆 바깥) 볼을 바깥·앞으로 조금 부풀린다
# python3 cheekfill.py <model.json> <양>   (eyeside.py 다음, rig 전). 입꼬리 안쪽(|x|<0.28)과 뒤통수는 그대로
import sys,json,numpy as np
p=sys.argv[1];A=float(sys.argv[2])
YC,SIG=9.62,0.3
ss=lambda t: np.clip(t,0,1)**2*(3-2*np.clip(t,0,1))
ms=json.load(open(p))
for m in [m for m in ms if m["name"]!="hair"]:
    P=np.array(m["pos"],float);y,z=P[:,1],P[:,2];ax=np.abs(P[:,0])
    w=np.exp(-((y-YC)/SIG)**2)*ss((ax-0.28)/0.18)*ss((z-0.1)/0.5)*(ax<1.0)
    P[:,0]+=np.sign(P[:,0])*A*w; P[:,2]+=A*0.7*w*ss((z-0.7)/0.5)
    m["pos"]=P.round(5).tolist()
json.dump(ms,open(p,"w"));print("cheekfill",A)
