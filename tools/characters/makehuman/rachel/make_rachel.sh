#!/bin/bash
# 레이첼(학생, 2026-12-15) 만들기. 테오와 같은 스크립트 방식.
# bash make_rachel.sh <재료폴더> <출력폴더> [몸값 json, 기본 rachel.json]   재료폴더: mpfb/mpfb/data, sys/(+ sys/comm/h2893 fhair01 CC0)
set -e; R=${1:?재료폴더}; O=${2:?출력폴더}; J=$(realpath ${3:-$(dirname "$0")/rachel.json}); mkdir -p "$O"; cd "$(dirname "$0")/.."
M=$R/mpfb/mpfb/data
python3 rachel/tex_rachel.py $R/sys $O >/dev/null
HAIR=${HAIR:-2893}   # 머리 자료 번호(comm/h<번호>), long01 이면 기본 재료 hair/long01
if [ -d "$R/sys/hair/$HAIR" ]; then HD=hair/$HAIR; else HD=comm/h$HAIR; fi
HT=$(ls $R/sys/$HD/*.png | grep -viE "nrm|normal|thumb|render|demo| " | head -1)
python3 hairtex_any.py "$HT" $O h$HAIR
python3 rachel/hairgold.py $O/hn_h$HAIR.png
python3 -c "import json,sys;d=json.load(open(sys.argv[1]));[p.update(dir=sys.argv[2],tex='hn_h'+sys.argv[3]+'.png') for p in d['parts'] if p['name']=='hair'];json.dump(d,open(sys.argv[4],'w'))" $J $HD $HAIR $O/cfg.json
python3 -I build.py $M $R/sys $O $O/cfg.json | tail -1
LID=${LID:-0.3} python3 -I makeup.py $M $O $O/model.json skin_mk.jpg ${MK:-0.9} | tail -1
python3 rachel/suitfix.py $O
python3 rachel/shirt.py $O
[ -z "$NARROW" ] && NARROW=$(python3 -c "import json,sys;n=json.load(open(sys.argv[1])).get('narrow');print(','.join(map(str,n)) if n else '')" $J)   # 몸값 json의 narrow 값(눈높이, 턱)
[ -n "$NARROW" ] && python3 rachel/narrow.py $O/model.json ${NARROW/,/ }
[ -z "$EYESIDE" ] && EYESIDE=$(python3 -c "import json,sys;print(json.load(open(sys.argv[1])).get('eyeside') or '')" $J)   # 눈 양옆 넣기 세기(eyeside.py)
[ -n "$EYESIDE" ] && python3 rachel/eyeside.py $O/model.json $EYESIDE
[ -z "$CHEEK" ] && CHEEK=$(python3 -c "import json,sys;print(json.load(open(sys.argv[1])).get('cheekfill') or '')" $J)   # 볼살 채우기 양(cheekfill.py)
[ -n "$CHEEK" ] && python3 rachel/cheekfill.py $O/model.json $CHEEK
[ -z "$CBONE" ] && CBONE=$(python3 -c "import json,sys;print(json.load(open(sys.argv[1])).get('cheekbone') or '')" $J)   # 광대뼈 넣기 양(cheekbone.py)
[ -n "$CBONE" ] && python3 rachel/cheekbone.py $O/model.json $CBONE
[ -z "$TEETH" ] && TEETH=$(python3 -c "import json,sys;print(json.load(open(sys.argv[1])).get('teeth') or '')" $J)   # 이·혀 폭 배율(teeth.py)
[ -n "$TEETH" ] && python3 rachel/teeth.py $O/model.json $TEETH
[ "${WAVE:-0.12}" != 0 ] && python3 rachel/hairwave.py $O/model.json ${WAVE:-0.12} ${WAVEL:-2.0}
python3 -I rig.py $M $O $O/model.json $O/t.r.json >/dev/null
python3 -I expr.py $M $O $O/model.json $O/t.r.json $O/rachel.json >/dev/null
SC=$(python3 -c "import numpy as np,sys;b=np.load(sys.argv[1])[:13380];print(17.4/(b[:,1].max()-b[:,1].min()))" $O/base.npy)
python3 scale.py $O/rachel.json $O/rachel.json $SC   # 맨발 키 174cm(2026-12-16 사용자 설정, 전 176)
# 이 사이 어두운 곳 옅게(2026-12-16 레이첼2, 케이 자산2와 같은 값: 회색 232 + 그림자 절반)
python3 -I expressions/teeth_gray.py $O/rachel.json $O/teeth.jpg $O/teeth.jpg 232 >/dev/null && python3 -I expressions/teeth_soften.py $O/teeth.jpg $O/teeth.jpg 0.5 >/dev/null
rm -f $O/t.r.json; echo "완료: MHDIR=$O MODEL=rachel.json"
# 게임용(삼각형 약 1.4만, 블레이저는 줄이면 등 자국이 생겨(제이미 기록) 그대로, 모델 1.1MB + 그림 0.3MB): 머리카락은 줄이면 두피가 비쳐서 그대로 둔다
mkdir -p $O/game && HEADY=7.6 COVERS=suit,shoes TARGET='{"body":4200,"eyes":320,"lashes":160,"shoes":400,"suit":4200,"shirt":600,"hair":99999}' python3 decimate.py $O/rachel.json $O/tmp_game.json | tail -1
LIPS=0 SHARP=0 python3 -I textures_game.py $O/tmp_game.json $O/game/ | tail -1 && mv $O/game/hero_game.json $O/game/rachel_game.json && rm -f $O/tmp_game.json
python3 rachel/gamefix.py $O/game/rachel_game.json   # 치마 윗단이 블레이저 밖으로 삐져나온 것(허리 뒤 빨간 점) 당겨 넣기
echo "게임용: $O/game/ → 저장소 chars/rachel/에 복사"
# 표정 개선본(2026-12-16 레이첼2, 세리나표정1·2와 같은 방법): 눈꺼풀 메움·입 안쪽 어둡게, 표정 unit 34개(자기 고해상도 모델에서), 눈 감을 때 눈알 밖으로 밀기(PUSH 0.14, BIG 0.08)
python3 lidfill.py $O/game/body.jpg $O/rachel.json $O/game/body.jpg 4 2.5 0.97 && python3 innerdark.py $O/game/body.jpg $O/game/body.jpg 110 45 42 2
UNITS=all BASE=$O/rachel.json PUSH=0.14 BIG=0.08 python3 -I expr_game.py $O/game/rachel_game.json | tail -1
# 눈 감을 때 흰자 쐐기 고침(2026-12-16 레이첼3 사용자 선택 B): 눈꺼풀 가장자리를 끝까지 내려 살짝 겹치게, 속눈썹 조금 내림, 감을 때 눈알 살짝 뒤로
GAP=-0.015 KL=0.4 python3 -I eyelid_seal.py $O/game/rachel_game.json | tail -1 && BACK=0.25 SHR=0.08 python3 -I eyeball_close.py $O/game/rachel_game.json | tail -1
# 표정 38개 안어색(2026-12-16 레이첼3): 줄인 입에서 너무 세게 나오는 unit만 이 모델에서 줄임(뽀뽀·황홀 아랫입술 상자 모양, 슬픔 아랫입술 부풂)
python3 -I unit_scale.py $O/game/rachel_game.json mouth-protusion=0.3 mouth-pursing=0.5 mouth-depression=0.5
echo "마지막으로 저장소 뿌리에서 서버 8811을 켜고 한 번만: node tools/characters/makehuman/expr_seal.js rachel $O/game/rachel_game.json (입꼬리 틈 보정, 두 번 돌리면 두 번 더해짐)"
