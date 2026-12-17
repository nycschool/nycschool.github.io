#!/bin/bash
# 케이트(학생, 바탕: 블레어, 2026-12-15) 만들기. 레이첼(rachel/make_rachel.sh)과 같은 방식에 머리색·곱슬·머리띠·눈만 다름.
# bash make_kate.sh <재료폴더> <출력폴더> [몸값 json, 기본 kate.json]   재료폴더: mpfb/mpfb/data, sys/(+ sys/comm/h2893 fhair01 CC0)
set -e; R=${1:?재료폴더}; O=${2:?출력폴더}; J=$(realpath ${3:-$(dirname "$0")/kate.json}); mkdir -p "$O"; cd "$(dirname "$0")/.."
M=$R/mpfb/mpfb/data
python3 rachel/tex_rachel.py $R/sys $O >/dev/null
python3 kate/tex_kate.py $R/sys $O >/dev/null
HAIR=${HAIR:-3694}   # 기본 머리: 3694 단발(2026-12-16 사용자 확정, 예전 2893).  머리 바꾸기(2026-12-16, 학생들3 업데이트 방식): 기본 재료 이름(long01·bob02…)이면 sys/hair/, 숫자면 자료실 sys/comm/h<번호>
if [ -d "$R/sys/hair/$HAIR" ]; then HD=hair/$HAIR; else HD=comm/h$HAIR; fi
HT=$(grep -i '^diffuseTexture' $R/sys/$HD/*.mhmat 2>/dev/null | head -1 | awk '{print $2}' | tr -d '\r'); [ -n "$HT" ] && [ -f "$R/sys/$HD/$HT" ] && HT=$R/sys/$HD/$HT || HT=$(ls $R/sys/$HD/*.png | grep -viE "nrm|norm|thumb|render|demo|pic|gui|bump|spec| " | head -1)
if [ "$HAIR" != 2893 ]; then WAVE=${WAVE:-0}; VOL=${VOL:-0}; TOPSMOOTH=${TOPSMOOTH:-0}; TIDY=${TIDY:-1}; fi   # 물결·볼륨·정수리 다듬기는 지금 머리(2893)에 맞춘 값이라 다른 머리는 기본 끔(다듬기를 켜면 2808 등 조각 머리가 얼룩짐), 대신 머리 정리(hairtidy)
python3 hairtex_any.py "$HT" $O h$HAIR
python3 kate/hairbrown.py $O/hn_h$HAIR.png ${HAIRCOL:-0.34,0.23,0.17}
python3 -c "import json,sys;d=json.load(open(sys.argv[1]));[p.update(dir=sys.argv[2],tex='hn_h'+sys.argv[3]+'.png') for p in d['parts'] if p['name']=='hair'];json.dump(d,open(sys.argv[4],'w'))" $J $HD $HAIR $O/cfg.json
python3 -I build.py $M $R/sys $O $O/cfg.json | tail -1
LID=${LID:-0.12} python3 -I makeup.py $M $O $O/model.json skin_mk.jpg ${MK:-1.0} | tail -1
python3 rachel/suitfix.py $O
python3 kate/suitplaid.py $O/model.json   # 셔츠 어깨에 걸친 체크무늬 지우기(2026-12-16)
[ "${BLOUSE:-1}" = 1 ] && python3 kate/collar.py $O ${BLOUSECOL:-226,104,150}   # 드레스셔츠 깃(2026-12-16 케이트3)
[ -z "$NARROW" ] && NARROW=$(python3 -c "import json,sys;n=json.load(open(sys.argv[1])).get('narrow');print(','.join(map(str,n)) if n else '')" $J)
[ -n "$NARROW" ] && python3 rachel/narrow.py $O/model.json ${NARROW/,/ }
[ "${VOL:-1}" = 1 ] && python3 kate/hairvol.py $O/model.json ${VTOP:-0.08} ${VSIDE:-0.18}
# 곱슬: 귀 아래부터 굵고 촘촘한 물결(블레어 사진의 굵은 컬)
[ "${WAVE:-0.2}" != 0 ] && python3 rachel/hairwave.py $O/model.json ${WAVE:-0.18} ${WAVEL:-1.15} ${WAVEY:-9.5}
# 정수리·옆머리(볼륨 넣은 곳)도 매끈하게: 물결 없이(세기 0) 다듬기만 귀 위까지 한 번 더(2026-12-16)
[ "${TOPSMOOTH:-3}" != 0 ] && HSMOOTH=${TOPSMOOTH:-3} python3 rachel/hairwave.py $O/model.json 0 1 ${TOPY:-10.8} | tail -1
# 다른 머리: 튀어나온 가닥 당기기 + 머리카락 밑 두피를 머리색으로(2026-12-16 케이트2)
[ "${TIDY:-0}" = 1 ] && python3 kate/hairtidy.py $O/model.json | tail -2
python3 -I rig.py $M $O $O/model.json $O/t.r.json >/dev/null
python3 -I expr.py $M $O $O/model.json $O/t.r.json $O/kate.json >/dev/null
# 얼굴 모양·그림 직접 다듬기(몸값 json에 "warp"/"paint"가 있을 때만. 2026-12-15 어려운일2)
if python3 -c "import json,sys;d=json.load(open(sys.argv[1]));sys.exit(0 if ('warp' in d or 'paint' in d) else 1)" $J; then
  [ -n "$KEEP" ] && cp $O/kate.json $O/kate_pre.json   # 얼굴만 다시 해 볼 때 쓰는 사본
  python3 kate/face_warp.py $O/kate.json $J | tail -1
  python3 kate/face_paint.py $O/kate.json $O/kate.json $J | tail -1
fi
[ "${HB:-0}" = 1 ] && python3 kate/headband.py $O/kate.json
python3 -c "import json,sys;M=json.load(open(sys.argv[1]));[m.update(mat={'roughness':float(sys.argv[2])}) for m in M['meshes'] if m['name']=='hair'];json.dump(M,open(sys.argv[1],'w'),separators=(',',':'))" $O/kate.json ${HAIRR:-1.0}   # 머리 광택 줄 줄이기
[ "${TIDY:-0}" = 1 ] && python3 kate/hairunder.py $O/kate.json   # 속머리(겹 사이 틈 메우기, 다른 머리만)
python3 kate/edgefix.py $O $HAIR   # 머리 테두리·입술 사이 흰 줄 다듬기(2026-12-16 케이트4)
[ "${BLOUSE:-1}" = 1 ] && python3 kate/blouse.py $O/kate.json ${BLOUSECOL:-226,104,150}   # 재킷 안 핑크 블라우스(2026-12-16 케이트3): 재킷 V 틈 피부를 매끄러운 목선으로 칠함
SC=$(python3 -c "import numpy as np,sys;b=np.load(sys.argv[1])[:13380];print(16.4/(b[:,1].max()-b[:,1].min()))" $O/base.npy)
python3 scale.py $O/kate.json $O/kate.json $SC   # 맨발 키 164cm(2026-12-16 사용자 설정, 전 163)
# 게임용 모델(2026-12-16 케이트3, 레이첼과 같은 방식): 속머리(hairin)·이·혀는 뺌 → 저장소 chars/kate/에 복사
mkdir -p $O/game && DROP=teeth,tongue,hairin HEADY=7.6 COVERS=suit,shoes TARGET='{"body":4200,"eyes":320,"lashes":160,"shoes":400,"suit":4200,"shirt":600,"hair":99999}' python3 decimate.py $O/kate.json $O/tmp_game.json | tail -1
LIPS=0 SHARP=0 python3 -I textures_game.py $O/tmp_game.json $O/game/ | tail -1 && mv $O/game/hero_game.json $O/game/kate_game.json && rm -f $O/tmp_game.json
python3 rachel/gamefix.py $O/game/kate_game.json
rm -f $O/t.r.json; echo "완료: MHDIR=$O MODEL=kate.json"
