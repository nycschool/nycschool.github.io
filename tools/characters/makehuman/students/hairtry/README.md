# 머리 모양 시험(2026-12-16 학생들3)
- 머리 하나를 학생 몸에 씌워 찍기: `hairF.sh <머리>`(F3 남, out/FB.json 필요), `hairE.sh <머리>`(E2 여, out/EB.json 필요). 맨 위 `S=` 스크래치 경로를 새 세션 경로로 바꿔 쓴다. 재료는 `$S/R`(theo/README.md '재료' + 머리 자료 assets.json nid로 sys/comm/h<번호>/)
- 정면·옆·뒤 3장: `shot3.sh hf/<머리>` (shots3.json), 시안: `node sheet3.js <S> <시각>` (keep3.txt, nm.json 이름표)
- hairlist.txt: 번호 1~39 순서(사용자에게 보여 준 번호)
