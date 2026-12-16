# 셔츠 어깨에 치마 체크무늬가 보이던 것 고치기(2026-12-16 케이트2): 셔츠 조각(그림 자리가 체크무늬 칸 밖에 있는 조각)이
# 체크무늬 칸에 걸친 부분만 셔츠 남색으로 칠한다. python3 suitplaid.py <model.json>   (build 다음)
import sys,os,json,numpy as np
from PIL import Image,ImageDraw,ImageFilter
p=sys.argv[1]; D=os.path.dirname(os.path.abspath(p)); ms={m['name']:m for m in json.load(open(p))}
s=ms['suit']; U=np.array(s['uv'],float).reshape(-1,2); I=np.array(s['idx']).reshape(-1,3)
im=Image.open(D+'/'+s['tex']).convert('RGB'); W,H=im.size; A=np.asarray(im).astype(float)
red=(A[...,0]-A[...,2])>25                                                 # 체크무늬의 붉은 줄
rows=np.where(red.mean(1)>0.05)[0]; cols=np.where(red.mean(0)>0.05)[0]
if len(rows)==0: print('suitplaid: 체크무늬 없음'); sys.exit()
x0,x1,y0,y1=cols.min()-2,cols.max()+2,rows.min()-2,rows.max()+2                  # 체크무늬 칸
px=np.stack([U[:,0]*W,(1-U[:,1])*H],1); cu=px[I].mean(1)
shirt=~((cu[:,0]>=x0)&(cu[:,0]<=x1)&(cu[:,1]>=y0)&(cu[:,1]<=y1))
mk=Image.new('L',(W,H),0); dr=ImageDraw.Draw(mk)
for t in I[shirt]: dr.polygon([tuple(px[j]) for j in t],fill=255)
mk=np.asarray(mk.filter(ImageFilter.MaxFilter(5)))>0
inrect=np.zeros((H,W),bool); inrect[max(0,y0):y1+1,max(0,x0):x1+1]=True
fix=mk&inrect
if fix.any():
    navy=np.median(A[mk&~inrect],axis=0); A[fix]=navy
    Image.fromarray(A.clip(0,255).astype(np.uint8)).save(D+'/'+s['tex'],quality=92)
print('suitplaid fixed texels',int(fix.sum()))
