# 블레어 사진의 머리색: 짙은 밤색(뿌리 쪽 더 짙음). hairtex_any 결과(밝은 회갈색)를 짙게.
import sys,numpy as np
from PIL import Image
p=sys.argv[1]; a=np.asarray(Image.open(p).convert("RGBA")).astype(float)
a[...,:3]=a[...,:3]*np.array([float(x) for x in (sys.argv[2] if len(sys.argv)>2 else "0.34,0.23,0.17").split(",")])
Image.fromarray(a.clip(0,255).astype(np.uint8),"RGBA").save(p)
# 결 줄무늬 줄이기(2026-12-16): 가는 짙은 홈의 대비를 흐린 그림 쪽으로 STRIPE만큼 당긴다(알파는 그대로)
import os
from PIL import ImageFilter
K=float(os.environ.get("STRIPE","0.55"))
if K>0:
    im=Image.open(p); rgb=np.asarray(im.convert("RGB")).astype(float); al=np.asarray(im)[...,3]
    bl=np.asarray(im.convert("RGB").filter(ImageFilter.GaussianBlur(4))).astype(float)
    out=rgb*(1-K)+bl*K
    Image.fromarray(np.dstack([out.clip(0,255).astype(np.uint8),al]),"RGBA").save(p)
