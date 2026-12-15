# 크리스 앞머리 올려 넘기기(척 베이스식 볼륨): python3 quiff.py <in.json> <out.json>  환경: QU 높이, QF 앞으로, QS 옆 줄임
import sys,json,os,numpy as np
src,dst=sys.argv[1],sys.argv[2]
QU=float(os.environ.get('QU','0.16')); QF=float(os.environ.get('QF','0.05')); QS=float(os.environ.get('QS','0.10'))
M=json.load(open(src)); d={m['name']:m for m in M['meshes']}
B=np.array(d['body']['pos']).reshape(-1,3); H=np.array(d['hair']['pos']).reshape(-1,3)
top=B[:,1].max(); c=B[B[:,1]>top-1.2].mean(0)
ss=lambda x,a,b:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
front=ss(H[:,2]-c[2],-0.1,0.7)                  # 앞쪽일수록
hi=ss(H[:,1],top-0.95,top-0.35)                 # 이마선 위
w=front*hi
H[:,1]+=QU*w; H[:,2]+=QF*w
# 앞머리 끝(이마로 내려온 가닥)을 위로 걷어 올림
fr=front*(1-ss(H[:,1],top-0.95,top-0.7))*(np.abs(H[:,0]-c[0])<0.75)
H[:,1]+=fr*((top-0.82)-H[:,1]).clip(0)*0.85
# 옆머리 짧게(귀 위)
side=ss(np.abs(H[:,0]-c[0]),0.55,0.85)*(1-hi)
H[:,0]-=np.sign(H[:,0]-c[0])*QS*side
d['hair']['pos']=H.reshape(np.array(d['hair']['pos']).shape).tolist(); json.dump(M,open(dst,'w'),separators=(',',':')); print('quiff top',round(top,2))
