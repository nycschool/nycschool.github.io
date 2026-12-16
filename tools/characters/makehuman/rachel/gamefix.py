# 게임용 레이첼 손보기(2026-12-15 레이첼2): 블레이저 허리 뒤 빨간 점 = 줄인 모델에서 치마 윗단이 블레이저 밖으로 삐져나온 것(체크 칸을 초록으로 칠해 확인)
# 블레이저 밑단(y 약 2.5) 위의 치마 점을 몸 가운데 쪽으로 조금 당겨 넣는다. 밑단 아래 보이는 치마는 그대로.
# python3 gamefix.py <rachel_game.json>   (제자리에서 고침)
import sys,json,numpy as np
f=sys.argv[1];d=json.load(open(f));s=[m for m in d['meshes'] if m['name']=='suit'][0]
P=np.array(s['pos'],float);U=np.array(s['uv'],float)
sk=(U[:,0]*512<392)&((1-U[:,1])*512<288)&(P[:,1]<5)          # 치마 = 그림의 체크 칸을 쓰는 점(어깨 조각은 y로 뺌)
Y0,Y1,K=2.5,2.8,0.06                                           # Y0부터 당기기 시작, Y1 위는 K만큼(6%) 당김
idx=np.nonzero(sk&(P[:,1]>Y0))[0]
for lo in np.arange(Y0,P[sk,1].max()+.1,.1):                   # 높이 0.1 마다 치마 가운데를 구해 그쪽으로
  g=idx[(P[idx,1]>=lo)&(P[idx,1]<lo+.1)]
  if not len(g): continue
  c=P[sk&(np.abs(P[:,1]-(lo+.05))<.15)][:,[0,2]].mean(0)
  t=np.clip((P[g,1]-Y0)/(Y1-Y0),0,1)[:,None]*K
  P[g[:,None],[0,2]]=P[g][:,[0,2]]-(P[g][:,[0,2]]-c)*t
for i in idx: s['pos'][i]=[round(float(v),6) for v in P[i]]
json.dump(d,open(f,'w'),separators=(',',':'))
print('gamefix 치마 윗단',len(idx),'점 당김')
# 게임에서 머리가 밝게 뜸(2026-12-15 레이첼2 사용자 선택 B): 게임용 머리 그림만 12% 어둡게(게임 재질의 emissive가 그림을 더 밝힘)
import os
from PIL import Image
hp=os.path.join(os.path.dirname(os.path.abspath(f)),'hair.png');HK=float(os.environ.get('HAIRK','0.88'))
im=Image.open(hp)
if im.mode=='P':   # 팔레트 그림(textures_game.py가 만듦)은 팔레트 색만 어둡게 → 크기 그대로
  pl=im.getpalette();im.putpalette([min(255,round(v*HK)) for v in pl]);im.save(hp,optimize=True,transparency=im.info.get('transparency'))
else:
  a=np.array(im.convert('RGBA')).astype(float);a[...,:3]*=HK;Image.fromarray(a.clip(0,255).round().astype('uint8')).save(hp,optimize=True)
print('gamefix 머리 밝기',HK)
