# 크리스 (학생, 척 베이스 느낌, 2026-12-15 "크리스1" 세션 시작, 게임에는 아직 넣지 않음)

- 사용자 요청: "척 베이스로 사진 가져와서 최대한 비슷하게". 참고 사진: 로튼 토마토 가십걸 6시즌 장면(media.baselineresearch.com 721761 체크 블레이저+나비넥타이, 721776·721780 줄무늬 정장, 721766). 참고 사진은 저장소에 넣지 않음
- 모습: 짙은 갈색 머리를 위·뒤로 넘김(커뮤니티 머리 2892 "mhair02", 목록은 CC0이나 파일 머리글에 AGPL3 문구), 굵고 낮은 일자 눈썹, 덮인 눈꺼풀, 밝은 갈색 눈, 도톰한 아랫입술, 약간 각진 얼굴
- 시안(옷): A 파란 체크 블레이저+파란 나비넥타이 / B 차콜 줄무늬 정장+라일락 넥타이 / C 학교 네이비 블레이저+버건디 체크 나비넥타이 / D 버건디 재킷+검정 나비넥타이 → **2026-12-15 사용자 선택: A**
- 만드는 법: 재료는 ../README.md 1번 + 머리 2892(assets.json nid 2892의 files를 sys/comm/h2892/에)
  - `OUTFIT=A bash chris/make_chris.sh <재료> chris/chris.json <출력>` → `MHDIR=<출력> MODEL=chris_p.json VW=1080 VH=1350 python3 gallery/run.py <장면.json> <출력>/f`
  - 장면: jack/stand_shots.json 0·1번(전신) + theo/face_shots.json(얼굴 정면·비스듬히)
  - `tex_chris.py`: 옷 그림(나비넥타이는 넥타이 자리를 셔츠로 칠하고 매듭 자리에 나비 모양을 그림). `face_paint_c.py`: 테오 것 + `paint.scalp`(머리카락 밑 이마 위 흰 띠를 머리색으로). `quiff.py`: short02 머리를 올려 보던 것(지금은 안 씀, QUIFF=1일 때만)
- 나비넥타이(A): 옷 그림으로는 넥타이 모양이 돼서 `bowtie.py`로 따로 만든 입체 나비넥타이를 깃 아래 붙임(OUTFIT=A면 make_chris.sh가 자동으로 붙임). 위치·크기·색은 환경값 BT_Y·BT_Z·BT_W·BT_H·BT_COL
- 나비넥타이 색: 참고 사진처럼 연한 하늘색(BT_COL 140,184,230, 2026-12-15 사용자 선택)
- 게임용 모델: make_chris.sh 마지막에 decimate.py(COVERS=suit,shoes) + textures_game.py → `chars/chris/chris_game.json` + 그림(삼각형 11,834, 합계 약 1.4MB). 카드 사진 `img/chars/chris.webp`(tools/characters/card_photo.js)
- 게임 연결(2026-12-15): index.html heroChar·kayModel(BR 묶음)·KA.chris=잭 값·CHARS 맨 앞(소개 문구 "I'm Chris Hartman.", 2026-12-15 사용자 선택 A. 성 Hartman = 학교 이름 집안), chars/idle.js WHO.chris(잭 값). 대사는 docs/CHRIS_LINES.md 126줄(2026-12-16, index.html CLINES_D). 목소리 Kokoro bm_lewis(sfx/chris/, tools/voice/chris_lines.py). 시험: 고르기 화면·복도 걷기 오류 없음
- 남은 것: 학교 인사 hi_n.mp3는 제이미3 브랜치(claude/jamie3-voice)에서 bm_lewis로 다시 만듦(이 브랜치는 예전 am_puck)
