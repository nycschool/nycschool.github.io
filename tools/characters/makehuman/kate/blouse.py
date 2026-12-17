# 재킷 안 블라우스(2026-12-16 케이트3): python3 blouse.py <kate.json> <R,G,B> [목선 내림 NDY]
# 재킷 V 틈으로 보이는 가슴·목 아래 피부를 블라우스 색으로 칠한다(피부 그림 위에, 그림 칸마다 3D 높이로 매끄러운 둥근 목선을 계산).
# 3D 조각(rachel/shirt.py)은 몸 면을 통째로 골라 윗단이 계단처럼 각져서 케이트는 칠하기로 함. 옅은 천 결(가로 주름 음영)도 넣음.
import sys,os,json,numpy as np
from PIL import Image,ImageFilter
p=sys.argv[1]; col=np.array([int(v) for v in sys.argv[2].split(',')],float); NDY=float(sys.argv[3]) if len(sys.argv)>3 else float(os.environ.get('NDY','0.20'))
D=os.path.dirname(os.path.abspath(p)); M=json.load(open(p)); d={m['name']:m for m in M['meshes']}
b=d['body']; P=np.array(b['pos'],float).reshape(-1,3); U=np.array(b['uv'],float).reshape(-1,2); I=np.array(b['idx']).reshape(-1,3)
S=np.array(d['suit']['pos'],float).reshape(-1,3); top=S[:,1].max()                     # 재킷 깃 맨 위
zc=np.median(P[(np.abs(P[:,1]-(top-1.0))<0.1)][:,2])                                    # 가슴 높이 몸 가운데 앞뒤
def inside(q):                                                                           # 1=블라우스, 경계는 0.02 폭으로 부드럽게
    x,y,z=q[...,0],q[...,1],q[...,2]
    yn=top-NDY-float(os.environ.get('NCURVE','0'))*x*x                                # 목선: 0이면 일자(2026-12-16 사용자 '목부분 일자로'), 0.55면 둥근 목선
    a=np.clip((yn-y)/0.02+0.5,0,1)*(y>top-2.6)*(np.abs(x)<1.6)
    return a
im=Image.open(D+'/'+b['tex']).convert('RGB'); W,H=im.size; A=np.asarray(im).astype(float)
cy=P[I,1].mean(1); fn=np.cross(P[I[:,1]]-P[I[:,0]],P[I[:,2]]-P[I[:,0]]); fn/=np.linalg.norm(fn,axis=1,keepdims=True)+1e-9
sel=np.where((cy>top-2.7)&(cy<top+0.1)&(fn[:,2]>0.25))[0]   # 앞을 보는 면만(목 아래는 가슴보다 뒤에 있어 z 값으로는 못 가름)
acc=np.zeros((H,W)); 
for k in sel:
    v=I[k]; uv=np.stack([U[v,0]*W,(1-U[v,1])*H],1); x0,y0=np.floor(uv.min(0)).astype(int); x1,y1=np.ceil(uv.max(0)).astype(int)
    if x1-x0>200 or y1-y0>200: continue
    xs,ys=np.meshgrid(np.arange(x0,x1+1)+.5,np.arange(y0,y1+1)+.5); a,bq,c=uv; T=np.array([[bq[0]-a[0],c[0]-a[0]],[bq[1]-a[1],c[1]-a[1]]])
    if abs(np.linalg.det(T))<1e-9: continue
    l=np.linalg.solve(T,np.stack([xs.ravel()-a[0],ys.ravel()-a[1]]));l1,l2=l;l0=1-l1-l2;ok=(l0>-.02)&(l1>-.02)&(l2>-.02)
    q=(l0[:,None]*P[v[0]]+l1[:,None]*P[v[1]]+l2[:,None]*P[v[2]])[ok]; w=inside(q)
    px=np.clip(xs.ravel()[ok].astype(int),0,W-1); py=np.clip(ys.ravel()[ok].astype(int),0,H-1); acc[py,px]=np.maximum(acc[py,px],w)
acc=np.asarray(Image.fromarray((acc*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.2))).astype(float)/255
sh=np.asarray(im.convert('L')).astype(float); sh=np.clip(sh/np.median(sh[acc>0.5]) if (acc>0.5).any() else 1,0.75,1.15)   # 피부 그림의 음영을 조금 살림
cloth=col[None,None,:]*(0.55+0.45*sh[...,None])
A=A*(1-acc[...,None])+cloth*acc[...,None]
Image.fromarray(A.clip(0,255).astype(np.uint8)).save(D+'/'+b['tex'],quality=93)
print('blouse texels',int((acc>0.5).sum()),'top',round(top,3))
