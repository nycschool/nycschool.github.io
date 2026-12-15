# 목도리(직접 만듦): 목에 한 바퀴 감고 앞으로 두 자락을 늘어뜨림. 뼈 무게는 가까운 몸·옷 점에서 가져옴
# python3 scarf.py <모델.json> <결과.json> <출력폴더>   (단위: 0.1m, y 위, z 앞)
import json,sys,os,numpy as np
from PIL import Image,ImageFilter
src,dst,od=sys.argv[1:4]
E=lambda k,v:float(os.environ.get(k,v))
Y0,Y1=E('SCY0','7.32'),E('SCY1','7.92')      # 감은 부분 아래·위 높이
GAP=E('SCGAP','0.16')                          # 목·깃에서 띄우는 거리
TX=[float(x) for x in os.environ.get('SCTX','0.42,0.95').split(',')]   # 두 자락 가운데 x
TL=[float(x) for x in os.environ.get('SCTL','4.5,5.0').split(',')]     # 자락 끝 높이
TW=E('SCTW','0.72'); TH=E('SCTH','0.14')       # 자락 폭·두께
m=json.load(open(src)); g=lambda n:[p for p in m['meshes'] if p['name']==n][0]
S=np.array(g('suit')['pos']); Bd=np.array(g('body')['pos'])
cen=np.array([0,0,0.18])
pos=[];uv=[];idx=[]
def quad(a,b,c,d): idx.extend([a,b,c,a,c,d])
# 1) 감은 부분: 높이마다 몸·옷 둘레의 바깥선 + GAP, 단면은 둥근 통
NT,NV=72,9
th=np.linspace(-np.pi,np.pi,NT+1); vs=np.linspace(0,1,NV)
A=np.vstack([S,Bd]); 
RY=E('SCRY','7.72')   # 깃 위쪽 둘레. 어깨까지 재면 망토처럼 퍼져서 목 가까이(|x|<1.3)만 잰다
def env(t,y,dy):
  d=np.array([np.sin(t),0,np.cos(t)]); P=A[(np.abs(A[:,1]-y)<dy)&(np.abs(A[:,0])<1.3)]; V=P-cen; V[:,1]=0
  r=np.linalg.norm(V,axis=1); ok=(V@d)>r*np.cos(np.radians(14))
  return r[ok].max() if ok.any() else 0.9
def rad(t,y): return max(env(t,RY,0.15),env(t,y,0.12),1.0)
base=len(pos)
for i,t in enumerate(th):
  for j,v in enumerate(vs):
    y=Y0+(Y1-Y0)*v; bulge=0.22*np.sin(np.pi*v)+0.04*np.sin(5*t)   # 가운데가 불룩, 둘레를 따라 살짝 울퉁불퉁
    r=rad(t,y)+GAP+bulge
    pos.append([np.sin(t)*r,y,cen[2]+np.cos(t)*r]); uv.append([i/NT*6,v])
for i in range(NT):
  for j in range(NV-1):
    a=base+i*NV+j; quad(a,a+NV,a+NV+1,a+1)   # 바깥을 향하게(반대로 감으면 앞쪽이 안 보임)
# 위·아래 가장자리를 안쪽으로 말아 넣음(두께)
for j,y in ((0,Y0),(NV-1,Y1)):
  b2=len(pos)
  for i,t in enumerate(th):
    p=np.array(pos[base+i*NV+j]); q=p-cen; q[1]=0; q=q/np.linalg.norm(q)
    pos.append((p-q*0.22).tolist()); uv.append([i/NT*6,0.5])
  for i in range(NT):
    a=base+i*NV+j; c=b2+i
    if j==0: quad(a,c,c+1,a+NV)
    else: quad(a,a+NV,c+1,c)
# 2) 늘어뜨린 두 자락: 높이마다 옷 앞면 위로 TH만큼 띄운 두께 있는 띠
def front(x,y):
  P=S[(np.abs(S[:,1]-y)<0.15)&(np.abs(S[:,0]-x)<0.25)]
  return P[:,2].max() if len(P) else None
for k,(x0,yl) in enumerate(zip(TX,TL)):
  ys=np.linspace(Y0+0.25,yl,22); rows=[]
  for n,y in enumerate(ys):
    sway=0.06*np.sin(n*0.7+k)                    # 살짝 흔들린 결
    row=[]
    for u in np.linspace(-0.5,0.5,5):
      x=x0+u*TW+sway; z=front(x,y) or front(x0,y) or 1.2
      z+=0.10+0.05*k+0.06*(1-n/len(ys))          # 위쪽은 감은 부분에서 나오므로 조금 더 떠 있음
      row.append([x,y,z])
    rows.append(row)
  R=np.array(rows)                               # (ny,nu,3)
  for layer,dz in ((0,TH),(1,0.0)):
    b3=len(pos)
    for n in range(R.shape[0]):
      for u in range(R.shape[1]):
        p=R[n,u]+[0,0,dz]; pos.append(p.tolist()); uv.append([u/4*0.8,n/21*3])
    nu=R.shape[1]
    for n in range(R.shape[0]-1):
      for u in range(nu-1):
        a=b3+n*nu+u
        if layer==0: quad(a,a+nu,a+nu+1,a+1)
        else: quad(a,a+1,a+nu+1,a+nu)
  # 옆면·끝면
  nu=R.shape[1]; F=len(pos)-2*R.shape[0]*nu; Bk=F+R.shape[0]*nu
  for n in range(R.shape[0]-1):
    for u in (0,nu-1):
      a,b=F+n*nu+u,F+(n+1)*nu+u; c,d=Bk+(n+1)*nu+u,Bk+n*nu+u
      quad(a,d,c,b) if u==0 else quad(a,b,c,d)
  n=R.shape[0]-1
  for u in range(nu-1):
    a,b=F+n*nu+u,F+n*nu+u+1; quad(a,Bk+n*nu+u,Bk+n*nu+u+1,b)
  # 술 장식(끝의 짧은 실): 생략
pos=np.array(pos)
# 뼈 무게: 감은 부분은 목·깃 근처 점, 자락은 옷 앞면 점에서
def wts(mesh):
  P=np.array(mesh['pos']); si=np.array(mesh['skinIndex']).reshape(-1,4); sw=np.array(mesh['skinWeight']).reshape(-1,4); return P,si,sw
SP,Ssi,Ssw=wts(g('suit'))
from scipy.spatial import cKDTree
_,nn=cKDTree(SP).query(pos,k=6)
nb=len(m['bones']); W=np.zeros((len(pos),nb))
for c in range(6):
  for q in range(4): np.add.at(W,(np.arange(len(pos)),Ssi[nn[:,c],q]),Ssw[nn[:,c],q]/6)
o=np.argsort(-W,1)[:,:4]; w=np.take_along_axis(W,o,1); w/=w.sum(1,keepdims=True)
# 그림: 버건디 니트(세로 골)
H,Wd=256,256; yy,xx=np.mgrid[0:H,0:Wd]
rib=0.86+0.14*np.abs(np.sin(xx/Wd*np.pi*24)); noise=np.random.default_rng(3).normal(1,0.04,(H,Wd))
col=np.array([118,26,40])*(rib*noise)[...,None]
Image.fromarray(np.clip(col,0,255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(0.6)).save(od+'/scarf.jpg',quality=90)
m['meshes'].append({'name':'scarf','pos':pos.tolist(),'uv':uv,'idx':idx,'tex':'scarf.jpg','alpha':False,'order':0,
  'skinIndex':o.reshape(-1).tolist(),'skinWeight':w.reshape(-1).tolist()})
json.dump(m,open(dst,'w')); print('scarf verts',len(pos),'tris',len(idx)//3)
