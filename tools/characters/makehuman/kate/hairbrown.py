# 블레어 사진의 머리색: 짙은 밤색(뿌리 쪽 더 짙음). hairtex_any 결과(밝은 회갈색)를 짙게.
import sys,numpy as np
from PIL import Image
p=sys.argv[1]; a=np.asarray(Image.open(p).convert("RGBA")).astype(float)
a[...,:3]=a[...,:3]*np.array([float(x) for x in (sys.argv[2] if len(sys.argv)>2 else "0.34,0.23,0.17").split(",")])
Image.fromarray(a.clip(0,255).astype(np.uint8),"RGBA").save(p)
