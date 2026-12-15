# 세리나 사진의 머리색: 뿌리는 짙은 꿀빛, 끝으로 갈수록 밝은 황금빛(햇빛 바랜 금발). hairtex_any 결과를 조금 더 따뜻하고 진하게.
import sys,numpy as np
from PIL import Image
p=sys.argv[1]; a=np.asarray(Image.open(p).convert("RGBA")).astype(float)
a[...,:3]=a[...,:3]*np.array([0.97,0.9,0.76])
Image.fromarray(a.clip(0,255).astype(np.uint8),"RGBA").save(p)
