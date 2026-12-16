# 레이첼 (학생, 2026-12-15 시작, 게임에는 아직 넣지 않음)

- 사용자 요청: 실제 인물(가십걸 세리나, 블레이크 라이블리) 사진과 비교하며 최대한 비슷하게. 참고 사진은 위키백과·위키미디어(스크래치에서만 씀, 저장소에 안 올림)
- 만들기: `bash make_rachel.sh <재료> <출력> [몸값 json]` → 사진 `bash shoot.sh <출력> <접두어>`(정면·비스듬히 전신 + 웃는 얼굴)
  - 재료: ../README.md 1번(MPFB2, 기본 재료) + 머리 2893 fhair01(CC0)을 `<재료>/sys/comm/h2893/`에 (assets.json nid 2893 files)
  - 몸 `rachel.json`: 케이 몸 바탕, 키 176cm, 긴 다리. 얼굴은 긴 계란형·또렷한 턱끝·긴 코·도톰한 입·덮인 눈꺼풀
  - 머리: fhair01(옆 가르마 긴 머리)을 꿀빛 금발로 칠하고(`hairgold.py`) 귀 아래부터 웨이브(`hairwave.py`, WAVE=0.15 WAVEL=1.7). 1471(O4saken)·long01도 비교해 봄
  - 교복: female_elegantsuit01을 네이비 블레이저 + 버건디·네이비 체크 치마로 다시 칠함(`tex_rachel.py`), 구두 shoes03 검정(흰 양말)
  - 화장: ../makeup.py(LID 0.3)
- 얼굴 후보 `faces/faceA~D.json`: A 눈매만 세리나형 / B A + 긴 얼굴·긴 코 / C A + 넓고 도톰한 입·각진 턱 / D B+C
- 2026-12-15 안어색 다듬기(`suitfix.py`, build 다음): 어깨에 묻은 체크무늬를 네이비로, 치마 밑단 앞 뾰족한 끝을 고르게, 웨이브 약하게(0.12·2.0), 눈동자 짙은 청록, 속눈썹 eyelashes01(가볍게)
  - 흰 셔츠 칠(SHIRT=1)은 V 틈이 좁아 목에 흰 얼룩처럼 보여 기본으로 끔
- 2026-12-15 사용자 선택: 갸름 1번 → 머리 위아래 짧게 D(`faces/shortD.json`) → "조금만 더 갸름하게" → 옆선 좁히기 0.22·0.35(`rachel.json`의 narrow, `narrow.py`). 이것이 지금 얼굴
- 게임용 모델 `chars/rachel/rachel_game.json` + 그림 6장(make_rachel.sh 끝에서 만듦, 삼각형 11,966). 게임에서는 표정 없이 무표정. 머리카락을 줄이면 정수리 두피가 비쳐 머리카락은 줄이지 않음. **게임에는 아직 연결 안 함**
- 흰 셔츠·깃(`shirt.py`, 2026-12-15): 몸 앞가슴·목 둘레 면을 복사해 띄운 흰 조각(점마다 몸 src를 써서 같이 움직임)
- 머리 가닥 꺾임(2026-12-15): `hairwave.py` 끝 타우빈 다듬기(HSMOOTH=4), 조각 가장자리 점은 고정(안 하면 뒤통수 가운데가 갈라짐)
- 게임 연결(2026-12-15 캐릭터11, 제이미와 같은 방식): index.html `heroChar`·`kayModel` BR 목록·`KA.rachel`(잭 팔 값)·`CHARS` 제이미 다음·`heroLines`와 카드 인사(대사·목소리가 없어 케이 것 임시), `chars/idle.js` `WHO.rachel`(잭 값), 카드 사진 `img/chars/rachel.webp`(card_photo.js). 로컬에서 고르기→정보→복도 걷기 확인
- 소개 문구 'Sunshine with a secret' 사용자 확정(2026-12-15 레이첼2). 카드 동작은 아직 잭 것
- 2026-12-15 레이첼2: 허리 뒤 빨간 점은 그림 번짐이 아니라 줄인 모델에서 치마 윗단이 블레이저 밖으로 삐져나온 것(체크 칸을 초록으로 칠해 확인) → `gamefix.py`가 블레이저 밑단 위 치마 점을 6% 안쪽으로. 같은 스크립트가 게임용 머리 그림을 12% 어둡게(사용자 선택 B, HAIRK). make_rachel.sh 끝에서 돈다
- 대사 `docs/RACHEL_LINES.md` 187줄(사용자 승인), 목소리 Kokoro af_aoede(사용자 선택 B) `sfx/rachel/` 187개, `tools/voice/rachel_lines.py`. index.html `RLINES`, 목소리 크기 0.74(케이보다 3.5dB 커서)
- 카드 고유 동작: 머리 넘기기(rflip)·손가락 인사(rflut)·허리에 손(rhip), chars/idle.js (2026-12-15 레이첼2 사용자 선택 A·C·D). 서 있기 값은 잭 것
- 2026-12-15 레이첼2 얼굴 다듬기(사용자 선택): 입 작게 D(mouth-scale-horiz-decr 0.6), 눈 양옆 옆선 넣기 A(`eyeside.py` 0.3), 볼살 채우기 B(`cheekfill.py` 0.05), 광대뼈 지금과 A의 중간(cheek-bones-incr 0.125 + `cheekbone.py` 0.015). 값은 rachel.json, make_rachel.sh가 narrow 다음에 차례로 돌림. 카드 서 있기는 케이 값(다리 모으고 팔 곧게)
- 표정 사용 제한(2026-12-15 레이첼2 사용자 결정): 레이첼에게 grin(활짝 웃음)·wink(윙크)·angry(화남)·cheer(환호)는 고친 뒤에 쓴다. 그때까지 사진·영상·게임에는 neutral·smile·smug·surprise·sad·focus만 쓴다(확인 사진 rachel_faces10의 3·5·7·10번)
- 표정 개선본(2026-12-16 레이첼2 사용자 요청 '눈꺼풀 전에 개선한 거, 표정 전반 개선본 업데이트'): 세리나표정1·2 방법을 게임 모델에 적용 — body.jpg 눈꺼풀 메움(lidfill 4 2.5 0.97)·입 안쪽 어둡게(innerdark 110 45 42 2), 표정 unit 34개(expr_game.py UNITS=all, 이 저장소엔 room1009가 없어 BASE=자기 고해상도 rachel.json, PUSH 0.14 BIG 0.08), 입꼬리 틈 expr_seal.js(한 번만), chars/face_expr.js 상황 표정 rachel(A09·A19·A16·A13·B15·B11·A07·A04). 게임에서 말할 때 눈·눈썹·깜빡임과 상황 표정이 나온다. 
- 2026-12-16 레이첼2 표정 후보 D 적용(사용자 선택): 이·혀 폭 0.78(rachel.json teeth, `teeth.py`), 사진용 표정 값 `rachel/faces.json`(grin·wink·angry·cheer 부드럽게, shoot.sh가 FACES로 씀). 이 사이 어두운 곳 옅게(케이 자산2 값: `expressions/teeth_gray.py` 232 + `teeth_soften.py` 0.5, make_rachel.sh). 이 네 표정 사용 제한은 레이첼3에서 42개 안어색 개선을 마친 뒤 풀기로 함
- 남은 일(레이첼3로 넘김): ① 게임 모델 눈 감을 때 눈구석·눈꺼풀 위로 흰자 쐐기가 보임(expr_game PUSH·BIG를 올려도 남음 → eyes 조각에 closure morph로 눈알을 뒤로 넣는 방법 등) ② 표정 42개 시트 안어색 개선(사용자 요청 "42개 표정샷 안어색개선", tools/tests/face_sheet_game.js ID=rachel FILE=rachel_game.json MG=1.2 NM=1 CY=0 Z=2.6 PHONE=1, 표정 목록은 chars/face_expr.js W를 ['코드','번호','이름',{값}] 줄로 만든 파일) ③ cheer에서 아랫니 가운데 어두운 틈

- 2026-12-16 레이첼3 눈 감을 때 흰자 쐐기 고침(사용자 선택 B): 줄인 게임 몸에서 윗눈꺼풀 가장자리(눈꺼풀 살과 눈구멍 안쪽 면 사이 그림 이음매 고리)가 감아도 덜 내려와 눈꼬리에 눈알이 보였음. `../eyelid_seal.py`(GAP -0.015 KL 0.4, 한 번만)로 윗줄을 아랫줄까지 내리고 `../eyeball_close.py`(BACK 0.25 SHR 0.08)로 감을 때 눈알을 살짝 뒤로. make_rachel.sh가 expr_game 다음에 돌림. 다른 인물에도 쓸 수 있음
- 같은 날 찾은 것: `tools/tests/face_sheet_game.js`가 몸 표정을 입 둘레 점만 화면에 옮겨(mouth.js set) 눈·눈썹 쪽 몸 표정이 게임과 다르게 찍혔음 → 고침. 그 전 표정 시트(레이첼2의 42개 시트 포함)의 눈 모양은 실제 게임과 다름
- 2026-12-16 레이첼3 표정 38개 안어색 개선(2회): 고친 시트 도구로 다시 보니 눈은 깨끗하고, 뽀뽀(A12)·황홀(B14)에서 아랫입술이 상자처럼 튀어나오고 슬픔(B10) 아랫입술이 부풀었음 → 표정 값은 모든 인물이 같이 쓰므로 레이첼 모델의 unit만 줄임(`../unit_scale.py` mouth-protusion 0.3·mouth-pursing 0.5·mouth-depression 0.5, make_rachel.sh). 표정 목록은 chars/face_expr.js W 38개(예전 42개라고 적은 것은 room1009 목록)
