# 크리스 그림: OUTFIT=A|B|C|D python3 tex_chris.py <기본재료 sys> <출력>
# 척 베이스 느낌(가십걸 6시즌 장면 참고): A 파란 체크 블레이저+하늘색 나비넥타이 / B 차콜 줄무늬 정장+라일락 넥타이 / C 학교 네이비 블레이저+버건디 체크 나비넥타이 / D 버건디 벨벳 재킷+검정 나비넥타이
import sys, os, glob, numpy as np
from PIL import Image
S,OUT=sys.argv[1],sys.argv[2]; OF=os.environ.get('OUTFIT','A')
def L(p,mode="RGB",size=None):
    im=Image.open(S+"/"+p).convert(mode)
    if size: im=im.resize(size)
    return np.asarray(im).astype(float)
def save(a,fn,mode="RGB",mx=1024):
    im=Image.fromarray(np.clip(a,0,255).astype(np.uint8),mode); im.thumbnail((mx,mx)); im.save(OUT+"/"+fn,quality=92)
save(L("skins/young_caucasian_male/young_lightskinned_male_diffuse.png",size=(1024,1024))*np.array([1.03,0.98,0.95]),"skin.jpg")
o=L("clothes/male_elegantsuit01/male_elegantsuit01_diffuse.png","RGBA"); H,W,_=o.shape
rgb=o[...,:3]; lum=rgb.mean(2)/255.; sat=(rgb.max(2)-rgb.min(2))
Y,X=np.mgrid[0:H,0:W].astype(float); yy,xx=Y/H,X/W
pants=(yy>0.46)&(xx<0.72)
white=(lum>0.55)
tie=(xx>0.33)&(xx<0.5)&(yy<0.27)&(sat>18)&~white
jacket=~pants&~white&~tie
def tone(m,col,k=0.35):
    l=lum/np.median(lum[m]); return (np.clip(1+k*(l-1),0.6,1.35)[...,None]*np.array(col))
def plaid(base,lines,p=56):
    a=np.array(base,float)*np.ones((H,W,1))
    for (col,w,off,al) in lines:
        for coord in (X,Y):
            m=(((coord+off)%p)<w)[...,None]; a=np.where(m,a*(1-al)+np.array(col)*al,a)
    return a
def stripes(base,col,p=40,w=2.2):
    a=np.array(base,float)*np.ones((H,W,1)); m=((X%p)<w)[...,None]; return np.where(m,np.array(col,float),a)
O={'A':dict(j=plaid([92,118,158],[([40,58,100],9,0,0.55),([200,214,232],2,24,0.6),([60,80,130],3,40,0.4)]),p=[30,36,58],sh=[196,214,236],bow=[64,112,196]),
   'B':dict(j=stripes([38,38,44],[120,120,128]),p=None,sh=[244,232,236],tie=[150,128,190]),
   'C':dict(j=[30,40,72],p=[78,80,86],sh=[248,247,244],bow=plaid([112,28,42],[([30,40,72],5,0,0.8),([200,180,150],1.5,14,0.5)],p=22)),
   'D':dict(j=[96,20,34],p=[22,22,26],sh=[248,247,244],bow=[18,18,22],vel=1)}[OF]
out=np.zeros((H,W,3))
J=O['j']; J=np.array(J,float)*np.ones((H,W,1)) if np.ndim(J)==1 else J
k=0.6 if O.get('vel') else 0.35
l=np.clip(1+k*(lum/np.median(lum[jacket])-1),0.6,1.35)[...,None]
out[jacket]=(l*J)[jacket]
P=O['p'] if O['p'] is not None else J
P=np.array(P,float)*np.ones((H,W,1)) if np.ndim(P)==1 else P
lp=np.clip(1+0.35*(lum/np.median(lum[pants])-1),0.6,1.35)[...,None]; out[pants]=(lp*P)[pants]
sh=np.array(O['sh']); out[white]=(np.clip(lum,0.75,1)[...,None]*sh*np.array([1,1,1]))[white]
if 'tie' in O: out[tie]=tone(tie,O['tie'],0.5)[tie]
else:
    a0=np.array([818,190.]);a1=np.array([700,470.]);dv=a1-a0;tt=np.clip(((X-a0[0])*dv[0]+(Y-a0[1])*dv[1])/(dv@dv),0,1)
    dist=np.hypot(X-(a0[0]+tt*dv[0]),Y-(a0[1]+tt*dv[1])); tz=(tie|(dist<40))&(Y>178)&(X>640)&(X<900)
    out[tz]=(np.clip(lum,0.8,1)[...,None]*0+0.86)[tz]*sh   # 긴 넥타이 자리는 셔츠로
    cx,cy=806,222; ax=np.array([160,70.]); ax/=np.linalg.norm(ax); ay=np.array([-ax[1],ax[0]])
    u=(X-cx)*ax[0]+(Y-cy)*ax[1]; v=(X-cx)*ay[0]+(Y-cy)*ay[1]
    bow=(np.abs(u)<44)&(np.abs(v)<8+0.40*np.abs(u))|((np.abs(u)<11)&(np.abs(v)<13))
    bow|=(tie|(dist<40))&(Y>150)&(Y<252)&(dist<42)&(X>640)&(X<900)   # 넥타이 매듭 자리까지 나비넥타이 색으로
    B=O['bow']; B=np.array(B,float)*np.ones((H,W,1)) if np.ndim(B)==1 else B
    shade=(1-0.25*(np.abs(u)/44)**2)*(1-0.15*(np.abs(v)/30))
    knot=(np.abs(u)<11)&(np.abs(v)<13)
    if os.environ.get('BOWMESH','1' if OF=='A' else ''):   # 나비넥타이를 따로 만든 물체(bowtie.py)로 달 때: 매듭 자리도 셔츠색
        kz=bow&((tie|(dist<40))&(X>640)&(X<900)&(Y>150)); out[kz]=sh*0.86
    else:
        out[bow]=(B*shade[...,None])[bow]; out[knot]*=0.82
save(out,"suit.jpg")
s=L("clothes/shoes04/shoes04_diffuse.png"); sl=s.mean(2)/255.; save(np.clip(sl/np.median(sl),0.4,2.2)[...,None]*np.array([30,24,22]),"shoes.jpg")
HD=os.environ.get('HAIRDIR','comm/h2892'); hf=sorted([f for f in glob.glob(S+"/"+HD+"/*.png") if 'normal' not in f and 'objnorm' not in f],key=lambda f:'diffuse' not in f)[0]
b=np.asarray(Image.open(hf).convert("RGBA")).astype(float); l=b[...,:3].mean(2)/255.; m=b[...,3]>40
lo,hi=np.percentile(l[m],5),np.percentile(l[m],95); l=np.clip((l-lo)/(hi-lo),0,1)
b[...,:3]=(0.55+0.75*l)[...,None]*np.array([62,42,30]); save(b,"hair_c.png","RGBA")   # 짙은 갈색
Image.open(S+"/eyes/materials/brownlight_eye.png").save(OUT+"/eye.png")
for src,dst in [("eyebrows/eyebrow001/eyebrow001.png","brow.png"),("eyelashes/eyelashes01/eyelashes01.png","lash.png")]:
    Image.open(S+"/"+src).save(OUT+"/"+dst)
for src,dst in [("teeth/teeth_base","teeth.jpg"),("tongue/tongue01","tongue.jpg")]:
    f=[x for x in glob.glob(S+"/"+src+"/*") if x.endswith(("png","jpg")) and "normal" not in x and "spec" not in x][0]
    im=Image.open(f).convert("RGB"); im.thumbnail((512,512)); im.save(OUT+"/"+dst)
bb=np.asarray(Image.open(OUT+"/brow.png").convert("RGBA")).astype(float); bb[...,:3]=np.array([50,34,24]); Image.fromarray(bb.astype(np.uint8),"RGBA").save(OUT+"/brow.png")
print("ok",OF)
