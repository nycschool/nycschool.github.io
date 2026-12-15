# 교복 다듬기: python3 suitfix.py <출력폴더>   (build·makeup 다음, rig 전에)
# 1) 어깨 조각 몇 개가 치마 그림 자리(UV)를 써서 어깨에 체크가 묻음 → 그 삼각형 자리를 네이비로 칠함
# 2) 치마 밑단이 앞쪽만 뾰족 → 둘레 각도마다 가장 낮은 점 중 가장 높은 높이로 밑단을 고르게 맞춤
# 3) (끔) 블레이저 V 사이 피부를 흰 셔츠로 칠하기
import sys,json,os,numpy as np
from PIL import Image,ImageDraw,ImageFilter
O=sys.argv[1]; ms=json.load(open(O+"/model.json")); d={m["name"]:m for m in ms}
s=d["suit"]; P=np.array(s["pos"]); U=np.array(s["uv"]); I=np.array(s["idx"]).reshape(-1,3)
def paint(img,uvs,tris,col):
    W,H=img.size; dr=ImageDraw.Draw(img)
    for t in tris:
        pts=[(uvs[j,0]*W,(1-uvs[j,1])*H) for j in t]; dr.polygon(pts,fill=col)
# 1
sk=(U[:,0]<0.76)&(U[:,1]>0.44)
bad=[t for t in I if sk[t].any() and P[t,1].max()>5]
im=Image.open(O+"/suit.jpg").convert("RGB"); mk=Image.new("L",im.size,0); paint(mk,U,bad,255); mk=mk.filter(ImageFilter.MaxFilter(9)); im=Image.composite(Image.new("RGB",im.size,(32,40,70)),im,mk)
# 2
sk2=sk&(P[:,1]<4.5); q=P[sk2]; ang=np.arctan2(q[:,0],q[:,2]); b=((ang+np.pi)/(2*np.pi)*24).astype(int)%24
low=[q[b==k,1].min() for k in range(24) if (b==k).any()]; hem=float(np.median(low))   # 가운데 값보다 낮은 점(앞 뾰족한 끝)만 올림
y=P[:,1]; y[sk2]=np.maximum(y[sk2],hem); s["pos"]=P.round(5).tolist()
im.save(O+"/suit.jpg",quality=92)
# 3 (SHIRT=1일 때만. V 틈이 좁아 칠하면 목에 흰 얼룩처럼 보여 기본은 끔, 2026-12-15)
if os.environ.get("SHIRT","0")!="1": json.dump(ms,open(O+"/model.json","w")); print("suitfix hem",round(hem,2),"shoulder tris",len(bad)); sys.exit()
bd=d["body"]; B=np.array(bd["pos"]); BU=np.array(bd["uv"]); BI=np.array(bd["idx"]).reshape(-1,3)
from scipy.spatial import cKDTree
F=P[(~sk)&(P[:,1]>4)&(P[:,2]>0)]
cnt=np.array([len(x) for x in cKDTree(F[:,:2]).query_ball_point(B[:,:2],float(os.environ.get("SHR","0.22")))])
front=B[:,2]>0.3
expo=(cnt==0)&front&(B[:,1]<float(os.environ.get("SHY","8.05")))&(B[:,1]>4.5)&(np.abs(B[:,0])<1.6)   # 앞에서 봐서 옷 점이 없는 가슴 피부(목 아래까지)
tris=[t for t in BI if expo[t].sum()>=2]
sk_img=Image.open(O+"/"+bd["tex"]).convert("RGB"); m=Image.new("L",sk_img.size,0); paint(m,BU,tris,255)
m=m.filter(ImageFilter.MaxFilter(5)).filter(ImageFilter.GaussianBlur(2))
white=Image.new("RGB",sk_img.size,(246,245,242)); sk_img=Image.composite(white,sk_img,m); sk_img.save(O+"/"+bd["tex"],quality=93)
json.dump(ms,open(O+"/model.json","w")); print("suitfix hem",round(hem,2),"shoulder tris",len(bad),"shirt tris",len(tris))
