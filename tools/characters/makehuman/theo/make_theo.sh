#!/bin/bash
# 테오(학생, 부잣집 도련님) 만들기 (2026-12-15). 잭과 같은 스크립트 방식.
# bash make_theo.sh <재료폴더> <출력폴더>   재료폴더: mpfb/mpfb/data, sys/(+ sys/comm/h2809 Short Messy Hair CC0)
set -e; R=${1:?재료폴더}; O=${2:?출력폴더}; mkdir -p "$O"; cd "$(dirname "$0")/.."
M=$R/mpfb/mpfb/data
python3 theo/tex_theo.py $R/sys $O >/dev/null
python3 -I build.py $M $R/sys $O theo/theo.json | tail -1
python3 -I rig.py $M $O $O/model.json $O/t.r.json >/dev/null
python3 -I expr.py $M $O $O/model.json $O/t.r.json $O/theo.json >/dev/null
SC=$(python3 -c "import numpy as np,sys;b=np.load(sys.argv[1])[:13380];print(17.9/(b[:,1].max()-b[:,1].min()))" $O/base.npy)
python3 scale.py $O/theo.json $O/theo.json $SC   # 맨발 키 179cm(2026-12-16 사용자 설정, 전 178)
rm -f $O/t.r.json; echo "완료: MHDIR=$O MODEL=theo.json"
