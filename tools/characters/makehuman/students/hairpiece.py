# 학생 머리 조각 떼기(2026-12-16 학생들5): python3 students/hairpiece.py <게임용 json> <f|m> <머리> <저장소 chars/stuhair>
# 기준 몸(여 E·남 F 후보 B)에 머리를 씌워 만든 게임용 모델에서 머리(hair) 조각만 떼어 <f|m>_<머리>.json + .png 로 둔다.
# 엔진(index.html stuHairPiece)이 학생 몸에 맞춰 옮긴다: 머리뼈 무게 부분은 머리 크기 비율로, 나머지 뼈(목·등) 무게 부분은 그 뼈 위치 차이만큼.
# 기준 머리 치수: 몸에서 머리뼈 무게 0.5 이상인 점들의 가운데(hc)·크기(hs). 엔진도 학생 몸에서 같은 방법으로 잰다.
import json,sys,os,shutil
G,g,h,OUT=sys.argv[1:5]; J=json.load(open(G)); os.makedirs(OUT,exist_ok=True)
B=[b['name'] for b in J['bones']]; HI=B.index('head')
body=[m for m in J['meshes'] if m['name']=='body'][0]; H=[m for m in J['meshes'] if m['name']=='hair'][0]
P=[q for k,q in enumerate(body['pos']) if sum(w for i,w in zip(body['skinIndex'][4*k:4*k+4],body['skinWeight'][4*k:4*k+4]) if i==HI)>=.5]
lo=[min(q[a] for q in P) for a in range(3)]; hi=[max(q[a] for q in P) for a in range(3)]
r=lambda v,n=4:round(v,n)
used=sorted({i for i,w in zip(H['skinIndex'],H['skinWeight']) if w>0})
out=dict(g=g,h=h,hc=[r((a+b)/2) for a,b in zip(lo,hi)],hs=[r(b-a) for a,b in zip(lo,hi)],bh={B[i]:[r(x) for x in J['bones'][i]['head']] for i in used},
  pos=[r(x) for q in H['pos'] for x in q],uv=[r(x,5) for q in H['uv'] for x in q],idx=H['idx'],si=H['skinIndex'],sw=[r(x,3) for x in H['skinWeight']],tex=f'{g}_{h}.png')
json.dump(out,open(f'{OUT}/{g}_{h}.json','w'),separators=(',',':'))
shutil.copy(os.path.join(os.path.dirname(G),H['tex']),f'{OUT}/{g}_{h}.png')
print(g,h,len(H['idx'])//3,'삼각형',os.path.getsize(f'{OUT}/{g}_{h}.json')//1024,'KB')
