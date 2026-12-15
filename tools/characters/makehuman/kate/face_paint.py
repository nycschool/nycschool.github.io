# 케이트 얼굴 그림(theo/face_paint.py를 바탕으로, 높이를 눈 기준 상대값으로 바꾸고 아이라인·눈화장·볼터치를 더함, 2026-12-15 어려운일2).
# python3 face_paint.py <in.json> <out.json> [설정.json의 "paint" 또는 없음]   그림은 in.json 옆 skin.jpg → skin_f.jpg
import sys,json,os,numpy as np
from PIL import Image,ImageFilter
src,dst=sys.argv[1],sys.argv[2]
C={'W':2048,'brow':{},'shade':{},'lip':{},'eye':{},'blush':{},'stubble':0,'lash':1.0}
if len(sys.argv)>3:
    c=json.load(open(sys.argv[3])).get('paint',{})
    for k,v in c.items():
        if isinstance(v,dict): C[k].update(v)
        else: C[k]=v
D=os.path.dirname(os.path.abspath(src)); M=json.load(open(src)); ms={m['name']:m for m in M['meshes']}
B=ms['body']; P=np.array(B['pos'],float).reshape(-1,3); U=np.array(B['uv'],float).reshape(-1,2); I=np.array(B['idx']).reshape(-1,3)
W=H=C['W']; skin=np.asarray(Image.open(D+'/'+B['tex']).convert('RGB').resize((W,H),Image.LANCZOS)).astype(float)
# 이음매에서 끊기지 않게 같은 자리 점을 하나로 묶어 법선·오목함을 구한다
key=np.round(P*2000).astype(np.int64); _,inv=np.unique(key,axis=0,return_inverse=True); inv=inv.ravel(); nw=inv.max()+1
Pw=np.zeros((nw,3)); Pw[inv]=P; Iw=inv[I]
fn=np.cross(Pw[Iw[:,1]]-Pw[Iw[:,0]],Pw[Iw[:,2]]-Pw[Iw[:,0]]); Nw=np.zeros((nw,3))
for j in range(3): np.add.at(Nw,Iw[:,j],fn)
Nw/=np.linalg.norm(Nw,axis=1,keepdims=True)+1e-12
sm=np.zeros((nw,3)); cnt=np.zeros(nw)
for a,b in ((0,1),(1,2),(2,0)):
    np.add.at(sm,Iw[:,a],Pw[Iw[:,b]]); np.add.at(cnt,Iw[:,a],1); np.add.at(sm,Iw[:,b],Pw[Iw[:,a]]); np.add.at(cnt,Iw[:,b],1)
cav=np.sum((sm/np.maximum(cnt,1)[:,None]-Pw)*Nw,1)       # +면 오목
def vsmooth(v,n):
    for _ in range(n):
        s=np.zeros_like(v); 
        for a,b in ((0,1),(1,2),(2,0)): np.add.at(s,Iw[:,a],v[Iw[:,b]]); np.add.at(s,Iw[:,b],v[Iw[:,a]])
        v=0.5*v+0.5*s/np.maximum(cnt,1)
    return v
cav=vsmooth(cav,3)
N=Nw[inv]; CV=cav[inv]
# 머리 삼각형을 그림 좌표로 펴서 칸마다 3D 자리·법선·오목함을 적는다
E_=np.array(ms['eyes']['pos'],float).reshape(-1,3); El=E_[E_[:,0]>0]; ex,ey,ez=El.mean(0); ew=(El[:,0].max()-El[:,0].min())
head=np.all(P[I][:,:,1]>ey-1.35,axis=1); T=I[head]
pos=np.zeros((H,W,3)); nor=np.zeros((H,W,3)); cvm=np.zeros((H,W)); mask=np.zeros((H,W),bool)
px=np.stack([U[:,0]*W-0.5,(1-U[:,1])*H-0.5],1)
for t in T:
    a,b,c=px[t]; x0=int(max(0,np.floor(min(a[0],b[0],c[0]))-1)); x1=int(min(W-1,np.ceil(max(a[0],b[0],c[0]))+1)); y0=int(max(0,np.floor(min(a[1],b[1],c[1]))-1)); y1=int(min(H-1,np.ceil(max(a[1],b[1],c[1]))+1))
    if x1<x0 or y1<y0: continue
    xs,ys=np.meshgrid(np.arange(x0,x1+1),np.arange(y0,y1+1)); den=(b[1]-c[1])*(a[0]-c[0])+(c[0]-b[0])*(a[1]-c[1])
    if abs(den)<1e-9: continue
    w0=((b[1]-c[1])*(xs-c[0])+(c[0]-b[0])*(ys-c[1]))/den; w1=((c[1]-a[1])*(xs-c[0])+(a[0]-c[0])*(ys-c[1]))/den; w2=1-w0-w1
    e=-0.6/max(1,np.sqrt(abs(den))); ok=(w0>=e)&(w1>=e)&(w2>=e)       # 이음매 틈이 안 생기게 조금 넓게
    if not ok.any(): continue
    yy,xx=ys[ok],xs[ok]; ww=np.stack([w0[ok],w1[ok],w2[ok]],1)
    pos[yy,xx]=ww@P[t]; nor[yy,xx]=ww@N[t]; cvm[yy,xx]=ww@CV[t]; mask[yy,xx]=True
x,y,z=pos[...,0],pos[...,1],pos[...,2]; ax=np.abs(x)
ss=lambda v,a,b:(lambda t:t*t*(3-2*t))(np.clip((v-a)/(b-a),0,1))
out=skin.copy()
# ---- 1) 음영: 위·앞에서 오는 빛 + 오목한 곳(눈두덩·볼·턱 아래)을 어둡게. 골격 차이가 눈에 보이게 한다
sh=dict(k=0.34,cav=0.5,c0=0.012,warm=0.5,jaw=0.0,cheek=0.0,socket=0.0); sh.update(C['shade'])
L=np.array([0,0.5,0.86]); nn=nor/(np.linalg.norm(nor,axis=2,keepdims=True)+1e-9); lam=np.clip(nn@L,0,1)
m=1+sh['k']*(lam-0.8)-sh['cav']*np.clip(cvm/sh['c0'],-0.6,1)*0.22
# 눈두덩 그늘(깊은 눈): 눈과 눈썹 사이
m-=sh['socket']*np.exp(-(((ax-ex)/(ew*0.62))**2+((y-(ey+0.075))/0.055)**2))*(z>ez-0.3)
# 볼 아래 그늘(광대 밑) — 얼굴이 갸름해 보임
m-=sh['cheek']*np.exp(-(((ax-0.52)/0.16)**2+((y-(ey-0.42))/0.13)**2))*(z>ez-0.7)
# 턱선 아래 그늘
m-=sh['jaw']*ss(-nn[...,1],0.15,0.7)*(y<ey-0.45)
fade=ss(y,ey-1.25,ey-0.95); m=1+(m-1)*fade
dark=np.clip(1-m,0,1)
out*=m[...,None]; out*=1-dark[...,None]*sh['warm']*np.array([0.0,0.10,0.16])   # 그늘은 붉은 갈색 쪽으로
# ---- 2) 입술 색
lp=dict(sat=1.0,dark=0.0,mul=[1,1,1]); lp.update(C['lip'])
if lp['sat']!=1.0 or lp['dark'] or lp['mul']!=[1,1,1]:
    r,g,b=skin[...,0],skin[...,1],skin[...,2]; lipw=ss(r-(g+b)/2,38,62)*(np.abs(y-(ey-0.66))<0.2)*(ax<0.32)*(z>ez-0.2)
    lipw=np.asarray(Image.fromarray((lipw*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(2))).astype(float)/255
    g_=out.mean(2,keepdims=True); o2=(g_+(out-g_)*lp['sat'])*(1-lp['dark'])*np.array(lp['mul'],float); out=out*(1-lipw[...,None])+o2*lipw[...,None]
# ---- 3) 수염 자국(옅게)
if C['stubble']:
    rng=np.random.default_rng(3); nz=rng.random((H,W)); st=ss(ey-0.50-y,0,0.12)*ss(y,ey-1.05,ey-0.85)*(z>ez-1.0)
    st*=1-np.exp(-((ax/0.2)**2+((y-(ey-0.68))/0.07)**2))*0.6     # 입술은 빼고
    st=np.asarray(Image.fromarray((np.clip(st,0,1)*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(5))).astype(float)/255
    a=C['stubble']*st*(0.75+0.5*nz); out=out*(1-a[...,None])+np.array([118,96,82])*a[...,None]
# ---- 3.5) 눈화장: 속눈썹 뿌리를 따라 아이라인, 그 위로 번지는 눈두덩 그늘, 아래 속눈썹 선, 볼터치
em=dict(liner=0.0,lw=0.016,wing=0.0,shadow=0.0,sh_h=0.09,sh_col=[92,70,62],under=0.0,inner=0.0); em.update(C['eye'])
if (em['liner'] or em['shadow'] or em['under']) and 'lashes' in ms:
    from scipy.spatial import cKDTree
    Lq=np.array(ms['lashes']['pos'],float).reshape(-1,3)
    # 속눈썹 뿌리 = 피부에 붙은 점(몸 점과 가까운 것)
    bt=cKDTree(P[P[:,1]>ey-0.4]); dd,_=bt.query(Lq); root=Lq[dd<np.percentile(dd,45)]
    lx=np.abs(root[:,0]); mid=np.polyval(np.polyfit(lx,root[:,1],2),lx)      # 위·아래 속눈썹을 가르는 가운데 선
    up=root[root[:,1]>=mid]; lo=root[root[:,1]<mid]
    q=np.stack([ax,y,z],-1)[mask]
    def dist(R):
        o=np.full((H,W),9.0); R2=R.copy(); R2[:,0]=np.abs(R2[:,0]); o[mask]=cKDTree(R2).query(q)[0]; return o
    du=dist(up); dl=dist(lo) if len(lo)>3 else np.full((H,W),9.0)
    xo=np.abs(up[:,0]).max(); xi=np.abs(up[:,0]).min()
    above=ss(y-(ey-0.02),0,0.03)
    a_sh=em['shadow']*np.exp(-(du/em['sh_h'])**2)*above*(1-0.5*ss(ax,xo,xo+0.12))*ss(ax,xi-0.06,xi+0.02)
    a_ln=em['liner']*(1-ss(du,em['lw']*0.6,em['lw']*1.6))*(0.55+0.45*ss(ax,xi,xi+0.12))
    if em['wing']:      # 눈꼬리 바깥 위로 살짝 뺀 선
        wx=ax-xo; ycor=up[np.abs(up[:,0]).argmax(),1]; a_ln=np.maximum(a_ln,em['liner']*ss(wx,-0.02,0.0)*(1-ss(wx,em['wing']*0.6,em['wing']))*(1-ss(np.abs(y-(ycor+wx*0.55)),0.006,0.02)))
    a_un=em['under']*(1-ss(dl,0.008,0.03))*ss(ax,xi+0.08,xi+0.16)
    for a,col in ((a_sh,em['sh_col']),(a_un,[70,50,44]),(a_ln,[26,18,16])):
        a=np.asarray(Image.fromarray((np.clip(a,0,1)*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.2))).astype(float)/255*mask
        out=out*(1-a[...,None])+np.array(col,float)*a[...,None]
bl=dict(a=0.0,col=[226,120,118],x=0.56,dy=-0.30,rx=0.20,ry=0.13); bl.update(C['blush'])
if bl['a']:
    a=bl['a']*np.exp(-(((ax-bl['x'])/bl['rx'])**2+((y-(ey+bl['dy']))/bl['ry'])**2))*(z>ez-0.6)*mask
    out=out*(1-a[...,None])+np.array(bl['col'],float)*a[...,None]
# ---- 4) 눈썹: 원래 눈썹 자리(눈썹 물체)를 따라, 굵기·기울기·짙기를 정해 털 결로 그린다
bw=dict(on=1,thick=0.075,taper=0.38,dy=0.0,flat=0.3,tilt=0.0,xin=0.0,xout=0.01,col=[96,70,44],a=0.88,soft=0.016,inner_h=0.8,gap=0.022,arch=0.0)
bw.update(C['brow'])
if bw['on'] and 'brows' in ms:
    Q=np.array(ms['brows']['pos'],float).reshape(-1,3); Q=Q[Q[:,0]>0]
    bw['x0']=Q[:,0].min()+bw['xin']; bw['x1']=Q[:,0].max()+bw['xout']
    xs=np.linspace(Q[:,0].min()+0.02,Q[:,0].max()-0.02,10); cy=[]
    for a in xs:
        s=Q[np.abs(Q[:,0]-a)<0.05]; cy.append((s[:,1].min()+s[:,1].max())/2)
    pc=np.polyfit(xs,cy,2); pl=np.polyfit(xs,cy,1); xm=(bw['x0']+bw['x1'])/2
    cf=lambda v: np.polyval(pc,v)+(np.polyval(pl,v)-np.polyval(pc,v))*bw['flat']+bw['dy']+bw['tilt']*(v-xm)+bw['arch']*np.exp(-(((v-bw['x0'])/(bw['x1']-bw['x0'])-0.66)/0.22)**2)   # arch: 바깥 1/3 지점이 솟는 아치
    tf=lambda v:(lambda t: bw['thick']*(bw['inner_h']+(1-bw['inner_h'])*ss(t,0,0.25))*(1-(1-bw['taper'])*ss(t,0.5,1.0)))(np.clip((v-bw['x0'])/(bw['x1']-bw['x0']),0,1))
    Lq=np.array(ms['lashes']['pos'],float).reshape(-1,3); Lq=Lq[Lq[:,0]>0]; xe=np.linspace(Lq[:,0].min(),Lq[:,0].max(),12)
    lift=max(0,(Lq[:,1].max()+bw['gap'])-np.min(cf(xe)-tf(xe)/2)); bw['dy']+=lift      # 눈썹 아래 끝이 눈꺼풀을 덮지 않게
    cyl=cf(ax)
    t=np.clip((ax-bw['x0'])/(bw['x1']-bw['x0']),0,1)
    th=tf(ax)   # 안쪽 굵고 꼬리로 갈수록 가늘게
    dyv=(y-cyl)/np.maximum(th/2,1e-6)
    body=np.clip((1-np.abs(dyv))*th/2/bw['soft'],0,1)
    endw=ss(ax,bw['x0']-0.012,bw['x0']+0.035)*(1-ss(ax,bw['x1']-0.08,bw['x1']+0.01))
    # 털 결: 안쪽은 위로, 바깥은 옆으로 눕는 줄무늬
    ang=np.radians(62-50*t); sc=ax*np.sin(ang)-y*np.cos(ang)
    rng=np.random.default_rng(7); tab=rng.random(4096)
    def n1(v,f): q=v*f; i=np.floor(q).astype(int); fr=q-i; return tab[i%4096]*(1-fr)+tab[(i+1)%4096]*fr
    hairs=0.55+0.45*(0.6*n1(sc,95)+0.4*n1(sc+x*0.3,210))
    al=np.clip(body*endw*hairs*1.25,0,1)*bw['a']*(z>ez-0.4)*mask
    al=np.asarray(Image.fromarray((al*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(0.7))).astype(float)/255
    out=out*(1-al[...,None])+np.array(bw['col'],float)*al[...,None]*(0.85+0.3*hairs[...,None])
    M['meshes']=[mm for mm in M['meshes'] if mm['name']!='brows']       # 눈썹 물체는 뺀다(그림으로 대신)
if C.get('lash',1.0)!=1.0 and 'lashes' in ms:
    la=np.asarray(Image.open(D+'/'+ms['lashes']['tex']).convert('RGBA')).astype(float); la[...,3]=np.clip(la[...,3]*C['lash'],0,255); la[...,:3]*=0.6
    Image.fromarray(la.astype(np.uint8),'RGBA').save(os.path.dirname(os.path.abspath(dst))+'/lash_f.png'); ms['lashes']['tex']='lash_f.png'
out=np.where(mask[...,None],out,skin)
Image.fromarray(np.clip(out,0,255).astype(np.uint8)).save(os.path.dirname(os.path.abspath(dst))+'/skin_f.jpg',quality=92)
ms['body']['tex']='skin_f.jpg'; json.dump(M,open(dst,'w'),separators=(',',':')); print('lift',round(lift,3) if bw['on'] else 0,'painted',int(mask.sum()),'texels; eye',round(ex,3),round(ey,3),'ew',round(ew,3))
