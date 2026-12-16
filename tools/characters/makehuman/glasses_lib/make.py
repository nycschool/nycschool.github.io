# 자료실 안경을 게임용으로(2026-12-16 학교PO4, 사용자 선택 A·H·I·J·L·R → 학생 조연 무작위)
# python3 -I make.py <받은폴더(번호별 하위폴더)> <저장소/chars/glasses> 427 153 ...
#  - obj 삼각형으로, 렌즈 가운데를 (0,0), 맨 앞을 z=0으로 옮김. bw = 가로 반폭(게임에서 얼굴 폭에 맞춰 크기 조절)
#  - 삼각형이 많으면 점 묶기(격자)로 MAXT개 이하로 줄임. 그림은 256px 이하 png
import sys,os,json,glob,re
import numpy as np
from PIL import Image
SRC,OUT=sys.argv[1],sys.argv[2];IDS=sys.argv[3:];MAXT=2600;os.makedirs(OUT,exist_ok=True)
def load(d):
  V=[];T=[];F=[]
  for ln in open(glob.glob(d+'/*.obj')[0],errors='ignore'):
    p=ln.split()
    if not p:continue
    if p[0]=='v':V.append([float(x) for x in p[1:4]])
    elif p[0]=='vt':T.append([float(x) for x in p[1:3]])
    elif p[0]=='f':
      q=[(int(w.split('/')[0])-1,int(w.split('/')[1])-1 if len(w.split('/'))>1 and w.split('/')[1] else -1) for w in p[1:]]
      for i in range(1,len(q)-1):F.append((q[0],q[i],q[i+1]))
  K={};pos=[];uv=[];idx=[]
  for tri in F:
    for vi,ti in tri:
      if (vi,ti) not in K:K[(vi,ti)]=len(pos);pos.append(V[vi]);uv.append(T[ti] if 0<=ti<len(T) else [0,0])
      idx.append(K[(vi,ti)])
  return np.array(pos),np.array(uv),np.array(idx).reshape(-1,3)
def simplify(P,U,I,c):
  key=np.floor(P/c).astype(np.int64);_,inv=np.unique(key,axis=0,return_inverse=True);inv=inv.ravel()
  n=inv.max()+1;NP=np.zeros((n,3));cnt=np.zeros(n);np.add.at(NP,inv,P);np.add.at(cnt,inv,1);NP/=cnt[:,None]
  NU=np.zeros((n,2));NU[inv[::-1]]=U[::-1]
  J=inv[I];ok=(J[:,0]!=J[:,1])&(J[:,1]!=J[:,2])&(J[:,0]!=J[:,2]);J=np.unique(np.sort(J[ok],axis=1),axis=0,return_index=True)[1];J=inv[I][ok][np.sort(J)]
  return NP,NU,J
for n in IDS:
  d=SRC+'/'+n;P,U,I=load(d);t0=len(I);c=.004
  while len(I)>MAXT:
    P2,U2,I2=simplify(P,U,I,c)
    if len(I2)<=MAXT:P,U,I=P2,U2,I2;break
    c*=1.35
  zf=P[:,2].max();fz=zf-(zf-P[:,2].min())*.2;fy=P[P[:,2]>fz,1];ly=(fy.min()+fy.max())/2;lx=(P[:,0].min()+P[:,0].max())/2
  P=P-[lx,ly,zf];bw=(P[:,0].max()-P[:,0].min())/2
  mat={'tex':None,'col':[.12,.12,.13],'op':1.0}
  for m in glob.glob(d+'/*.mhmat'):
    for ln in open(m,errors='ignore'):
      p=ln.strip().split()
      if len(p)<2:continue
      if p[0]=='diffuseTexture':
        fn=os.path.basename(p[1].replace('\\','/'));c2=[f for f in os.listdir(d) if f.lower()==fn.lower()]
        if c2:mat['tex']=c2[0]
      if p[0]=='diffuseColor':mat['col']=[float(x) for x in p[1:4]]
      if p[0]=='opacity':
        v=float(p[1]);mat['op']=v if v>=.2 else 1.0
  tex=None
  if mat['tex']:
    im=Image.open(d+'/'+mat['tex']);im.thumbnail((256,256));tex='g%s.png'%n;im.save(OUT+'/'+tex,optimize=True)
  J=dict(id='g'+n,bw=round(float(bw),4),pos=np.round(P,4).tolist(),uv=np.round(U,4).tolist(),idx=I.ravel().tolist(),tex=tex,col=mat['col'],op=mat['op'])
  json.dump(J,open(OUT+'/g%s.json'%n,'w'),separators=(',',':'))
  print(n,'tris',t0,'->',len(I),'bw',round(bw,3),'tex',tex,'op',mat['op'],os.path.getsize(OUT+'/g%s.json'%n)//1024,'KB')
