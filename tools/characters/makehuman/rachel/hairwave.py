# 긴 생머리에 굵은 웨이브 넣기(세리나 사진처럼 귀 아래부터 S자 물결).
# python3 hairwave.py <model.json> [세기 A=0.18] [물결 길이 L=1.1] [시작 높이 Y0=9.3]
# 귀 아래 머리 점을 머리 축에서 바깥쪽(+)·옆(접선)으로 사인 물결만큼 밀어 낸다. 바깥으로만 밀어 몸을 뚫지 않는다.
import sys,json,numpy as np
p=sys.argv[1]; A=float(sys.argv[2]) if len(sys.argv)>2 else 0.18; L=float(sys.argv[3]) if len(sys.argv)>3 else 1.1; Y0=float(sys.argv[4]) if len(sys.argv)>4 else 9.3
ms=json.load(open(p)); h=[m for m in ms if m["name"]=="hair"][0]; H=np.array(h["pos"])
cz=0.15; r=np.stack([H[:,0],np.zeros(len(H)),H[:,2]-cz],1); rn=np.linalg.norm(r,axis=1,keepdims=True)+1e-6; out=r/rn
tan=np.stack([-out[:,2],np.zeros(len(H)),out[:,0]],1)
ang=np.arctan2(H[:,0],H[:,2]-cz)
d=np.clip(Y0-H[:,1],0,None); ramp=np.clip(d/0.9,0,1)
ph=2*np.pi*d/L+ang*2.0
H=H+out*(A*ramp*(0.55+0.45*np.sin(ph)))[:,None]+tan*(A*0.3*ramp*np.cos(ph))[:,None]
h["pos"]=H.round(5).tolist(); json.dump(ms,open(p,"w")); print("wave",A,L,Y0)
