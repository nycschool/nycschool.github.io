#!/bin/bash
# 테오 얼굴 후보 만들기(2026-12-15 어려운일1): 체형 값 + 앞머리 정리 + 눈썹·음영 그림
# bash make_face.sh <재료폴더> <theo_faceX.json> <출력폴더>  → 출력폴더/theo_p.json (사진: MHDIR=<출력> MODEL=theo_p.json VW=1080 VH=1350 python3 ../gallery/run.py theo/face_shots.json <출력>/f)
set -e; R=$(realpath $1); C=$(realpath $2); O=$3; mkdir -p $O; O=$(realpath $O); cd "$(dirname "$0")/.."; M=$R/mpfb/mpfb/data
python3 theo/tex_theo.py $R/sys $O >/dev/null
python3 -I build.py $M $R/sys $O $C >/dev/null
python3 -I rig.py $M $O $O/model.json $O/t.r.json >/dev/null
python3 -I expr.py $M $O $O/model.json $O/t.r.json $O/theo.json >/dev/null
SC=$(python3 -c "import numpy as np,sys;b=np.load(sys.argv[1])[:13380];print(17.8/(b[:,1].max()-b[:,1].min()))" $O/base.npy)
python3 scale.py $O/theo.json $O/theo.json $SC >/dev/null
FR_Y0=${FR_Y0:-9.6} FR_K=${FR_K:-0.5} SD_Y0=${SD_Y0:-8.6} SD_K=${SD_K:-0.4} python3 theo/hairfix.py $O/theo.json $O/theo_h.json
python3 theo/face_paint.py $O/theo_h.json $O/theo_p.json $C
rm -f $O/t.r.json $O/model.json; echo "완료: MHDIR=$O MODEL=theo_p.json"
