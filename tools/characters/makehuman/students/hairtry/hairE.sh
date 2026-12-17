#!/bin/bash
# E2(학생 E 2번 변형: 밤색 머리, 어두운 피부)에 머리 하나 씌워 찍기
S=${S:-/tmp/claude-0/s/836857831156/scratchpad}; h=$1; O=$S/he/$h; mkdir -p $O
cd /home/user/nycschool.github.io/tools/characters/makehuman
W=0; [ "$h" = 2893 ] && W=0.32
HAIR=$h HAIRGRAY=1 HAIRTINT=0.5,0.29,0.18 WAVE=$W SKINTINT=0.70,0.48,0.32 SKINSRC=skins/young_caucasian_female/young_lightskinned_female_diffuse.png bash rachel/make_rachel.sh $S/R $O $S/out/EB.json > $O/log.txt 2>&1
[ -f $O/rachel.json ] || { echo "$h 실패"; exit 0; }
VW=540 VH=675 MHDIR=$O MODEL=rachel.json python3 gallery/run.py theo/face_shots.json $O/f >/dev/null 2>&1 && echo "$h 완료"
