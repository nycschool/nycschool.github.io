# 다른 머리(HAIR)를 쓸 때 머리 정리(2026-12-16 케이트2). build 다음, rig 전에 model.json에 돌린다.
# python3 hairtidy.py <model.json>   (환경 변수 SPIKE 0.10: 튀어나온 가닥 허용 폭, 0이면 안 함 / SCALP 1: 두피 칠하기, 0이면 안 함)
# ① 튀어나온 가닥: 머리 가운데에서 본 방향이 비슷한 이웃 머리카락 점들의 거리 중앙값보다 SPIKE 넘게 바깥에 있는 점을 안으로 당긴다(귀 높이 위만, 아래로 갈수록 약하게)
# ② 두피 드러남: 머리카락이 바깥에 덮고 있는 정수리·옆머리 피부(눈썹 위)를 머리색으로 칠한다. 가닥 사이로 살색 대신 머리색이 보이게
import sys,os,json,numpy as np
from PIL import Image,ImageDraw,ImageFilter
from scipy.spatial import cKDTree
p=sys.argv[1]; D=os.path.dirname(os.path.abspath(p)); ms=json.load(open(p)); d={m['name']:m for m in ms}
h=d['hair']; Hp=np.array(h['pos'],float); B=np.array(d['body']['pos'],float); top=B[:,1].max()
c=np.array([0,top-1.0,np.median(B[B[:,1]>top-1.5,2])])
E=np.array(d['eyes']['pos'],float); ey=E[:,1].mean()
SP=float(os.environ.get('SPIKE','0.10'))
if SP>0:
    r=Hp-c; rn=np.linalg.norm(r,axis=1); u=r/(rn[:,None]+1e-9)
    w=np.clip((Hp[:,1]-(ey-1.2))/0.8,0,1)                     # 귀 높이 위는 다 하고, 턱 아래 늘어진 머리는 손대지 않음
    k=min(60,len(Hp)); _,nb=cKDTree(u).query(u,k=k); med=np.median(rn[nb],axis=1)
    ex=np.clip(rn-(med+SP),0,None)*w; Hp=Hp-u*(ex*0.9)[:,None]
    print('spike pulled',int((ex>0.01).sum()),'max',round(float(ex.max()),3))
    # 늘어진 머리(눈 아래): 같은 둘레 방향·같은 높이 이웃보다 옆으로 SPIKE*1.2 넘게 뻗은 끝을 몸 쪽으로(가로로만) 당긴다
    hz=np.stack([Hp[:,0],np.zeros(len(Hp)),Hp[:,2]-c[2]],1); rc=np.linalg.norm(hz,axis=1); hu2=hz/(rc[:,None]+1e-9)
    phi=np.arctan2(Hp[:,0],Hp[:,2]-c[2]); key=np.stack([np.cos(phi)*1.5,np.sin(phi)*1.5,Hp[:,1]*0.5],1)
    w2=np.clip((ey-Hp[:,1])/0.6,0,1); _,nb=cKDTree(key).query(key,k=k); med=np.median(rc[nb],axis=1)
    ex2=np.clip(rc-(med+SP*1.2),0,None)*w2; Hp=Hp-hu2*(ex2*0.85)[:,None]
    print('ends pulled',int((ex2>0.01).sum()),'max',round(float(ex2.max()),3))
    h['pos']=Hp.round(5).tolist()
if os.environ.get('SCALP','1')!='0':
    bd=d['body']; U=np.array(bd['uv'],float); I=np.array(bd['idx']).reshape(-1,3)
    r=B-c; rn=np.linalg.norm(r,axis=1); u=r/(rn[:,None]+1e-9)
    hr=Hp-c; hn=np.linalg.norm(hr,axis=1); hu=hr/(hn[:,None]+1e-9)
    tr=cKDTree(hu); cov=np.zeros(len(B))
    cand=np.where((B[:,1]>ey+0.28)&(rn<2.2))[0]               # 눈썹 위 머리 살만
    for i,nb in zip(cand,tr.query_ball_point(u[cand],0.06)):  # 같은 방향(약 3.5도 안)에 피부보다 바깥쪽 머리카락이 있으면 덮인 곳
        if nb:
            dd=hn[nb]-rn[i]; cov[i]=1.0 if np.any((dd>-0.03)&(dd<0.7)) else 0.0
    # 정수리 면이 없는 머리(182 프렌치 단발 등)도 있어서, 보통 사람 머리선 위는 머리카락이 없어도 칠한다
    # 머리선 높이(눈 높이 기준): 앞 HL(0.60) → 관자놀이 0.38 → 귀 위 0.28 → 귀 뒤 0.12 → 뒤통수 아래 -0.45 → 목덜미 -0.85 (단위 dm)
    # 2026-12-16 안어색개선: 점 단위로 칠하면 이마까지 얼룩이 번져서, 그림 칸마다 3D 자리를 펴서 칠한다.
    #  머리선 아래(이마)는 칠하지 않고, 머리선은 가는 결이 위로 자라는 모양 + 머리선 아래로 듬성한 잔머리(WISP)
    HLF=float(os.environ.get('HL','0.60')); WISP=float(os.environ.get('WISP','0'))   # 2026-12-16 사용자: 잔머리 A(없음) 확정
    im=Image.open(D+'/'+bd['tex']).convert('RGB'); W,H=im.size; sk=np.asarray(im).astype(float)
    px=np.stack([U[:,0]*W-0.5,(1-U[:,1])*H-0.5],1)
    T=I[np.any((B[I][:,:,1]>ey-1.0)&(rn[I]<2.2),axis=1)]
    TY=np.full((H,W),np.nan); TP=np.zeros((H,W)); TC=np.zeros((H,W)); TX=np.zeros((H,W))
    for t in T:
        a_,b_,c_=px[t]; x0=int(max(0,np.floor(min(a_[0],b_[0],c_[0])))); x1=int(min(W-1,np.ceil(max(a_[0],b_[0],c_[0])))); y0=int(max(0,np.floor(min(a_[1],b_[1],c_[1])))); y1=int(min(H-1,np.ceil(max(a_[1],b_[1],c_[1]))))
        if x1<x0 or y1<y0: continue
        yy,xx=np.mgrid[y0:y1+1,x0:x1+1]; v0=b_-a_; v1=c_-a_; dn=v0[0]*v1[1]-v1[0]*v0[1]
        if abs(dn)<1e-12: continue
        qx=xx-a_[0]; qy=yy-a_[1]; l1=(qx*v1[1]-v1[0]*qy)/dn; l2=(v0[0]*qy-qx*v0[1])/dn; l0=1-l1-l2
        ins=(l0>=-0.02)&(l1>=-0.02)&(l2>=-0.02)
        if not ins.any(): continue
        P3=l0[...,None]*B[t[0]]+l1[...,None]*B[t[1]]+l2[...,None]*B[t[2]]
        TY[yy[ins],xx[ins]]=P3[ins][:,1]; TX[yy[ins],xx[ins]]=P3[ins][:,0]; TP[yy[ins],xx[ins]]=np.arctan2(P3[ins][:,0],P3[ins][:,2]-c[2])
        TC[yy[ins],xx[ins]]=(l0*cov[t[0]]+l1*cov[t[1]]+l2*cov[t[2]])[ins]
    ok=~np.isnan(TY); TYv=np.where(ok,TY,-99)
    hl=np.interp(np.abs(TP),[0,0.9,1.4,1.85,2.4,np.pi],[HLF,0.38,0.28,0.12,-0.45,-0.85]); s=TYv-ey-hl
    rng=np.random.default_rng(7); arc=TP*1.05                                  # 머리 둘레 길이(dm)
    def n1(step,seed):
        g=np.random.default_rng(seed).random(int(8/step)+3); x=(arc+4)/step; i=np.floor(x).astype(int); f=x-i; f=f*f*(3-2*f)
        return g[np.clip(i,0,len(g)-2)]*(1-f)+g[np.clip(i+1,0,len(g)-1)]*f
    nz=0.55*n1(0.012,1)+0.45*n1(0.005,2)                                          # 가는 머리 결(머리선을 따라 촘촘히 바뀜)
    ss=lambda e0,e1,x:np.clip((x-e0)/(e1-e0),0,1)**2*(3-2*np.clip((x-e0)/(e1-e0),0,1))
    ne=n1(0.035,4); base=ss(-0.035+0.04*(ne-0.5),0.05,s)                                         # 머리선: 결 따라 들쭉날쭉, 8mm쯤 부드럽게(안쪽은 꽉 칠함: 반투명이면 살색이 비쳐 회색 조각이 됨)
    ws=n1(0.009,3); wisp=WISP*np.clip((ws-0.62)/0.2,0,1)*ss(-0.08-0.04*ws,0.0,s)*(1-ss(0.0,0.05,s))   # 잔머리: 듬성한 가는 선, 머리선에서 아래로 갈수록 옅어짐(점처럼 보이지 않게 길이 방향으로 이어짐)   # 머리선 아래 듬성한 잔머리
    a=np.maximum(base,np.clip(TC,0,1)*ss(-0.04,0.02,s))
    yy_,xx_=np.mgrid[0:H,0:W]; uu=(xx_+0.5)/W; vv=1-(yy_+0.5)/H
    ee=np.minimum(((uu-0.852)/0.036)**2+((vv-0.636)/0.027)**2,((uu-0.852)/0.036)**2+((vv-0.342)/0.027)**2)
    ear=np.clip((1.35-ee)/0.35,0,1)                                            # 귀(MakeHuman 피부 그림의 귀 자리, 모든 인물 같음)는 칠하지 않음(묶은 머리에서 귀가 갈색이 되던 것)
    a=np.maximum(a,wisp)*ok*0.95*(1-ear)
    ht=np.asarray(Image.open(D+'/'+h['tex']).convert('RGBA')).astype(float); m=ht[...,3]>120
    col=np.median(ht[m][:,:3],axis=0)*0.62                    # 머리 그림 중간색보다 짙게(뿌리 그늘, 피부 반사광에 회색으로 뜨지 않게)
    colw=col*1.25                                            # 잔머리는 가늘어서 조금 밝게
    cc=np.where((wisp>base)[...,None],colw,col*(0.82+0.36*nz)[...,None])   # 결은 밝기로
    a=np.asarray(Image.fromarray((a*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(0.5))).astype(float)[...,None]/255.
    Image.fromarray((sk*(1-a)+cc*a).clip(0,255).astype(np.uint8)).save(D+'/'+bd['tex'],quality=92)
    # 칠한 두피는 피부처럼 반들거리지 않게: 거칠기 그림(초록 채널 × roughness 1). 피부 0.75, 머리 칠한 곳 1.0 (gallery.js가 body.rough를 읽음)
    rg=(0.52+0.48*np.clip(a[...,0]/0.6,0,1))*255   # 피부 0.52(enh.js 피부 값), 칠한 곳 1.0; Image.fromarray(rg.astype(np.uint8)).convert('RGB').save(D+'/skin_rough.png'); bd['rough']='skin_rough.png'
    print('scalp painted texels',int((a[...,0]>0.5).sum()),'col',col.round())
json.dump(ms,open(p,'w'))
