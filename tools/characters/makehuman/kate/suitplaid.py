# 셔츠 어깨에 치마 체크무늬가 보이던 것 고치기(2026-12-16 케이트2·3): 셔츠 조각(몸 높이가 허리 위인 조각)이
# 체크무늬 칸에 걸친 부분만 셔츠 남색으로 칠한다(치마 조각이 쓰는 자리는 건드리지 않음). python3 suitplaid.py <model.json>   (build 다음)
# 케이트3: 예전엔 '그림 자리 가운데가 칸 밖'으로 셔츠를 골라서, 가운데가 칸 안에 들어간 어깨 뒤 조각 14개가 치마로 빠졌음 → 높이(SPLIT, 기본 1.5)로 고름
import sys,os,json,numpy as np
from PIL import Image,ImageDraw,ImageFilter
p=sys.argv[1]; D=os.path.dirname(os.path.abspath(p)); ms={m['name']:m for m in json.load(open(p))}
s=ms['suit']; P=np.array(s['pos'],float).reshape(-1,3); U=np.array(s['uv'],float).reshape(-1,2); I=np.array(s['idx']).reshape(-1,3)
im=Image.open(D+'/'+s['tex']).convert('RGB'); W,H=im.size; A=np.asarray(im).astype(float)
red=(A[...,0]-A[...,2])>25                                                 # 체크무늬의 붉은 줄
rows=np.where(red.mean(1)>0.05)[0]; cols=np.where(red.mean(0)>0.05)[0]
if len(rows)==0: print('suitplaid: 체크무늬 없음'); sys.exit()
x0,x1,y0,y1=cols.min()-2,cols.max()+2,rows.min()-2,rows.max()+2                  # 체크무늬 칸
px=np.stack([U[:,0]*W,(1-U[:,1])*H],1); cu=px[I].mean(1)
shirt=P[I,1].mean(1)>float(os.environ.get('SPLIT','1.5'))
def cover(sel,g):
    mk=Image.new('L',(W,H),0); dr=ImageDraw.Draw(mk)
    for t in I[sel]: dr.polygon([tuple(px[j]) for j in t],fill=255)
    return np.asarray(mk.filter(ImageFilter.MaxFilter(g)))>0
mk=cover(shirt,5)&~cover(~shirt,3)
inrect=np.zeros((H,W),bool); inrect[max(0,y0):y1+1,max(0,x0):x1+1]=True
fix=mk&inrect
if fix.any():
    navy=np.median(A[mk&~inrect],axis=0); A[fix]=navy
    Image.fromarray(A.clip(0,255).astype(np.uint8)).save(D+'/'+s['tex'],quality=92)
print('suitplaid fixed texels',int(fix.sum()))
