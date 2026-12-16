#!/bin/bash
# 크리스 만들기(2026-12-15 크리스1): OUTFIT=A|B|C|D bash make_chris.sh <재료폴더> <chris.json> <출력폴더>
# → 출력폴더/chris_p.json  사진: MHDIR=<출력> MODEL=chris_p.json VW=1080 VH=1350 python3 ../gallery/run.py ../theo/face_shots.json <출력>/f
set -e; R=$(realpath $1); C=$(realpath $2); O=$3; mkdir -p $O; O=$(realpath $O); cd "$(dirname "$0")/.."; M=$R/mpfb/mpfb/data
python3 chris/tex_chris.py $R/sys $O >/dev/null
python3 -I build.py $M $R/sys $O $C >/dev/null
python3 -I rig.py $M $O $O/model.json $O/t.r.json >/dev/null
python3 -I expr.py $M $O $O/model.json $O/t.r.json $O/chris.json >/dev/null
SC=$(python3 -c "import numpy as np,sys;b=np.load(sys.argv[1])[:13380];print(18.0/(b[:,1].max()-b[:,1].min()))" $O/base.npy)
python3 scale.py $O/chris.json $O/chris.json $SC >/dev/null
if [ -n "$QUIFF" ]; then python3 chris/quiff.py $O/chris.json $O/chris_h.json; else cp $O/chris.json $O/chris_h.json; fi
python3 chris/face_paint_c.py $O/chris_h.json $O/chris_p.json $C
if [ "${OUTFIT:-A}" = A ]; then python3 chris/bowtie.py $O/chris_p.json $O/chris_p.json $O; fi
rm -f $O/t.r.json $O/model.json; echo "완료: MHDIR=$O MODEL=chris_p.json"
# 게임용 가벼운 모델(블랙레드·세리나 방식, CH_GAME=0이면 건너뜀) → <출력>/game/chris_game.json + 그림 → 저장소 chars/chris/에 복사
if [ "${CH_GAME:-1}" = 1 ]; then
mkdir -p $O/game && HEADY=${CH_HEADY:-7.5} COVERS=suit,shoes NORMAL_MESHES=body,suit LIPS=0 SHARP=0 TARGET='{"body":5600,"eyes":200,"lashes":200,"hair":1400,"suit":2600,"shoes":600,"bowtie":330}' python3 decimate.py $O/chris_p.json $O/tmp_game.json | tail -1 && LIPS=0 SHARP=0 python3 textures_game.py $O/tmp_game.json $O/game/ | tail -1 && rm -f $O/tmp_game.json && mv $O/game/hero_game.json $O/game/chris_game.json
fi
