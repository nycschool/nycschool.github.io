# 흰 줄 다듬기(2026-12-16 케이트4): python3 edgefix.py <출력폴더> <머리 번호>
# ① 머리 바깥 테두리 흰 줄 = 머리카락 가장자리의 반투명·투명한 틈으로 뒤 배경이 비친 것 → 머리·속머리 그림의 투명도를 넓혀(최대값 거름 13) 틈을 메움(FILL 0이면 안 함)
# ② 입술 사이 흰 줄 = 입을 다물어도 입술 틈으로 이가 비친 것 → 이 그림을 입 안 그늘처럼 어둡게(TEETH 0.55, 1이면 안 함)
import sys,os,numpy as np
from PIL import Image,ImageFilter
O,H=sys.argv[1],sys.argv[2]
if os.environ.get('FILL','1')!='0':
    K=float(os.environ.get('FILLK','2.6')); R=int(os.environ.get('FILLR','17'))   # 세기·넓이(2026-12-16 케이트5: 오른쪽 옆머리 끝 흰 점)
    for f,k in [('hn_h%s.png'%H,K),('hin_hn_h%s.png'%H,K+0.2)]:
        p=os.path.join(O,f)
        if not os.path.exists(p): continue
        a=np.asarray(Image.open(p).convert('RGBA')).astype(float)
        mx=np.asarray(Image.fromarray(a[...,3].astype(np.uint8)).filter(ImageFilter.MaxFilter(R))).astype(float)
        a[...,3]=np.clip(np.maximum(a[...,3]*k,mx),0,255); Image.fromarray(a.astype(np.uint8)).save(p); print('머리 틈 메움',f)
t=float(os.environ.get('TEETH','0.55')); p=os.path.join(O,'teeth.jpg')
if t<1 and os.path.exists(p):
    a=np.asarray(Image.open(p).convert('RGB')).astype(float); Image.fromarray((a*t).astype(np.uint8)).save(p,quality=92); print('이 어둡게',t)
