#!/bin/bash
# 비교 사진: bash shoot.sh <출력폴더 MHDIR> <사진 접두어>  → 정면 전신, 비스듬히 전신, 얼굴
D=$(cd "$(dirname "$0")" && pwd)
FACES=$D/faces.json VW=1080 VH=1620 MHDIR=$1 MODEL=${MODEL:-rachel.json} python3 $D/../gallery/run.py $D/cmp_shots.json $2 2>&1 | tail -1
