# 속머리 한 겹(2026-12-16 케이트2): 머리카락 겹 사이 틈으로 뒤 배경이 흰 줄처럼 비치던 것을 메운다.
# python3 hairunder.py <kate.json>   (scale.py 전에. 환경 변수 UNDER 0.035: 머리 가운데 쪽으로 줄이는 비율, 0이면 안 함)
# 머리(hair) 겹을 그대로 복사해(뼈대 무게까지) 머리 가운데 쪽으로 조금 줄이고, 그림은 투명한 곳을 넓혀 메운 짙은 머리색으로 쓴다.
import sys,os,json,numpy as np
from PIL import Image,ImageFilter
p=sys.argv[1]; D=os.path.dirname(os.path.abspath(p)); K=float(os.environ.get('UNDER','0.035'))
M=json.load(open(p)); ms=M['meshes']; d={m['name']:m for m in ms}
if K>0 and 'hair' in d and 'hairin' not in d:
    h=d['hair']; B=np.array(d['body']['pos'],float).reshape(-1,3); top=B[:,1].max()
    c=np.array([0,top-1.0,np.median(B[B[:,1]>top-1.5,2])])
    H=np.array(h['pos'],float).reshape(-1,3); r=H-c
    w=np.clip((H[:,1]-(top-2.6))/0.6,0,1)                       # 어깨 아래로 늘어진 끝은 덜 줄임(몸을 뚫지 않게)
    Hn=c+r*(1-K*w)[:,None]
    im=Image.open(D+'/'+h['tex']).convert('RGBA'); a=np.asarray(im).astype(float)
    al=Image.fromarray(a[...,3].astype(np.uint8)).filter(ImageFilter.MaxFilter(9)).filter(ImageFilter.GaussianBlur(2))
    rgb=np.asarray(im.convert('RGB').filter(ImageFilter.GaussianBlur(3))).astype(float)*0.72   # 안쪽이라 짙게
    Image.fromarray(np.dstack([rgb.clip(0,255),np.asarray(al)]).astype(np.uint8),'RGBA').save(D+'/hin_'+h['tex'])
    u=dict(h); u.update(name='hairin',pos=Hn.round(5).tolist(),tex='hin_'+h['tex'],order=2,mat={'roughness':0.9})
    ms.insert(ms.index(h),u); json.dump(M,open(p,'w'),separators=(',',':')); print('hairunder',K)
