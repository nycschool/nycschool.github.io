# 드레스셔츠 깃(2026-12-16 케이트3, 사용자 '그냥 드레스셔츠로'): python3 collar.py <출력폴더> <R,G,B>   (suitplaid 다음, rig 전 model.json)
# 목 둘레를 높이마다 각도별로 재서 그 바깥에 서 있는 깃 띠(앞 가운데는 V로 벌어짐)를 만든다. 점마다 가까운 몸 점의 src(뼈대 무게)를 써서 몸과 같이 움직인다.
# 깃은 뒤가 높고 앞으로 갈수록 내려간다. 안쪽 면도 따로 만들어(뒤집은 면) 앞에서 깃 안쪽이 보여도 비지 않는다. 가슴 쪽 셔츠는 blouse.py가 칠한다.
import sys,os,json,numpy as np
from PIL import Image
O=sys.argv[1]; col=tuple(int(v) for v in sys.argv[2].split(',')); ms=json.load(open(O+'/model.json')); ms=[m for m in ms if m['name']!='shirt']
b=[m for m in ms if m['name']=='body'][0]; B=np.array(b['pos'],float); SRC=b['src']
top=max(np.array(m['pos'])[:,1].max() for m in ms if m['name']=='suit')           # 재킷 깃 맨 위(뒤)
YB=top+float(os.environ.get('CB','-0.24')); HB=float(os.environ.get('CH','0.30'))    # 깃 아랫단(뒤) 높이, 깃 높이
DROP=float(os.environ.get('CDROP','0.22')); GAP=np.radians(float(os.environ.get('CGAP','26')))  # 앞으로 갈수록 내려가는 양, 앞 벌어짐(반각)
NA=72; th=np.linspace(-np.pi,np.pi,NA,endpoint=False)                               # 0 = 앞(+z)
def ring(y):
    q=B[(np.abs(B[:,1]-y)<0.05)&(np.abs(B[:,0])<0.75)&(B[:,2]<0.85)]
    cx=0.0; cz=(q[:,2].max()+q[:,2].min())/2
    a=np.arctan2(q[:,0],q[:,2]-cz); r=np.hypot(q[:,0],q[:,2]-cz); k=((a+np.pi)/(2*np.pi)*NA).astype(int)%NA
    R=np.full(NA,np.nan); 
    for i in range(NA):
        if (k==i).any(): R[i]=r[k==i].max()
    ok=~np.isnan(R); R=np.interp(np.arange(NA),np.arange(NA)[ok],R[ok],period=NA)
    R=np.convolve(np.r_[R[-3:],R,R[:3]],np.ones(7)/7,'valid'); return cz,R
rows=5; pos=[]; src=[]
# 깃 전체에 같은 목 둘레(높이 여러 곳 중 가장 큰 반지름, 넓게 부드럽게) → 앞 끝이 구겨지지 않음
RS=[ring(y) for y in np.linspace(YB-DROP,YB+HB,6)]; CZ=float(np.mean([c for c,_ in RS])); RR=np.percentile([r for _,r in RS],float(os.environ.get('CPCT','35')),axis=0)
RR=np.convolve(np.r_[RR[-7:],RR,RR[:7]],np.ones(15)/15,'valid')
for j in range(rows):
    t=j/(rows-1); out=0.03+0.04*t                                                     # 위로 갈수록 바깥으로 조금 벌어짐
    for i,a in enumerate(th):
        f=(1+np.cos(a))/2                                                             # 앞 1, 뒤 0
        y=YB-DROP*f+HB*t*(1-0.35*f)
        cz,R=CZ,RR; r=R[i]+out
        p=np.array([np.sin(a)*r,y,cz+np.cos(a)*r]); pos.append(p)
        n=np.argmin(((B-p)**2).sum(1)); src.append(SRC[n])
pos=np.array(pos); idx=[]
keep=np.abs(th)>GAP                                                                   # 앞 가운데 V 틈은 비움
for j in range(rows-1):
    for i in range(NA):
        i2=(i+1)%NA
        if not(keep[i] and keep[i2]): continue
        a,b2,c,d=j*NA+i,j*NA+i2,(j+1)*NA+i,(j+1)*NA+i2
        idx+= [a,c,b2, b2,c,d]
n=len(pos); inner=pos.copy()
cz0=pos[:,2].mean(); dirv=pos-np.array([0,0,0]); dirv[:,1]=0; dirv[:,2]-=CZ; dirv/=np.linalg.norm(dirv,axis=1,keepdims=True)+1e-9
inner-=dirv*0.012                                                                     # 안쪽 면(살짝 안으로, 뒤집은 면)
P2=np.vstack([pos,inner]); S2=src+src; idx2=idx+[v+n for t in np.array(idx).reshape(-1,3) for v in (t[0],t[2],t[1])]
Image.fromarray(np.full((16,16,3),col,np.uint8)).save(O+'/shirt.jpg',quality=95)
ms.append(dict(name='shirt',pos=P2.round(5).tolist(),uv=[[0.5,0.5]]*len(P2),idx=[int(v) for v in idx2],tex='shirt.jpg',alpha=False,order=1,src=S2))
json.dump(ms,open(O+'/model.json','w')); print('collar tris',len(idx2)//3,'y',round(YB,2),round(YB+HB,2))
