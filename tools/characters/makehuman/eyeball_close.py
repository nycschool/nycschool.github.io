# 눈 감을 때 흰자 쐐기 없애기(레이첼3, 2026-12-16): 게임 모델의 eyes 조각에 눈 감기(closure)·가늘게(slit) morph를 더해
#  감는 만큼 눈알을 뒤로 넣고(BACK, 눈알 반지름 배) 조금 작게(SHR) 만든다. 감긴 눈꺼풀 위·눈구석으로 눈알 겉이 뚫고 나오던 것을 막는다.
#  slit은 그 unit의 눈꺼풀 움직임이 closure보다 작은 만큼 약하게 넣는다. expr_game.py 다음에 돌린다(다시 돌려도 덮어씀).
# python3 eyeball_close.py <game.json ...>   env: BACK=0.25 SHR=0.08
import json, os, sys
import numpy as np
BACK = float(os.environ.get('BACK', .25)); SHR = float(os.environ.get('SHR', .08))
for f in sys.argv[1:]:
    M = json.load(open(f)); G = {m['name']: m for m in M['meshes']}; ey = G['eyes']; bd = G['body']
    E = np.array(ey['pos']); B = np.array(bd['pos']); mo = {}
    for sd in ('left', 'right'):
        c = bd['morph'].get('eye-%s-closure' % sd)
        if not c: continue
        sg = np.sign(B[np.array(c['i']), 0].mean()); idx = np.nonzero(E[:, 0] * sg > 0)[0]; X = E[idx]
        A = np.c_[2 * X, np.ones(len(X))]; w = np.linalg.lstsq(A, (X**2).sum(1), rcond=None)[0]; ctr = w[:3]; R = float(np.sqrt(w[3] + (ctr**2).sum()))
        cm = np.abs(np.array(c['d'])).max()
        for u in ('closure', 'slit'):
            k = 'eye-%s-%s' % (sd, u); m = bd['morph'].get(k)
            if not m: continue
            s = min(1., np.abs(np.array(m['d'])).max() / cm)
            d = (ctr - X) * SHR * s; d[:, 2] -= BACK * R * s
            mo[k] = {'i': idx.tolist(), 'd': np.round(d, 4).ravel().tolist()}
        print(f, sd, '반지름 %.3f' % R, '뒤로 %.3f' % (BACK * R), '작게 %.0f%%' % (SHR * 100))
    ey['morph'] = mo
    json.dump(M, open(f, 'w'), separators=(',', ':'))
