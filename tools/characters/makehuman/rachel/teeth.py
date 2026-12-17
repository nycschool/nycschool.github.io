# 이·혀 폭 줄이기(2026-12-16 레이첼2): 입을 좁힌 뒤(mouth-scale-horiz-decr) 이는 그대로라 웃거나 입을 벌리면 입꼬리 밖으로 이가 보였다
# python3 teeth.py <model.json> <배율 0~1>   (rig 전) — teeth·tongue의 x를 가운데(0) 기준으로 줄인다
import sys,json,numpy as np
p=sys.argv[1];K=float(sys.argv[2]);ms=json.load(open(p))
for m in ms:
    if m["name"] in ("teeth","tongue"):
        P=np.array(m["pos"],float);P[:,0]*=K;m["pos"]=P.round(5).tolist()
json.dump(ms,open(p,"w"));print("teeth",K)
