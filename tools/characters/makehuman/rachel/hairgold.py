# 세리나 사진의 머리색: 뿌리는 짙은 꿀빛, 끝으로 갈수록 밝은 황금빛(햇빛 바랜 금발). hairtex_any 결과를 조금 더 따뜻하고 진하게.
import sys,numpy as np
from PIL import Image
p=sys.argv[1]; a=np.asarray(Image.open(p).convert("RGBA")).astype(float)
import os
t=[float(x) for x in os.environ.get('HAIRTINT','0.97,0.9,0.76').split(',')]   # 학생 조연: 머리색 바꾸기(예: 검정 0.17,0.15,0.14)
if os.environ.get('HAIRGRAY'): a[...,:3]=a[...,:3].mean(2,keepdims=True)   # 은발: 금빛을 빼고 회색으로 만든 뒤 색 곱하기
a[...,:3]=a[...,:3]*np.array(t)
Image.fromarray(a.clip(0,255).astype(np.uint8),"RGBA").save(p)
