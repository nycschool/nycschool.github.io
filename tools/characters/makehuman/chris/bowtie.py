# 나비넥타이(직접 만듦): 깃 아래 목 앞에 날개 둘 + 매듭. 뼈 무게는 가까운 옷 점에서
# python3 bowtie.py <모델.json> <결과.json> <출력폴더>   환경: BT_Y 높이, BT_Z 앞, BT_W 반폭, BT_H 날개 끝 반높이, BT_COL 색 r,g,b
import json,sys,os,numpy as np
from PIL import Image,ImageFilter
src,dst,od=sys.argv[1:4]; E=lambda k,v:float(os.environ.get(k,v))
CY,CZ,HW,HH=E('BT_Y','7.13'),E('BT_Z','1.25'),E('BT_W','0.34'),E('BT_H','0.16')
COL=[float(c) for c in os.environ.get('BT_COL','140,184,230').split(',')]
m=json.load(open(src)); g=lambda n:[p for p in m['meshes'] if p['name']==n][0]
pos=[];uv=[];idx=[]
NA,NB=10,8
def wing(sg):
    for face,dz in ((0,0.0),(1,-0.05)):
        b0=len(pos)
        for i in range(NA+1):
            a=i/NA; x=sg*(0.05+a*(HW-0.05))
            h=0.05+(HH-0.05)*a**0.6*(1-0.18*np.sin(np.pi*a)**2)       # 가운데 살짝 잘록
            for j in range(NB+1):
                b=-1+2*j/NB; y=CY+b*h*(1-0.15*a*abs(b))
                z=CZ+dz+0.06*np.sin(np.pi*a)*(1-b*b)-0.02*a           # 볼록하게
                pos.append([x,y,z]); uv.append([0.5+sg*a*0.45, j/NB])
        for i in range(NA):
            for j in range(NB):
                p=b0+i*(NB+1)+j; q=p+NB+1
                t=[p,q,q+1,p,q+1,p+1]
                if (sg>0)==(face==1): t=[p,q+1,q,p,p+1,q+1]
                idx.extend(t)
wing(1); wing(-1)
# 매듭: 둥근 띠
b0=len(pos); NT=12
for i in range(NT+1):
    t=i/NT*2*np.pi
    for k,yy in enumerate((-0.075,0.075)):
        pos.append([0.065*np.sin(t),CY+yy,CZ-0.02+0.045*np.cos(t)+0.04]); uv.append([0.5,0.5])
for i in range(NT):
    p=b0+2*i; idx.extend([p,p+3,p+1,p,p+2,p+3])
pos=np.array(pos)
def wts(mesh):
  P=np.array(mesh['pos'],float).reshape(-1,3); si=np.array(mesh['skinIndex']).reshape(-1,4); sw=np.array(mesh['skinWeight']).reshape(-1,4); return P,si,sw
SP,Ssi,Ssw=wts(g('suit'))
from scipy.spatial import cKDTree
_,nn=cKDTree(SP).query(pos,k=6)
nb=len(m['bones']); W=np.zeros((len(pos),nb))
for c in range(6):
  for q in range(4): np.add.at(W,(np.arange(len(pos)),Ssi[nn[:,c],q]),Ssw[nn[:,c],q]/6)
o=np.argsort(-W,1)[:,:4]; w=np.take_along_axis(W,o,1); w/=w.sum(1,keepdims=True)
# 그림: 가운데(매듭 쪽)로 갈수록 주름 그늘
H,Wd=128,128; yy,xx=np.mgrid[0:H,0:Wd]/128.
fold=1-0.28*np.exp(-((xx-0.5)/0.12)**2)+0.06*np.sin(yy*np.pi*3)*np.exp(-((xx-0.5)/0.25)**2)
col=np.array(COL)*fold[...,None]
Image.fromarray(np.clip(col,0,255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1)).save(od+'/bowtie.jpg',quality=90)
pos_out=pos.tolist() if isinstance(g('suit')['pos'][0],list) else pos.reshape(-1).tolist()
uv_out=uv if isinstance(g('suit')['uv'][0],list) else np.array(uv).reshape(-1).tolist()
m['meshes'].append({'name':'bowtie','pos':pos_out,'uv':uv_out,'idx':idx,'tex':'bowtie.jpg','alpha':False,'order':0,
  'skinIndex':o.reshape(-1).tolist(),'skinWeight':w.reshape(-1).tolist()})
json.dump(m,open(dst,'w'),separators=(',',':')); print('bowtie verts',len(pos),'tris',len(idx)//3)
