#!/bin/bash
# 여러 각도 사진(머리 확인용, 2026-12-16): bash angles.sh <출력폴더 MHDIR> <사진 접두어>
# 얼굴 가까이 정면·비스듬히·옆·뒤 비스듬히·뒤·반대 옆·위에서 + 전신 앞·뒤 (angle_shots.json)
D=$(cd "$(dirname "$0")" && pwd)
VW=900 VH=1100 MHDIR=$1 MODEL=${MODEL:-kate.json} python3 $D/../gallery/run.py $D/angle_shots.json $2 2>&1 | tail -1
