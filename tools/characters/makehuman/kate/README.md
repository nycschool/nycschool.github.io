# 케이트 (학생 4, 바탕: 블레어, 2026-12-15 시작, 게임에는 아직 넣지 않음)

- 사용자 요청: "블레어 사진 가져와서 최대한 비슷하게". 참고 사진은 로튼 토마토의 배우 사진 목록(media.baselineresearch.com, 시리즈 장면 42·70·90·101번째)과 위키백과 배우 사진. 스크래치에서만 쓰고 저장소에 올리지 않음
- 사진에서 뽑은 특징: 짙은 밤색 긴 머리 + 귀 아래부터 굵은 곱슬, 머리띠, 갈색 눈, 또렷한 아치 눈썹, 하트형 얼굴(넓은 광대·작은 턱), 작고 살짝 들린 코, 도톰한 윗입술, 하얀 피부, 작은 키(163cm)
- 만들기: `bash make_kate.sh <재료> <출력> [몸값 json]` → 사진 `bash shoot.sh <출력> <접두어>`. 재료는 ../rachel/README.md와 같음(MPFB2 + 기본 재료 + 머리 2893 fhair01 CC0)
  - 레이첼 도구(rachel/tex_rachel.py·suitfix.py·narrow.py·hairwave.py)를 그대로 쓰고 다른 것만 따로: `tex_kate.py`(피부·갈색 눈·눈썹 eyebrow002·머리띠 그림), `hairbrown.py`(짙은 밤색), 곱슬(hairwave 0.2·1.0·9.5), `headband.py`(머리카락 겉면을 따라 귀 뒤까지 넘어가는 버건디 벨벳 머리띠, 머리 뼈. 조절 HBW·HBT·HBTILT·HBZ·HBA·HBOFF)
  - 눈썹: eyebrows-angle-down은 안쪽이 내려가 화난 얼굴이 됨 → angle-up 0.5 + trans-up 0.3
- 2026-12-15 안어색 다듬기(3회): 머리 광택 줄 → 머리 재질 roughness 0.62(make_kate.sh가 hair mesh에 mat 넣음, gallery.js가 이 값을 따르게 고침) / 머리 끝 톱니 → 곱슬 0.18·1.15 / 머리띠 들뜸 → 반지름 중앙값 거름(9)+평활(15), 각도 88도 / 놀란 눈 → 눈 크기 반으로, eyefold-down 0.45, 눈두덩 화장 LID 0.22 / 화난 눈썹 → eyebrow001, 색 60,40,29 / 머리색 더 짙게 0.34,0.23,0.17
- 얼굴 후보 `faces/faceA~D.json`: A 둥근 하트형 / B 갸름·뾰족한 턱·높은 광대 / C 짧은 들창코·도톰한 입술·큰 눈 / D B+C (사용자 고르기 기다림)
- 남은 것: 머리카락 광택 줄(fhair01 그림), 게임용 줄이기·게임 연결
