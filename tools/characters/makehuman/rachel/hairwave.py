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
# 가닥이 계단처럼 꺾이는 것 줄이기: 귀 아래 머리 점을 이웃 점 평균 쪽으로 몇 번 당긴다(타우빈 다듬기, 부피 유지). HSMOOTH=반복 횟수(기본 4, 0이면 끔)
import os
it=int(os.environ.get("HSMOOTH","4"))
if it:
    I=np.array(h["idx"]).reshape(-1,3); H=np.array(h["pos"]); n=len(H)
    nb=[set() for _ in range(n)]
    for a,b,c in I: nb[a]|={b,c}; nb[b]|={a,c}; nb[c]|={a,b}
    # 같은 자리 점(그림 이음매)은 같이 움직이게 하나로 묶는다
    key={}; grp=np.zeros(n,int)
    for i,q in enumerate(np.round(H,4)): grp[i]=key.setdefault(tuple(q),len(key))
    w=np.clip((Y0+0.2-H[:,1])/0.8,0,1)
    from collections import Counter
    E=Counter(tuple(sorted((grp[a],grp[b]))) for t in I for a,b in ((t[0],t[1]),(t[1],t[2]),(t[2],t[0])))
    edge=set(g for e,c in E.items() if c==1 for g in e); w[np.isin(grp,list(edge))]=0   # 조각 가장자리 점은 고정(뒤통수 가운데가 갈라지지 않게)
    for k in range(2*it):
        lam=0.5 if k%2==0 else -0.53   # 타우빈 다듬기: 당기고(+) 다시 밀어(-) 부피가 줄지 않게
        avg=np.array([H[list(s)].mean(0) if s else H[i] for i,s in enumerate(nb)])
        G=np.zeros((len(key),3)); c=np.zeros(len(key)); np.add.at(G,grp,avg); np.add.at(c,grp,1); avg=G[grp]/c[grp,None]
        H=H+(avg-H)*(w*lam)[:,None]
    h["pos"]=H.round(5).tolist(); json.dump(ms,open(p,"w")); print("hair smooth",it)
