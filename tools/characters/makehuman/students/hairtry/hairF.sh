#!/bin/bash
# F3(학생 F 3번 변형: 갈색 머리, 피부 조금 어둡게)에 머리 하나 씌워 찍기
S=${S:-/tmp/claude-0/s/836857831156/scratchpad}; h=$1; O=$S/hf/$h; mkdir -p $O
cd /home/user/nycschool.github.io/tools/characters/makehuman
hd=$([ -d $S/R/sys/hair/$h ] && echo hair/$h || echo comm/h$h)
python3 -c "import json,sys;d=json.load(open(sys.argv[1]));[p.update(dir=sys.argv[2],tex='hair_h'+sys.argv[3]+'.png') for p in d['parts'] if p['name']=='hair'];json.dump(d,open(sys.argv[4],'w'))" $S/out/FB.json $hd $h $O/cfg.json
K=0; [ "$h" = 2809 ] && K=0.5
MHAIR=$h FR_K=$K SD_K=$K HAIRRGB=80,54,34 SKINTINT=0.82,0.645,0.5 SKINSRC=skins/young_caucasian_male/young_lightskinned_male_diffuse.png bash theo/make_face.sh $S/R $O/cfg.json $O > $O/log.txt 2>&1
[ -f $O/theo_p.json ] || { echo "$h 실패"; exit 0; }
VW=540 VH=675 MHDIR=$O MODEL=theo_p.json python3 gallery/run.py theo/face_shots.json $O/f >/dev/null 2>&1 && echo "$h 완료"
