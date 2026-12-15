# 케이트 그림(tex_rachel.py 다음에): python3 tex_kate.py <기본재료 sys> <출력>
# 블레어 사진: 하얀 피부(덜 그을림), 짙은 갈색 눈, 짙은 갈색 각진 눈썹, 머리띠 그림(버건디 벨벳)
import sys, numpy as np
from PIL import Image
S,OUT=sys.argv[1],sys.argv[2]
sk=Image.open(S+"/skins/young_caucasian_female/young_lightskinned_female_diffuse.png").convert("RGB").resize((1024,1024))
Image.fromarray(np.clip(np.asarray(sk).astype(float)*np.array([1.04,0.98,0.96]),0,255).astype(np.uint8)).save(OUT+"/skin.jpg",quality=92)
Image.open(S+"/eyes/materials/brown_eye.png").save(OUT+"/eye.png")
e=np.asarray(Image.open(OUT+"/eye.png").convert("RGBA")).astype(float); es=e[...,:3].max(2)-e[...,:3].min(2)
k=np.clip((es-20)/40,0,1)[...,None]; e[...,:3]=e[...,:3]*(1-k)+e[...,:3]*np.array([0.5,0.38,0.3])*k   # 눈동자 더 짙은 갈색
Image.fromarray(e.clip(0,255).astype(np.uint8),"RGBA").save(OUT+"/eye.png")
Image.open(S+"/eyebrows/eyebrow001/eyebrow001.png").save(OUT+"/brow.png")   # 블레어처럼 또렷한 아치 눈썹
bb=np.asarray(Image.open(OUT+"/brow.png").convert("RGBA")).astype(float); bb[...,:3]=np.array([60,40,29]); bb[...,3]=np.clip(bb[...,3]*1.3,0,255)
Image.fromarray(bb.astype(np.uint8),"RGBA").save(OUT+"/brow.png")
H=W=128; yy,xx=np.mgrid[0:H,0:W]/H; c=np.array([112,22,40])*(0.8+0.35*np.sin(np.pi*yy))[...,None]   # 가운데가 밝은 벨벳 결
Image.fromarray(np.clip(c,0,255).astype(np.uint8)).save(OUT+"/headband.jpg",quality=92)
import os
if os.path.exists(OUT+"/teeth.jpg"):   # 이를 밝고 고르게(웃을 때 이 사이 줄이 교정기처럼 보이지 않게)
    tt=np.asarray(Image.open(OUT+"/teeth.jpg").convert("RGB")).astype(float); tt=235+(tt-tt.mean())*0.25+(tt.mean()-200)*0.15; Image.fromarray(np.clip(tt,0,255).astype(np.uint8)).save(OUT+"/teeth.jpg",quality=92)
print("kate tex ok")
