# 눈 감을 때 흰자 쐐기 없애기(레이첼3, 2026-12-16): 줄인 게임 몸에서는 윗눈꺼풀 가장자리 점 몇 개(특히 눈꼬리 쪽)가
#  고해상도 표정(closure)에서 움직임 0을 받아, 감아도 그 점이 떠 있어 눈꼬리·눈구석에 눈알이 삼각형으로 보인다.
#  눈구멍 둘레(구멍 가장자리 바로 바깥 한 줄 R1)를 윗줄·아랫줄로 나누고, 감은 윗줄 점이 그 x의 아랫줄 높이(+GAP)까지 내려오게
#  closure morph에 보정을 더한다. 그 위 한 줄(R2)은 절반, 속눈썹 윗줄은 x로 이어 붙인 같은 보정. slit은 움직임 비율만큼.
# python3 eyelid_seal.py <game.json ...>   expr_game.py 다음, 한 번만(두 번 돌리면 두 번 더해짐). env: GAP=0.002 K2=0.8(R2 줄) KL=0.7(속눈썹) TH=0.004(윗줄 기준) ZB=0.03(눈구멍 안쪽 윗면 뒤로)
import json, os, sys
from collections import defaultdict
import numpy as np
GAP = float(os.environ.get('GAP', .002)); K2 = float(os.environ.get('K2', .8)); KL = float(os.environ.get('KL', .7)); TH = float(os.environ.get('TH', .004)); ZB = float(os.environ.get('ZB', .03))
def dmap(mo, n):
    d = np.zeros((n, 3))
    if mo: d[np.array(mo['i'])] = np.array(mo['d']).reshape(-1, 3)
    return d
def put(g, k, d):
    nz = np.nonzero(np.abs(d).max(1) >= 4e-4)[0]; g['morph'][k] = {'i': nz.tolist(), 'd': np.round(d[nz], 4).ravel().tolist()}
for f in sys.argv[1:]:
    M = json.load(open(f)); G = {m['name']: m for m in M['meshes']}; b = G['body']; P = np.array(b['pos']); T = np.array(b['idx']).reshape(-1, 3)
    key = {}; can = np.array([key.setdefault(tuple(np.round(q, 4)), i) for i, q in enumerate(P)])   # 같은 자리 점(그림 이음매). 눈꺼풀 가장자리 고리는 눈꺼풀 살과 눈구멍 안쪽 면 사이 그림 이음매다
    E = np.array(G['eyes']['pos']); LA = G.get('lashes'); LP = np.array(LA['pos']) if LA else None
    ec = defaultdict(int); adj = defaultdict(set)
    for t in T:
        for a, c in ((t[0], t[1]), (t[1], t[2]), (t[2], t[0])): ec[(min(a, c), max(a, c))] += 1; adj[a].add(c); adj[c].add(a)
    bnd = defaultdict(set)
    for (a, c), n in ec.items():
        if n == 1: bnd[a].add(c); bnd[c].add(a)
    for sd in ('left', 'right'):
        kc = 'eye-%s-closure' % sd
        if kc not in b['morph']: continue
        dc = dmap(b['morph'][kc], len(P)); sg = np.sign(P[np.array(b['morph'][kc]['i']), 0].mean())
        X = E[E[:, 0] * sg > 0]; lo, hi = X.min(0) - .05, X.max(0) + .05
        cand = [v for v in bnd if np.all(P[v] > lo) and np.all(P[v] < hi)]; c0 = X.mean(0)
        st = [min(cand, key=lambda v: np.linalg.norm(P[v, :2] - c0[:2]))]; L = set(st)   # 눈 가운데에 가장 가까운 구멍 가장자리에서 이어진 고리만
        while st:
            for x in bnd[st.pop()]:
                if x not in L: L.add(x); st.append(x)
        R1 = sorted(set(x for v in L for x in adj[v]) - L, key=lambda v: abs(P[v, 0])); R2 = set(x for v in R1 for x in adj[v]) - L - set(R1)
        cor = np.zeros((len(P), 3))
        tw = set(np.nonzero(np.isin(can, can[list(L)]))[0]) - L; SK = set(tw); st = list(tw)   # 눈구멍 안쪽 면(L의 짝 점에서 이어진 점, 눈꺼풀 살 쪽은 빼고)
        while st:
            for x in adj[st.pop()]:
                if x not in SK and x not in L and x not in R1 and x not in R2 and np.all(P[x] > lo) and np.all(P[x] < hi): SK.add(x); st.append(x)
        for ri, ring in enumerate((sorted(L, key=lambda v: abs(P[v, 0])), R1)):   # 구멍 가장자리(L)와 그 바깥 한 줄(R1) 각각: 윗줄을 그 고리 아랫줄 높이까지
            a, z = ring[0], ring[-1]; line = lambda x, a=a, z=z: P[a, 1] + (P[z, 1] - P[a, 1]) * (abs(x) - abs(P[a, 0])) / (abs(P[z, 0]) - abs(P[a, 0]))
            up = [v for v in ring if P[v, 1] > line(P[v, 0]) + TH]; dn = [v for v in ring if v not in up]
            lx = np.array([abs(P[v, 0]) for v in dn]); ly = np.array([P[v, 1] + dc[v, 1] for v in dn]); o = np.argsort(lx); lx, ly = lx[o], ly[o]
            for v in up:
                ty = np.interp(abs(P[v, 0]), lx, ly) + GAP; cy = P[v, 1] + dc[v, 1]
                if cy > ty: cor[v, 1] = ty - cy
            if ri == 0:   # 눈구멍 안쪽 윗면: L 윗줄과 같이 내리고 ZB만큼 뒤로(감은 눈꼬리에 안쪽 면이 비치지 않게)
                ux0 = np.array(sorted(abs(P[v, 0]) for v in up)); uc0 = np.array([cor[v, 1] for v in sorted(up, key=lambda v: abs(P[v, 0]))])
                for v in SK - tw:
                    if P[v, 1] > line(P[v, 0]) + TH: cor[v, 1] = np.interp(abs(P[v, 0]), ux0, uc0); cor[v, 2] = -ZB
        ux = np.array([abs(P[v, 0]) for v in up]); uc = np.array([cor[v, 1] for v in up]); o = np.argsort(ux); ux, uc = ux[o], uc[o]
        for v in R2:
            if P[v, 1] > line(P[v, 0]) + .01: cor[v, 1] = K2 * np.interp(abs(P[v, 0]), ux, uc, left=0, right=0)
        for v in np.nonzero(np.abs(cor).max(1))[0]: cor[can == can[v]] = cor[v]
        cm = np.abs(dc).max(); rep = []   # 같은 자리 점에도 같은 보정
        for u in ('closure', 'slit'):
            k = 'eye-%s-%s' % (sd, u)
            if k not in b['morph']: continue
            d = dmap(b['morph'][k], len(P)); s = min(1., np.abs(d).max() / cm); put(b, k, d + cor * s)
            if LA and k in LA['morph']:
                dl = dmap(LA['morph'][k], len(LP)); cl = np.zeros_like(dl)
                for i, p in enumerate(LP):
                    if p[0] * sg > 0 and lo[1] < p[1] < hi[1] and p[1] > line(p[0]) + .01: cl[i, 1] = KL * np.interp(abs(p[0]), ux, uc, left=0, right=0)
                put(LA, k, dl + cl * s)
            rep.append('%s %.2f' % (u, s))
        print(f, sd, '윗줄', len(up), '아랫줄', len(dn), '가장 큰 보정 %.3f' % -cor[:, 1].min(), ', '.join(rep))
    json.dump(M, open(f, 'w'), separators=(',', ':'))
