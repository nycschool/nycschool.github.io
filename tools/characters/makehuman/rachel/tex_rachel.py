# 레이첼 그림: python3 tex_rachel.py <기본재료 sys> <출력>
# 살짝 그을린 백인 피부, 네이비 블레이저 + 버건디·네이비 체크 치마(female_elegantsuit01 다시 칠함), 꿀빛 금발, 파란 눈
import sys, os, glob, numpy as np
from PIL import Image
S,OUT=sys.argv[1],sys.argv[2]; os.makedirs(OUT,exist_ok=True)
def L(p,mode="RGB",size=None):
    im=Image.open(S+"/"+p).convert(mode)
    if size: im=im.resize(size)
    return np.asarray(im).astype(float)
def save(a,fn,mode="RGB",mx=1024):
    im=Image.fromarray(np.clip(a,0,255).astype(np.uint8),mode); im.thumbnail((mx,mx)); im.save(OUT+"/"+fn,quality=92)
save(L(__import__("os").environ.get("SKINSRC","skins/young_caucasian_female/young_lightskinned_female_diffuse.png"),size=(1024,1024))*np.array([float(x) for x in __import__('os').environ.get('SKINTINT','1.03,0.97,0.9').split(',')]),"skin.jpg")  # 햇볕에 살짝 탄 피부
o=L("clothes/female_elegantsuit01/female_elegantsuit01_diffuse.png",size=(1024,1024)); H,W,_=o.shape
lum=o.mean(2)/255.; sat=o.max(2)-o.min(2)
yy,xx=np.mgrid[0:H,0:W]/np.array([H,W])[:,None,None]
bg=(sat<14)                                      # 회색 바탕(치마+빈 곳)
skirt=bg&(yy<0.56)&(xx<0.76)
jacket=~bg
out=np.zeros((H,W,3))
# 블레이저: 줄무늬를 지우고 네이비 단색(밝기 결만 조금)
jl=np.clip(lum/np.median(lum[jacket]),0.7,1.3)
out[:]=np.array([32,40,70])*(0.92+0.08*jl)[...,None]
# 치마: 버건디 바탕 + 네이비 굵은 줄 + 가는 흰 줄(타탄)
u=xx*W/1024*42; v=yy*H/1024*42
def band(t,w): return (np.abs(((t+0.5)%1)-0.5)<w)
c=np.ones((H,W,3))*np.array([118,28,42])
nav=band(u,0.18)|band(v,0.18); c[nav]=[44,38,72]
both=band(u,0.18)&band(v,0.18); c[both]=[28,26,52]
thin=band(u+0.5,0.025)|band(v+0.5,0.025); c[thin]=c[thin]*0.4+np.array([210,200,190])*0.6
sl=np.clip(lum/np.median(lum[skirt]),0.75,1.25)
out[skirt]=(c*sl[...,None])[skirt]
save(out,"suit.jpg")
s=L("clothes/shoes03/shoes03_diffuse.png") if os.path.exists(S+"/clothes/shoes03/shoes03_diffuse.png") else None
if s is not None:
    sl=s.mean(2)/255.; save(np.clip(sl/np.median(sl),0.4,2.2)[...,None]*np.array([28,22,22]),"shoes.jpg")   # 검은 구두
for src,dst in [("eyes/materials/bluegreen_eye.png","eye.png"),("eyebrows/eyebrow010/eyebrow010.png","brow.png"),("eyelashes/eyelashes01/eyelashes01.png","lash.png")]:
    Image.open(S+"/"+src).save(OUT+"/"+dst)
e=np.asarray(Image.open(OUT+"/eye.png").convert("RGBA")).astype(float); es=e[...,:3].max(2)-e[...,:3].min(2)
k=np.clip((es-25)/40,0,1)[...,None]; g=e[...,:3].mean(2,keepdims=True); ir=(e[...,:3]*0.55+g*0.45)*np.array([0.4,0.52,0.62]); e[...,:3]=e[...,:3]*(1-k)+ir*k; Image.fromarray(e.clip(0,255).astype(np.uint8),"RGBA").save(OUT+"/eye.png")   # 눈동자만 짙은 청록(세리나 사진)
for src,dst in [("teeth/teeth_base","teeth.jpg"),("tongue/tongue01","tongue.jpg")]:
    f=[x for x in glob.glob(S+"/"+src+"/*") if x.endswith(("png","jpg")) and "normal" not in x and "spec" not in x][0]
    im=Image.open(f).convert("RGB"); im.thumbnail((512,512)); im.save(OUT+"/"+dst)
bb=np.asarray(Image.open(OUT+"/brow.png").convert("RGBA")).astype(float); bb[...,:3]=np.array([140,104,62]); Image.fromarray(bb.astype(np.uint8),"RGBA").save(OUT+"/brow.png")
print("ok")
