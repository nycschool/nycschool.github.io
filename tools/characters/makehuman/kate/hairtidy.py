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
    # 머리선 높이(눈 높이 기준): 앞 0.58 → 관자놀이 0.38 → 귀 위 0.28 → 귀 뒤 0.12 → 뒤통수 아래 -0.45 → 목덜미 -0.85 (단위 dm)
    phi=np.arctan2(np.abs(B[:,0]),B[:,2]-c[2]); hl=np.interp(phi,[0,0.9,1.4,1.85,2.4,np.pi],[0.58,0.38,0.28,0.12,-0.45,-0.85])
    nat=np.clip((B[:,1]-ey-hl)/0.06+0.5,0,1)*(rn<2.2)*(B[:,1]>ey-1.0)
    cov=np.maximum(cov,nat)
    im=Image.open(D+'/'+bd['tex']).convert('RGB'); W,H=im.size; mk=Image.new('L',(W,H),0); dr=ImageDraw.Draw(mk)
    px=np.stack([U[:,0]*W,(1-U[:,1])*H],1)
    for t in I[cov[I].mean(1)>0.5]: dr.polygon([tuple(px[j]) for j in t],fill=255)
    mk=mk.filter(ImageFilter.MaxFilter(5)).filter(ImageFilter.GaussianBlur(W/300))
    ht=np.asarray(Image.open(D+'/'+h['tex']).convert('RGBA')).astype(float); m=ht[...,3]>120
    col=np.median(ht[m][:,:3],axis=0)*0.75                    # 머리 그림 중간색보다 조금 짙게(뿌리 그늘)
    a=np.asarray(mk).astype(float)[...,None]/255.*0.95; sk=np.asarray(im).astype(float)
    Image.fromarray((sk*(1-a)+col*a).clip(0,255).astype(np.uint8)).save(D+'/'+bd['tex'],quality=92)
    print('scalp painted',int(cov.sum()),'verts col',col.round())
json.dump(ms,open(p,'w'))
