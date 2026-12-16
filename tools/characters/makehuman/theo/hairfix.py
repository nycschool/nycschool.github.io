# 테오 앞머리 올리기·옆 삐침 정리: python3 hairfix.py <in.json> <out.json>  (환경: FR_Y0 이마선, FR_K 줄임, SD_Y0, SD_K)
import sys,json,os,numpy as np
src,dst=sys.argv[1],sys.argv[2]
Y0=float(os.environ.get('FR_Y0','9.58')); K=float(os.environ.get('FR_K','0.22'))
SY=float(os.environ.get('SD_Y0','8.95')); SK=float(os.environ.get('SD_K','0.35'))
M=json.load(open(src)); d={m['name']:m for m in M['meshes']}
B=np.array(d['body']['pos']).reshape(-1,3); I=np.array(d['body']['idx']).reshape(-1,3)
N=np.zeros_like(B); fn=np.cross(B[I[:,1]]-B[I[:,0]],B[I[:,2]]-B[I[:,0]])
for j in range(3): np.add.at(N,I[:,j],fn)
N/=np.linalg.norm(N,axis=1,keepdims=True)+1e-9
DT=B[:,1].max()-10.063 if os.environ.get('HF_ABS')!='1' else 0   # 2026-12-16 학생들4: 높이 값은 제이미 머리(정수리 10.063) 기준 → 머리 높이가 다른 몸은 그만큼 옮김(낮은 머리에서 머리카락이 위로 끌려 떠 보였음)
Y0+=DT; SY+=DT
sel=B[:,1]>8.2+DT; BP,BN=B[sel],N[sel]
H=np.array(d['hair']['pos']).reshape(-1,3); H0=H.copy()
ss=lambda x,a,b: np.clip((x-a)/(b-a),0,1)**2*(3-2*np.clip((x-a)/(b-a),0,1))
wf=ss(H[:,2],0.35,0.95)*(1-ss(np.abs(H[:,0]),0.62,0.86))      # 이마 앞쪽만(관자놀이·옆머리는 그대로)
low=H[:,1]<Y0
H[low,1]=H[low,1]+wf[low]*((Y0+(H[low,1]-Y0)*K)-H[low,1])
ws=1-wf; lo2=H[:,1]<SY
H[lo2,1]=H[lo2,1]+ws[lo2]*((SY+(H[lo2,1]-SY)*SK)-H[lo2,1])    # 귀 아래로 길게 내려온 가닥 줄임
# 옆·뒤로 삐친 가닥을 머리 쪽으로 당김(정수리 위쪽 헝클어짐은 그대로)
DM=float(os.environ.get('WISP','0.17')); BS=B[B[:,1]>8.3+DT]
for i in np.nonzero(H[:,1]<9.55+DT)[0]:
    v=H[i]-BS; dd=np.sqrt((v*v).sum(1)); j=dd.argmin(); lim=DM+0.25*max(0,H[i,1]-9.2-DT)
    if dd[j]>lim: H[i]=BS[j]+v[j]*(lim/dd[j])
mv=np.nonzero(np.abs(H-H0).sum(1)>1e-6)[0]; n=0
for i in mv:
    for _ in range(3):
        dd=np.sum((BP-H[i])**2,1); q=np.argsort(dd)[:3]
        for j in q:
            s=np.dot(H[i]-BP[j],BN[j])
            if s<0.05: H[i]+=(0.05-s)*BN[j]; n+=1
d['hair']['pos']=H.reshape(np.array(d['hair']['pos']).shape).tolist()
json.dump(M,open(dst,'w'),separators=(',',':')); print('hair moved',len(mv),'push',n)
