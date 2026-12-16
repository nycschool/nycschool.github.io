# 인물별 표정 unit 세기 줄이기(레이첼3, 2026-12-16): 줄인 게임 몸에서 너무 세게 나오는 unit의 morph를 그 인물 모델에서만 배율로 줄인다.
#  표정 값(chars/face_expr.js W)은 모든 인물이 함께 쓰므로 값 대신 모델 쪽을 고친다. 다시 돌리면 또 곱해지니 한 번만.
# python3 unit_scale.py <game.json> mouth-protusion=0.3 mouth-pursing=0.5 ...
import json, sys
f = sys.argv[1]; M = json.load(open(f)); sc = {k: float(v) for k, v in (a.split('=') for a in sys.argv[2:])}; n = 0
for m in M['meshes']:
    for k, f2 in sc.items():
        mo = (m.get('morph') or {}).get(k)
        if mo: mo['d'] = [round(v * f2, 4) for v in mo['d']]; n += 1
json.dump(M, open(f, 'w'), separators=(',', ':')); print(f, '배율', sc, '조각', n)
