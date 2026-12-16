# 블레어 머리띠: 머리카락 겉면을 따라 귀 뒤에서 귀 뒤까지 넘어가는 띠(머리 뼈에 붙음). 그림 headband.jpg
# python3 headband.py <리그된 json(scale 전)> [출력 json]   조절: HBW 폭(0.24=2.4cm) · HBT 두께 · HBTILT 뒤로 기울기(도) · HBZ 띠 자리(앞뒤) · HBA 내려오는 각도(도)
import json, os, sys
import numpy as np
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'outfits'))
from garment import Body, mesh_json
E = lambda k, d: float(os.environ.get(k, d))
SRC = sys.argv[1]; DST = sys.argv[2] if len(sys.argv) > 2 else SRC
M = json.load(open(SRC)); B = Body(M); bi = {b['name']: i for i, b in enumerate(M['bones'])}
HP = np.array(next(m for m in M['meshes'] if m['name'] == 'hair')['pos'], float).reshape(-1, 3)
top = B.P[:, 1].max(); hd = B.P[B.P[:, 1] > top - 2.2]
c = np.array([0, top - 1.0, (hd[:, 2].max() + hd[:, 2].min()) / 2 + E('HBZ', 0.18)])
W, T, TILT, A = E('HBW', 0.27), E('HBT', 0.035), np.radians(E('HBTILT', 40)), E('HBA', 88)
Rx = np.array([[1, 0, 0], [0, np.cos(TILT), -np.sin(TILT)], [0, np.sin(TILT), np.cos(TILT)]])
nrm = Rx @ np.array([0, 0, 1.0])   # 띠 면의 법선(앞뒤 방향)
phis = np.radians(np.linspace(-A, A, 61))
allp = np.vstack([HP, B.P[B.P[:, 1] > top - 2.5]]); rel = allp - c; rn = np.linalg.norm(rel, axis=1); ru = rel / rn[:, None]
R = []
for ph in phis:
    d = Rx @ np.array([np.sin(ph), np.cos(ph), 0])
    cosang = ru @ d; sel = (cosang > np.cos(np.radians(5))) & (np.abs(rel @ nrm) < W * 0.6)
    R.append((rn[sel] * cosang[sel]).max() if sel.any() else np.nan)
R = np.array(R); ok = ~np.isnan(R); R = np.interp(np.arange(len(R)), np.nonzero(ok)[0], R[ok])
from scipy.ndimage import median_filter
R = median_filter(R, 9, mode='nearest'); R = np.convolve(np.pad(R, 7, mode='edge'), np.ones(15) / 15, 'valid')   # 곱슬 끝이 튀어나온 곳에 들뜨지 않게 + E('HBOFF', 0.015)
# 띠 밑으로 삐져나온 머리카락(곱슬 끝)은 띠 안쪽으로 눌러 넣는다(옆에서 띠를 뚫고 나오지 않게, 2026-12-15)
hm = next(m for m in M['meshes'] if m['name'] == 'hair'); hr = HP - c; hn_ = hr @ nrm; inpl = hr - np.outer(hn_, nrm)
ex_ = Rx @ np.array([1.0, 0, 0]); ey_ = Rx @ np.array([0, 1.0, 0]); hph = np.arctan2(inpl @ ex_, inpl @ ey_); hrad = np.linalg.norm(inpl, axis=1)
lim = np.interp(hph, phis, R) - 0.008; slab = np.clip(1.6 - np.abs(hn_) / (W * 0.5), 0, 1)     # 띠 폭 안은 전부, 가장자리는 서서히
over = np.clip(hrad - lim, 0, None) * slab * (np.abs(hph) < np.radians(A + 4))
HP2 = HP - inpl / np.maximum(hrad, 1e-6)[:, None] * over[:, None]; hm['pos'] = HP2.round(5).reshape(np.array(hm['pos']).shape).tolist()
P, UV, F = [], [], []
n = len(phis)
for k, (ph, r) in enumerate(zip(phis, R)):
    d = Rx @ np.array([np.sin(ph), np.cos(ph), 0]); base = c + d * r
    taper = 1 - 0.35 * (abs(ph) / np.radians(A)) ** 4   # 끝은 조금 가늘게
    for s, (a, b) in enumerate([(-1, 0), (1, 0), (1, 1), (-1, 1)]):   # 안쪽 앞·안쪽 뒤·바깥 뒤·바깥 앞 → 납작한 네모 단면
        P.append(base + nrm * a * W / 2 * taper + d * b * T); UV.append([k / (n - 1), [0.1, 0.9, 0.9, 0.1][s]])
for k in range(n - 1):
    for s in range(4):
        a, b = k * 4 + s, k * 4 + (s + 1) % 4; c2, d2 = a + 4, b + 4
        F += [[a, c2, b], [b, c2, d2]]
F += [[0, 1, 2], [0, 2, 3]]; L = (n - 1) * 4; F += [[L, L + 2, L + 1], [L, L + 3, L + 2]]
P = np.array(P); Wt = np.zeros((len(P), B.NB)); Wt[:, bi['head']] = 1
M['meshes'].append(mesh_json('headband', P, np.array(UV), np.array(F), Wt, B.NB, 'headband.jpg', {'rough': 0.55, 'double': True}))
json.dump(M, open(DST, 'w'), separators=(',', ':')); print('headband', round(R.min(), 2), round(R.max(), 2))
