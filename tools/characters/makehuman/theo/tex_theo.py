# 테오 그림: python3 tex_theo.py <기본재료 sys> <출력>
# 백인 피부, 네이비 블레이저 + 흰 셔츠 + 버건디 넥타이 + 회색 바지 + 갈색 구두(male_elegantsuit01 다시 칠함), 금발, 파란 눈
import sys, os, glob, numpy as np
from PIL import Image
S,OUT=sys.argv[1],sys.argv[2]
def L(p,mode="RGB",size=None):
    im=Image.open(S+"/"+p).convert(mode)
    if size: im=im.resize(size)
    return np.asarray(im).astype(float)
def save(a,fn,mode="RGB",mx=1024):
    im=Image.fromarray(np.clip(a,0,255).astype(np.uint8),mode); im.thumbnail((mx,mx)); im.save(OUT+"/"+fn,quality=92)
save(L(__import__("os").environ.get("SKINSRC","skins/young_caucasian_male/young_lightskinned_male_diffuse.png"),size=(1024,1024))*np.array([float(x) for x in __import__("os").environ.get("SKINTINT","1.02,0.99,0.97").split(",")]),"skin.jpg")   # 학생 조연: 피부 그림·색 바꾸기
o=L("clothes/male_elegantsuit01/male_elegantsuit01_diffuse.png","RGBA"); H,W,_=o.shape
rgb=o[...,:3]; lum=rgb.mean(2)/255.; sat=(rgb.max(2)-rgb.min(2))
yy,xx=np.mgrid[0:H,0:W]/np.array([H,W])[:,None,None]
pants=(yy>0.46)&(xx<0.72)
white=(lum>0.55)                     # 셔츠 깃·커프스
tie=(xx>0.33)&(xx<0.5)&(yy<0.27)&(sat>18)&~white   # 원래 줄무늬 넥타이
jacket=~pants&~white&~tie
def tone(m,col,k=0.35):
    l=lum/np.median(lum[m]); return (np.clip(1+k*(l-1),0.6,1.35)[...,None]*np.array(col))
out=np.zeros((H,W,3))
out[jacket]=tone(jacket,[30,40,72])[jacket]         # 네이비 블레이저
out[pants]=tone(pants,[78,80,86])[pants]            # 회색 바지
s=L("clothes/shoes04/shoes04_diffuse.png"); sl=s.mean(2)/255.; save(np.clip(sl/np.median(sl),0.4,2.2)[...,None]*np.array([74,44,26]),"shoes.jpg")   # 갈색 구두
out[white]=(np.clip(lum,0.75,1)[...,None]*np.array([248,247,244]))[white]
out[tie]=tone(tie,[122,30,44],0.6)[tie]             # 버건디 넥타이
save(out,"suit.jpg")
b=L("comm/h2809/short_messy_diff.png","RGBA"); l=b[...,:3].mean(2)/255.; m=b[...,3]>40
lo,hi=np.percentile(l[m],5),np.percentile(l[m],95); l=np.clip((l-lo)/(hi-lo),0,1)
b[...,:3]=(0.62+0.5*l)[...,None]*np.array([float(x) for x in __import__("os").environ.get("HAIRRGB","200,160,92").split(",")]); save(b,"hair_h2809.png","RGBA")   # 금발(꿀빛)
MH=os.environ.get("MHAIR","")   # 학생 조연: 다른 머리(기본 재료 hair/<이름> 또는 comm/h<번호>)를 같은 방식으로 칠함 → hair_h<MHAIR>.png
if MH and MH!="2809":
    hd="hair/"+MH if os.path.isdir(S+"/hair/"+MH) else "comm/h"+MH
    src=[f for f in sorted(os.listdir(S+"/"+hd)) if f.endswith(".png") and not any(w in f.lower() for w in ("nrm","normal","thumb","render","demo","spec"," "))][0]
    b=L(hd+"/"+src,"RGBA"); l=b[...,:3].mean(2)/255.; m=b[...,3]>40
    lo,hi=np.percentile(l[m],5),np.percentile(l[m],95); l=np.clip((l-lo)/(hi-lo+1e-6),0,1)
    b[...,:3]=(0.62+0.5*l)[...,None]*np.array([float(x) for x in os.environ.get("HAIRRGB","200,160,92").split(",")]); save(b,"hair_h"+MH+".png","RGBA")
for src,dst in [("eyes/materials/blue_eye.png" if os.path.exists(S+"/eyes/materials/blue_eye.png") else "eyes/materials/brown_eye.png","eye.png"),("eyebrows/eyebrow001/eyebrow001.png","brow.png"),("eyelashes/eyelashes01/eyelashes01.png","lash.png")]:
    Image.open(S+"/"+src).save(OUT+"/"+dst)
for src,dst in [("teeth/teeth_base","teeth.jpg"),("tongue/tongue01","tongue.jpg")]:
    f=[x for x in glob.glob(S+"/"+src+"/*") if x.endswith(("png","jpg")) and "normal" not in x and "spec" not in x][0]
    im=Image.open(f).convert("RGB"); im.thumbnail((512,512)); im.save(OUT+"/"+dst)
bb=np.asarray(Image.open(OUT+"/brow.png").convert("RGBA")).astype(float); bb[...,:3]=np.array([150,112,64]); Image.fromarray(bb.astype(np.uint8),"RGBA").save(OUT+"/brow.png")
print("ok")
