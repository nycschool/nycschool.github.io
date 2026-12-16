#!/bin/bash
# $1 = 폴더(hf/<머리> 또는 he/<머리>): 정면·옆·뒤 3장
S=/tmp/claude-0/s/836857831156/scratchpad; O=$S/$1; M=$([ -f $O/theo_p.json ] && echo theo_p.json || echo rachel.json)
cd /home/user/nycschool.github.io/tools/characters/makehuman && VW=540 VH=675 MHDIR=$O MODEL=$M python3 gallery/run.py $S/shots3.json $O/t >/dev/null 2>&1 && echo "$1 완료"
