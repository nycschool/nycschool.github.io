# 테오 (학생, 부잣집 도련님, 2026-12-15 시작, 게임에는 아직 넣지 않음)

- 시안: 학생 3 B "테오"(금발 헝클어진 머리, 네이비 블레이저, 회색 바지, 버건디 넥타이·목도리). 목도리는 아직 안 만듦
- 지금 방식(A): `bash make_theo.sh <재료> <출력>` → 사진 `MHDIR=<출력> MODEL=theo.json python3 ../gallery/run.py ../jack/stand_shots.json <접두어>`
  - 몸 `theo.json`(젊은 남자, 마른 쪽, 178cm), 옷 `male_elegantsuit01` 다시 칠함(`tex_theo.py`), 구두 shoes04 갈색, 머리 커뮤니티 "Short Messy Hair"(2809, CC0) 금발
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
