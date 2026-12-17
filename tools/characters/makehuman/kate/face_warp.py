# 얼굴 모양 직접 다듬기(조절값만으로는 사진처럼 안 바뀌어서, 2026-12-15 어려운일2).
# python3 face_warp.py <kate.json(rig·expr 뒤, 머리띠 전)> <설정.json의 "warp">
# 머리 둘레 공간을 부드럽게 휘어 몸·눈·눈썹·속눈썹·이·혀·머리카락을 같은 식으로 옮긴다(서로 계속 맞음).
# 기준점(눈·입·턱)은 모델에서 재므로 다른 인물에도 쓸 수 있다. 값 0은 '안 함'.
import sys,json,numpy as np
p=sys.argv[1]; W=dict(eye=1.0,eye_dx=0.0,eye_dy=0.0,tilt=0.0,eye_w=1.0,mid=0.0,chin_h=0.0,chin_w=0.0,jaw=0.0,cheek=0.0,nose_w=0.0,nose_z=0.0,nose_up=0.0,
       mouth_w=0.0,mouth_up=0.0,lip=0.0,brow_dy=0.0,fore=0.0,temple=0.0,gonial=0.0,lid=0.0,bake={},lowlip=0.0,sil=None,chin_z=0.0,under=0.0,head_w=1.0,side=0.0,head_s=1.0)
if len(sys.argv)>2: W.update(json.load(open(sys.argv[2])).get('warp',{}))
M=json.load(open(p)); d={m['name']:m for m in M['meshes']}
ss=lambda t:(lambda u:u*u*(3-2*u))(np.clip(t,0,1)); g=lambda r2:np.exp(-r2)
B=np.array(d['body']['pos'],float).reshape(-1,3); E=np.array(d['eyes']['pos'],float).reshape(-1,3)
ec=E[E[:,0]>0].mean(0); ex,ey,ez=ec; er=(E[E[:,0]>0][:,0].max()-E[E[:,0]>0][:,0].min())/2
ctr=B[(np.abs(B[:,0])<0.05)&(B[:,2]>ez-0.6)&(B[:,1]<ey-0.3)&(B[:,1]>ey-1.6)]
ys=np.arange(ey-1.5,ey-0.6,0.02); fz=np.array([ctr[np.abs(ctr[:,1]-y)<0.04][:,2].max() if (np.abs(ctr[:,1]-y)<0.04).any() else 0 for y in ys])
chin=ys[np.nonzero(fz>ez-0.25)[0][0]]                      # 턱끝(앞면이 시작되는 높이)
my=np.array(d['teeth']['pos'],float).reshape(-1,3)[:,1].mean()-0.07   # 입술 사이
ny=ey-0.24                                                   # 코끝 높이쯤
print('landmarks eye',ec.round(3),'r',round(er,3),'mouth',round(my,3),'chin',round(chin,3))
def field(P):
    P=P.copy(); x,y,z=P[:,0].copy(),P[:,1].copy(),P[:,2].copy(); ax=np.abs(x); sx=np.where(x>=0,1.0,-1.0); D=np.zeros_like(P)
    front=ss((z-(ez-1.0))/0.6)                               # 얼굴 앞쪽만(뒤통수는 그대로)
    neck=ss((y-(chin-0.75))/0.6)                             # 목 아래로 갈수록 0
    if W['head_w']!=1: D[:,0]-=x*(1-W['head_w'])*ss((y-(chin-0.5))/0.5)      # 머리 전체 가로 폭(귀·머리카락까지 같이, 목 아래는 그대로)
    # 1) 가운데 얼굴 줄이기: 눈 아래~코 사이를 접어 코·입·턱을 위로
    if W['mid']: D[:,1]+=W['mid']*ss((ey-0.20-y)/0.40)*neck
    # 2) 턱: 높이 줄이고(입 아래를 위로) 폭 좁히기
    if W['chin_h']: D[:,1]+=W['chin_h']*ss((my-0.12-y)/0.30)*neck*front
    if W['chin_w']:
        t=ss((my+0.05-y)/0.40)*ss((y-(chin-0.35))/0.3)*front; D[:,0]-=sx*ax*W['chin_w']*t
    if W['chin_z']: D[:,2]+=W['chin_z']*g((x/0.22)**2+((y-(chin+0.10))/0.13)**2)*front      # 턱끝을 앞으로(옆모습에서 턱이 또렷하게)
    if W['under']: D[:,1]+=W['under']*g((x/0.45)**2+((y-(chin-0.12))/0.14)**2+((z-(ez-0.45))/0.45)**2)   # 턱 밑 살 올려붙이기
    # 3) 턱선(광대 아래~턱)을 안으로: 하트형
    if W['jaw']:
        t=ss((ey-0.05-y)/0.95)*ss((y-(chin-0.45))/0.45)*ss((z-(ez-1.5))/0.7); D[:,0]-=sx*W['jaw']*t*ax*ss(ax/0.5)
    if W['gonial']:      # 귀밑 턱 모서리(귓불 포함)를 안으로: 정면에서 볼 옆이 불룩 튀어나오지 않게
        t=g(((y-(ey-0.42))/0.30)**2)*ss((ez-0.35-z)/0.3)*ss((z-(ez-1.3))/0.3)*ss((ax-0.45)/0.2); D[:,0]-=sx*W['gonial']*t*ax
    # 4) 광대 넓게(눈 아래 바깥쪽)
    if W['cheek']:       # 광대: +면 넓게, -면 들어가게(옆으로 좁히고 앞으로 나온 것도 조금 눌러 줌)
        wc=ss((ax-0.30)/0.40)*g(((y-(ey-0.28))/0.40)**2)*ss((z-(ez-1.45))/0.5)*(0.35+0.65*ss((ey-0.10-y)/0.16))   # 눈높이~입 높이 옆선 전체를 넓게(좁은 범위만 누르면 볼이 움푹 패임)   # 눈 둘레는 건드리지 않음(눈알이 드러남)
        D[:,0]+=sx*W['cheek']*wc*(ax/0.7); D[:,2]+=min(W['cheek'],0)*0.3*wc*front*g(((ax-0.55)/0.2)**2)
    if W['side']:        # 눈 양옆(눈높이 옆선: 눈꼬리 바깥~귀 앞)이 튀어나온 것을 안으로. 눈 자체는 그대로
        ws=ss((ax-0.40)/0.35)*g(((y-(ey+0.02))/0.26)**2)*ss((z-(ez-1.5))/0.5); D[:,0]-=sx*W['side']*ws*(ax/0.75)
    if W['temple']: D[:,0]-=sx*W['temple']*g(((ax-0.75)/0.25)**2+((y-(ey+0.45))/0.30)**2)*front
    # 5) 코: 폭·앞으로 나온 정도 줄이고 코끝 살짝 들기
    wn=g((x/0.20)**2+((y-ny)/0.20)**2)*ss((z-(ez+0.05))/0.15)
    if W['nose_w']: D[:,0]-=x*W['nose_w']*wn
    if W['nose_z']: D[:,2]-=W['nose_z']*wn*np.clip(z-(ez+0.12),0,None)/0.25
    if W['nose_up']: D[:,1]+=W['nose_up']*g((x/0.16)**2+((y-(ny-0.05))/0.10)**2)*ss((z-(ez+0.15))/0.15)
    # 6) 입: 넓게, 위로, 입술 도톰하게(앞으로)
    wm=g((x/0.42)**2+((y-my)/0.16)**2)*ss((z-(ez-0.25))/0.2)
    if W['mouth_w']: D[:,0]+=x*W['mouth_w']*wm
    if W['mouth_up']: D[:,1]+=W['mouth_up']*wm
    if W['lowlip']: wl=W['lowlip']*g((x/0.26)**2+((y-(my-0.10))/0.07)**2)*ss((z-(ez+0.0))/0.15); D[:,2]-=wl; D[:,1]+=wl*0.5   # 아랫입술 얇게
    if W['lip']: D[:,2]+=W['lip']*g((x/0.30)**2+((y-my)/0.09)**2)*ss((z-(ez+0.05))/0.15)
    # 7) 이마 낮추기(눈썹 위를 아래로 조금 접음) — 머리카락·머리띠도 같이 내려옴
    if W['fore']: D[:,1]-=W['fore']*ss((y-(ey+0.30))/0.5)
    # 8) 눈: 크게(눈 중심 둘레로 키움), 사이 넓게, 눈꼬리 올림
    for s in (1,-1):
        c=np.array([s*ex,ey,ez]); v=P-c
        w=g((v[:,0]/(er*1.9*W['eye_w']))**2+(v[:,1]/(er*1.45))**2+(v[:,2]/(er*2.6))**2)*(sx==s)
        D[:,0]+=(W['eye']-1)*v[:,0]*w+s*W['eye_dx']*w; D[:,1]+=(W['eye']-1)*v[:,1]*w+W['eye_dy']*w; D[:,2]+=(W['eye']-1)*v[:,2]*w*0.5
        if W['tilt']: D[:,1]+=W['tilt']*(s*v[:,0])*w       # 바깥이 올라가고 안쪽이 내려감
    if W['brow_dy']: D[:,1]+=W['brow_dy']*g(((ax-ex)/0.36)**2+((y-(ey+0.24))/0.13)**2)*front
    return D
bake=dict(W['bake'])
if W['lid']: bake.update({'eye-left-closure':W['lid'],'eye-right-closure':W['lid']})   # 눈꺼풀을 살짝 내려 아몬드 눈매로
for m in M['meshes']:                                        # 표정 일부를 기본 얼굴에 굳힘(입꼬리 등)
    for k,wt in bake.items():
        mo=m.get('morph',{}).get(k)
        if mo is None or not wt: continue
        P=np.array(m['pos'],float); sh=P.shape; P=P.reshape(-1,3); P[np.array(mo['i'])]+=wt*np.array(mo['d'],float).reshape(-1,3); m['pos']=P.round(5).reshape(sh).tolist()
for m in M['meshes']:
    if m['name'] in('suit','shoes'): continue
    P=np.array(m['pos'],float).reshape(-1,3); head=P[:,1]>chin-0.8
    if not head.any(): continue
    if m['name']=='eyes':
        D=np.zeros_like(P)                                   # 눈알은 찌그러지지 않게 통째로: 둘레 살과 같은 이동 + 고른 확대
        for s in (1,-1):
            k=np.sign(P[:,0])==s; c=np.array([[s*ex,ey,ez]]); D0=field(c)[0]; v=P[k]-c
            D[k]=D0+(W['eye']-1)*v*np.array([1,1,0.5]); D[k,2]-=(W['eye']-1)*er*0.25   # 커진 눈알이 눈꺼풀을 뚫지 않게 살짝 뒤로
    else: D=field(P)
    D[~head]=0; P2=P+D; m['pos']=P2.round(5).reshape(np.array(m['pos']).shape).tolist()
    if 'morph' in m and W['eye']!=1:                          # 눈 감기 같은 표정도 커진 만큼 크게
        for k,mo in m['morph'].items():
            if 'eye' not in k: continue
            i=np.array(mo['i']); dl=np.array(mo['d'],float).reshape(-1,3); v=P[i]; w=0
            for s in (1,-1): w=w+g(((v[:,0]-s*ex)/(er*1.9))**2+((v[:,1]-ey)/(er*1.45))**2)
            dl*=(1+(W['eye']-1)*w)[:,None]; mo['d']=dl.round(5).reshape(np.array(mo['d']).shape).tolist()
# 9) 얼굴 윤곽선 맞추기: 높이마다 앞얼굴 반폭을 재서 목표 곡선(눈높이 폭 대비 비율)에 맞춘다. sil=[[t,비율],...] t 0=눈 1=턱끝
if W['sil']:
    B=np.array(d['body']['pos'],float).reshape(-1,3); E=np.array(d['eyes']['pos'],float).reshape(-1,3); ey=E[:,1].mean(); ez=E[:,2].mean()
    ctr=B[(np.abs(B[:,0])<0.05)&(B[:,2]>ez-0.6)&(B[:,1]<ey-0.3)&(B[:,1]>ey-1.6)]
    ys=np.arange(ey-1.5,ey-0.6,0.02); fz=np.array([ctr[np.abs(ctr[:,1]-y)<0.04][:,2].max() if (np.abs(ctr[:,1]-y)<0.04).any() else 0 for y in ys]); chin=ys[np.nonzero(fz>ez-0.25)[0][0]]
    F=B[(B[:,2]>ez-0.62)&(B[:,1]>chin-0.1)&(B[:,1]<ey+0.2)]; yy=np.linspace(chin-0.05,ey+0.1,60)
    hf=np.array([np.abs(F[np.abs(F[:,1]-v)<0.035][:,0]).max() if (np.abs(F[:,1]-v)<0.035).any() else 0.05 for v in yy]); w0=np.interp(ey,yy,hf)   # 눈높이 앞얼굴 반폭
    G=B[(B[:,2]>ez-1.3)&(B[:,1]>chin-0.1)&(B[:,1]<ey+0.2)]     # 정면에서 보이는 윤곽(귀·귀밑 턱 모서리까지)
    hw=np.array([np.abs(G[np.abs(G[:,1]-v)<0.035][:,0]).max() if (np.abs(G[:,1]-v)<0.035).any() else 0.05 for v in yy])
    hw=np.convolve(np.pad(hw,2,'edge'),np.ones(5)/5,'valid')
    cp=np.array(W['sil'],float); tt=(ey-yy)/(ey-chin); tgt=w0*np.interp(tt,cp[:,0],cp[:,1]); tgt=np.convolve(np.pad(tgt,3,'edge'),np.ones(7)/7,'valid')
    dlt=np.where((tt>=-0.05)&(tt<=0.97),tgt-hw,0.0); dlt=np.convolve(np.pad(dlt,2,'edge'),np.ones(5)/5,'valid')
    print('sil w0',round(w0,3),'max in',round(dlt.min(),3),'max out',round(dlt.max(),3))
    for m in M['meshes']:
        if m['name'] in('suit','shoes','eyes','teeth','tongue'): continue
        P=np.array(m['pos'],float); sh=P.shape; P=P.reshape(-1,3); x,y,z=P.T; ax=np.abs(x)
        h=np.interp(y,yy,hw); dd=np.interp(y,yy,dlt,left=0,right=0)
        w=ss((ax/h-0.5)/0.5)*ss((z-(ez-1.45))/0.5)
        if m['name']=='hair': w=w*ss((z-(ez-0.95))/0.4)*ss((ey+0.1-y)/0.2)    # 머리카락은 볼 옆 앞가닥만 따라옴(뒤·위는 그대로: 머리띠를 뚫지 않게)
        ax2=ax+dd*w*np.minimum(ax/h,1.3)
        if m['name']!='hair':                                # 귀는 윤곽 안쪽으로 더 눌러 머리카락 밑에 숨김
            lim=np.interp(y,yy,tgt)*0.84; ear=ss((ez-0.55-z)/0.2)*ss((z-(ez-1.5))/0.3)*ss((y-(ey-0.55))/0.15)*(1-ss((y-(ey+0.3))/0.2))
            ax2=ax2-np.clip(ax2-lim,0,None)*ear
        P[:,0]=np.sign(x)*ax2; m['pos']=P.round(5).reshape(sh).tolist()
# 10) 머리 전체 크기(2026-12-16 케이트3: 사용자 '머리가 너무 작다'): 목 가운데를 중심으로 머리·머리카락·눈 등을 고르게 키움, 목에서 부드럽게 이어짐
import os
HS=float(os.environ.get('HEAD_S',W['head_s']))
if HS!=1:
    piv=np.array([0.0,chin-0.45,ez-0.85])
    for m in M['meshes']:
        if m['name']=='shoes': continue
        P=np.array(m['pos'],float); sh=P.shape; P=P.reshape(-1,3); w=ss((P[:,1]-(chin-0.95))/0.55)[:,None]
        if not (w>0).any(): continue
        m['pos']=(P+(HS-1)*(P-piv)*w).round(5).reshape(sh).tolist()
        for k,mo in m.get('morph',{}).items():                  # 표정도 같이 크게
            i=np.array(mo['i']); dl=np.array(mo['d'],float); s0=dl.shape; dl=dl.reshape(-1,3)
            dl*=(1+(HS-1)*w[i]); mo['d']=dl.round(5).reshape(s0).tolist()
    print('head_s',HS)
json.dump(M,open(p,'w'),separators=(',',':')); print('warp ok')
