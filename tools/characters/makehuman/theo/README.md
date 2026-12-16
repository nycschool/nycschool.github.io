# 테오 (학생, 부잣집 도련님, 2026-12-15 시작, 게임에는 아직 넣지 않음)

- 시안: 학생 3 B "테오"(금발 헝클어진 머리, 네이비 블레이저, 회색 바지, 버건디 넥타이·목도리). 목도리는 아직 안 만듦
- 지금 방식(A): `bash make_theo.sh <재료> <출력>` → 사진 `MHDIR=<출력> MODEL=theo.json python3 ../gallery/run.py ../jack/stand_shots.json <접두어>`
  - 몸 `theo.json`(젊은 남자, 마른 쪽, 179cm — 2026-12-16 사용자 설정, 전 178. 게임 모델 chars/jamie는 다시 만들지 않고 179/178배로 키움), 옷 `male_elegantsuit01` 다시 칠함(`tex_theo.py`), 구두 shoes04 갈색, 머리 커뮤니티 "Short Messy Hair"(2809, CC0) 금발
- MPFB 방식(B, 비교용): `pip install bpy==5.1.2` → mpfb2-latest.zip을 블렌더 확장으로 설치 → 재료를 `~/.config/blender/5.1/extensions/.user/user_default/mpfb/data/`에 복사하고 A의 그림으로 옷·구두·머리·눈썹 그림을 덮어씀 → `ARM=40 LENS=75 OUT=<폴더> python3 -c "import bpy;exec(open('mpfb_theo.py').read())"`
  - 머리 노멀맵이 물체 기준이라 끔(켜면 머리가 검게 나옴). 팔은 아마추어 Y축으로 40도 내림. 블렌더 5.1에서 MPFB 2.0.18 눈 재질 노드 오류 문구가 나오지만 찍히긴 함
- MPFB 모델을 게임 형식 json으로: `OUT=<폴더> python3 -c "import bpy;exec(open('mpfb_export.py').read())"` → theo_mpfb.json(키·골반 위치는 A에 맞춰 따로 보정함). 게임 엔진으로 찍으면 A와 거의 같음(2026-12-15 비교)

## 2026-12-15 사용자 결정·진행 ("인물" 세션 → "캐릭터2" 세션)
- 만드는 방식: 메이크휴먼(지금 방식 A)으로 진행(사용자 선택). MPFB(B)는 비교만 해 봄. 게임 엔진으로 찍으면 둘이 거의 같았음
- 목도리(`scarf.py`, 직접 만듦): 목에 한 바퀴 + 앞으로 두 자락, 버건디 니트 그림. 사진: `SCGAP=0.2 python3 theo/scarf.py <출력>/theo.json <출력>/theo_s.json <출력>` → `MHDIR=<출력> MODEL=theo_s.json python3 ../gallery/run.py ../jack/stand_shots.json <접두어>`
  - 둘레는 목 가까이(|x|<1.3)만 재야 어깨로 퍼지지 않음. 면 방향이 반대면 앞쪽이 안 보임(고침)
- 얼굴: 사용자 요청 "가십걸 네이트와 비슷하게". 배우 실제 얼굴을 닮게 만들지는 않고, 인상(각진 턱, 또렷한 광대, 파란 눈, 곧은 코, 단정한 명문가 소년)만 살린 얼굴 후보 A·B·C·D를 한 장에 보여 주기로 함 → 다음 할 일
- 다음 할 일: ① 얼굴 후보 4개 ② 앞머리가 얼굴을 덮는 것 줄이기(`../hairlen.py` 참고) ③ 게임용 가벼운 모델(`../decimate.py`, `../textures_game.py`) ④ 게임 연결(학생이 들어가면 기존 10명은 고르기에서 빼고 선생님·교직원으로, 사용자 결정)
- 재료(MakeHuman 자산)는 컨테이너가 바뀌면 다시 받는다: ../README.md 1번 + 머리 2809(assets.json의 nid 2809 files를 sys/comm/h2809/에). scipy 필요(`pip install scipy`)

## 얼굴 후보 (2026-12-15 "캐릭터2" 세션 → "어려운일1" 세션으로 넘김)
- 1차 후보(각진 턱 위주)는 사용자: "네이트보다 시티 아케이드 잭이랑 너무 닮았다"
- 비교 사진: 시리즈 속 네이트 = 로튼 토마토 인물 사진 목록의 가십걸 6시즌 장면(media.baselineresearch.com 721761 정면, 721768 비스듬히). 위키미디어 사진 서버는 이 컨테이너에서 429로 막힘
- 2차 후보 `theo_face{A,B,C,D}.json`(지금 파일): 얼굴 폭↓, 턱끝 좁게(V자), 볼살↓, 눈 작고 가늘게, 눈꺼풀 덮기, 콧날 좁게, 입술 얇게 + 눈썹 그림을 짙은 갈색·굵게(스크래치 brow_dark.py: 알파 MaxFilter(5)×1.3, 색 92,66,40)
- 사용자: "넷 다 같은 거 같다" → 메이크휴먼 target 값만으로는 후보 차이·네이트 인상을 살리기 어려움 → 어려운 일 세션에 요청(사용자 지시)
- 만드는 법: theo_faceX.json을 make_theo.sh의 theo/theo.json 자리에 넣어 빌드 → brow_dark → scarf.py → `gallery/run.py <face_shots.json>`(jack/stand_shots.json의 5번째 장면=얼굴 정면, 같은 장면 yaw 35=비스듬히)

## 얼굴 후보 3차 (2026-12-15 "어려운일1" 세션, 사용자 고르기 기다림)
- 원인: ① 앞머리가 눈썹·이마를 다 덮음 ② 조절값(target)은 1.0까지 줘도 이 화면(밋밋한 조명)에서 거의 안 보임(24개 하나씩 찍어 확인) ③ 눈썹 물체(eyebrow001)가 가늘고 옅음 → 값만 바꾼 후보는 다 같아 보임
- 새 방식 `bash make_face.sh <재료> theo_faceX.json <출력>`: 빌드 → `hairfix.py`(앞머리를 이마선 위로 올림, 옆·뒤 삐친 가닥 당김) → `face_paint.py`(피부 그림 2048에 직접 그림: 눈썹을 원래 눈썹 자리 따라 굵기·곧기·기울기·색으로, 빛·오목함 음영, 눈두덩·볼·턱 그늘, 속눈썹 짙게. 눈썹 물체는 뺌)
  - 그리는 값은 theo_faceX.json의 `"paint"`(brow: thick·flat·tilt·taper·col·a, shade: k·cav·socket·cheek·jaw, lash). 체형 값은 `"targets"`
  - 입술 색 바꾸기(lip)·수염 자국(stubble)은 얼룩이 생겨 끔(값을 주지 않음)
- 지금 후보 `theo_face{A,B,C,D}.json`: A 갸름·낮고 곧은 눈썹·가는 눈 / B 부드러운 소년·큰 눈·옅은 눈썹 / C 각진 턱·짙은 일자 눈썹·깊은 눈 / D V자 턱·올라간 눈꼬리·날렵한 눈썹
  - 공통: 머리통 폭은 조금만 줄이고(head-scale-horiz-decr 0.2) 볼·턱으로 갸름하게, 이마 짧게, head-age-decr로 어려 보이게. 값을 0.8 넘게 주면 마르고 나이 들어 보였음
- 사진: `MHDIR=<출력> MODEL=theo_p.json VW=1080 VH=1350 python3 ../gallery/run.py theo/face_shots.json <출력>/f`(정면, yaw -50) → 한 장 `python3 theo/face_sheet.py <후보폴더(o_A..o_D)> <참고 정면> <참고 비스듬히> <저장.jpg>`(참고 사진은 저장소에 넣지 않음)
- 목도리(scarf.py)는 턱선을 가려 얼굴 시안에서는 뺌. 새 후보 몸에 붙이면 어깨까지 넓게 퍼져 보였음(확인 필요)
- 다음: 사용자가 고르면 미세 조정 1번 → theo.json에 반영(paint 포함) → README 위쪽 '다음 할 일' ③④
- 2026-12-15 사용자: "A·B 사이" → 두 값을 섞은 `theo_faceAB{25,50,75}.json`(숫자 = B 쪽 비율)을 A·B·C로 보여 줌(고르기 기다림). face_sheet.py는 후보 폴더에 cap.json이 있으면 그 이름표·설명을 씀
- 2026-12-15 사용자 선택: 가운데(AB50) + "인중 살짝 더 짧게" → `mouth/mouth-trans-up` 0.45(입을 약 3mm 위로)를 더해 **`theo.json`에 반영함**(targets + paint). 이제 테오는 `bash make_face.sh <재료> theo.json <출력>`으로 만든다(make_theo.sh는 앞머리 정리·얼굴 그림이 빠진 옛 방식). 사용자 확인 기다림
- 2026-12-15 사용자: "턱도 살짝 짧게, 얼굴은 좀 더 갸름하게" → theo.json에 값을 더한 후보 A·B·C·D를 보여 줌(고르기 기다림, theo.json은 아직 그대로)
  - 턱: `chin/chin-height-decr` 살짝 0.35 / 더 0.7
  - 갸름: 살짝 = head-fat-decr 0.6, cheek-volume-decr 0.425, chin-width-decr 0.6, head-scale-horiz-decr 0.25 / 더 = 0.8, 0.625, 0.8, 0.35 + head-invertedtriangular 0.3
  - A 턱 살짝·갸름 살짝, B 턱 살짝·갸름 더, C 턱 더·갸름 살짝, D 턱 더·갸름 더
- 2026-12-15 사용자 선택: A(턱 살짝 짧게 0.35 + 살짝 갸름) → **`theo.json`에 반영, 얼굴 확정**. 빌드는 `bash make_face.sh <재료> theo.json <출력>` → `theo_p.json`(+ skin_f.jpg, lash_f.png). 남은 일은 위 '다음 할 일' ③ 게임용 가벼운 모델 ④ 게임 연결, 그리고 목도리를 새 몸에 맞추기

## 이름은 제이미 (2026-12-15 사용자: "테오 아니고 제이미입니다")
- 이 인물의 이름은 **제이미(JAMIE)**다(docs/WORLD.md 학생 1). 사용자에게 말하거나 새로 쓰는 글·게임 파일에는 제이미(jamie)라고 쓴다. 이 도구 폴더와 파일 이름(theo, theo.json 등)은 그대로 둔다
- 게임용 가벼운 모델: `bash make_game.sh <출력>` → `chars/jamie/jamie_game.json` + 그림 6장(삼각형 11,845개, 약 1.4MB). 눈썹은 피부 그림에 그려져 있어 brows 조각이 없다
- 게임 연결(2026-12-15 어려운일1, 사용자 선택): index.html `heroChar`·`kayModel`의 BR 목록·`KA.jamie`(잭 팔 값)·`CHARS` 맨 앞(기본 선택 jamie)·`heroLines`와 카드 인사(대사·목소리가 없어 잭 것을 임시로 씀), `chars/idle.js` `WHO.jamie`(잭 값 복사), 카드 사진 `img/chars/jamie.webp`(`node tools/characters/card_photo.js jamie`)
- 임시인 것: 소개 문구 'Old money, new start', 대사·목소리(잭 것), 카드 동작(잭 것). 목도리는 아직 안 붙임
- 로컬 시험: localStorage `ca-player` = {pid, char:'jamie', name:'ClaudeTest'} 넣고 `#tapStart` 클릭(pid가 없으면 정보 창이 다시 뜸). 복도에서 걷는 것까지 확인함. 실제 주소 확인은 배포 세션이 main에 올린 뒤
