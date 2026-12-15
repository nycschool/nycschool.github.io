#!/bin/bash
# 제이미(도구 폴더 이름 theo) 게임용 가벼운 모델(2026-12-15 어려운일1): make_face.sh로 만든 <출력>/theo_p.json → <출력>/game/jamie_game.json + 그림
# bash make_game.sh <출력폴더>   → 결과를 chars/jamie/에 복사해 쓴다(삼각형 약 11,800개, 합계 약 1.4MB)
set -e; O=$(realpath $1); cd "$(dirname "$0")/.."; rm -rf $O/game; mkdir -p $O/game
# 블레이저(suit)는 4200개 아래로 줄이면 등에 접힌 자국·밑단 틈이 생김. NORMAL_MESHES에 suit를 넣으면 소매 단추가 검게 삐침(넣지 않음)
HEADY=7.9 LIPS=0 SHARP=0 TARGET='{"body":5200,"eyes":320,"lashes":368,"suit":4200,"shoes":480,"hair":1100}' python3 decimate.py $O/theo_p.json $O/tmp_game.json | tail -2
LIPS=0 SHARP=0 python3 textures_game.py $O/tmp_game.json $O/game/ | tail -1; rm -f $O/tmp_game.json; mv $O/game/hero_game.json $O/game/jamie_game.json
echo "완료: $O/game/ → chars/jamie/"
