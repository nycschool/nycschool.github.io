# 머리 볼륨(블레어 사진: 정수리가 봉긋하고 귀 아래 곱슬이 옆으로 퍼짐). build 다음, hairwave 전.
# python3 hairvol.py <model.json> [정수리 TOP=0.08] [옆 퍼짐 SIDE=0.18]
import sys,json,numpy as np
p=sys.argv[1]; TOP=float(sys.argv[2]) if len(sys.argv)>2 else 0.08; SIDE=float(sys.argv[3]) if len(sys.argv)>3 else 0.18
ms=json.load(open(p)); h=[m for m in ms if m["name"]=="hair"][0]; H=np.array(h["pos"])
body=[m for m in ms if m["name"]=="body"][0]; B=np.array(body["pos"]); top=B[:,1].max()
c=np.array([0,top-1.0,np.median(B[B[:,1]>top-1.5,2])])
r=H-c; rn=np.linalg.norm(r,axis=1,keepdims=True)+1e-6
up=np.clip((H[:,1]-(top-1.2))/1.2,0,1)*np.clip((c[2]+0.2-H[:,2])/0.6,0,1)   # 정수리·뒤쪽만 봉긋(앞 이마선은 그대로 두어 두피가 드러나지 않게)
H=H+r/rn*(TOP*up)[:,None]
ear=top-1.6; d=np.clip((ear-H[:,1])/1.5,0,1); d=np.sin(np.pi*np.clip(d,0,1)*0.85)   # 귀 아래에서 가장 넓고 끝으로 갈수록 조금 모임
side=np.stack([H[:,0],np.zeros(len(H)),(H[:,2]-c[2])*0.5],1); sn=np.linalg.norm(side,axis=1,keepdims=True)+1e-6
H=H+side/sn*(SIDE*d)[:,None]
h["pos"]=H.round(5).tolist(); json.dump(ms,open(p,"w")); print("hairvol",TOP,SIDE)
