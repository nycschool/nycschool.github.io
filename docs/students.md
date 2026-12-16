# 학생 조연 (학생들1 세션, 2026-12-15)

- 역할: 카지노 손님처럼 학교 복도·교실·카페테리아·강당에 나오는 배경 학생. 주인공급 제이미·레이첼과 별개
- 명단 12명(A~L) 시안은 그림으로만 있음(머리색·소품·장소·행동). 확정한 모델이 늘면 `tools/characters/makehuman/students/variants.py`의 `BASES`에 한 줄 추가 → `python3 students/variants.py`로 `chars/students.json` 다시 만들기(변형이 자동으로 늘어남)
- 확정 모델(2026-12-15 사용자 선택): `chars/student_a`(여, 금발 긴머리) `student_b`(남, 갈색) `student_c`(여, 흑발 포니테일) `student_d`(남, 붉은 머리). 만든 법·재료: `tools/characters/makehuman/students/gen_faces.py`(후보 A~D 생성), 체형·머리·색은 그 안 `ST` 표
- 사용자 결정: 확정 모델 4명을 머리색·피부색·눈색·안경 유무·근육(몸 굵기)·키로 여러 명으로 만들어 학생들로 넣는다. 새로 확정할 때마다 같은 방식으로 계속 적용
- **게임에 넣음(2026-12-15 학생들2, 브랜치 claude/epic-keller-ybchx8)**: index.html `stuCrowd`·`stuModel`·`stuInst`·`stuHair`·`stuEye`·`stuGlasses`·`stuSit`(grep). `kayInst(M,seat,ch)`가 인물 이름을 받아 주인공 말고도 여러 인스턴스를 만든다(`K.ch`가 있으면 kayWalk가 그 인물 팔 값을 씀). 학교 학생은 extras.js `wiStu`(21명: 1층 16·2층 5)
  - 머리색: 곱하기로는 검은 머리를 밝힐 수 없어 머리·눈썹 그림을 다시 칠함. 목표 색은 머리색 이름별 `STU_HC`(안어색개선 4회로 맞춤), 이름이 없으면 금발 기준 × hairMul. 눈썹은 밝은 머리일수록 어둡게 피부는 재질 색 곱하기, 눈은 눈동자만 색조 바꿈, 안경은 머리뼈에 붙인 상자·고리 모양
  - 성능: 학교 안(걷는 중, 학교 범위)에 있을 때만 그리고 카메라에서 22m(`STU.far`)보다 먼 학생은 숨김. 끄기 `?stu=0`(예전 행인 모양)
  - 확인 사진: `node tools/tests/students_sheet.js <폴더> sheet`
- (예전 메모) 변형을 게임에 넣기 계획
  - 현재 학교 학생(`extras.js` `wiCrowd`, 길 행인 모양 약 21명)을 변형으로 교체. `kayModel`·`kayInst`(index.html 4749~)는 주인공 하나(`heroChar()`)에만 묶여 있어, 모델 경로를 인자로 받게 고치고 인스턴스를 여러 개 만들어야 함
  - 변형은 새 빌드 없이 재질 색 곱하기(hairMul·skinMul)와 g2.scale(height·width)로. 눈색은 눈 그림 색조 바꾸기, 안경은 머리뼈에 붙이는 간단한 모양(round·square)을 직접 만들어야 함(재료에 없음)
  - 걷기·앉기 동작은 `kayWalk`와 `wiCrowd`의 put(sit)·걷는 학생 6명 로직을 바탕으로 함. 모바일 성능: 학생 1명 약 1.2만 삼각형이라 24명 모두 켜면 무거울 수 있음 → 학교 안에 있을 때만 그리고, 먼 학생은 숨기기
- 데이터: `chars/students.json`(변형 24명: id, base, hair/hairMul, skinMul, eye, glasses, height, width)

## 학생들2 → 학생들3 인수인계 (2026-12-16)
- 사용자 선택(2026-12-16): 명단 12명 중 **학생 E·F·G·H**를 다음 확정 모델로 만든다. 학생 A~D 때처럼 학생마다 얼굴 후보 A·B·C·D를 그림으로 보여 주고 고르게 한다
- E~H의 생김새(머리색·소품·장소·행동)는 저장소에 없다. '학생들' 세션(session_01CejgdAgnvhbVHrN8cPSDSt) 대화 앞부분의 명단 시안 설명에서 찾는다(list_events, kinds ["assistant"], before_id로 앞쪽 페이지). 못 찾으면 그 사실을 말하고 E~H 설명 후보를 시안으로 먼저 보여 준다
- 만드는 법: `tools/characters/makehuman/students/gen_faces.py`의 `ST` 표에 E~H를 더해 후보 생성(여학생은 rachel/make_rachel.sh, 남학생은 theo/make_face.sh 방식). 재료는 theo/README.md '재료' 줄대로 다시 받는다
- 확정하면: 게임용 모델 `chars/student_e`… → `variants.py`의 `BASES`에 한 줄 → `python3 tools/characters/makehuman/students/variants.py` → 엔진은 그대로 늘어남(머리색은 이름별 `STU_HC`로 칠하므로 hairMul만 맞으면 됨). 확인 사진 `node tools/tests/students_sheet.js <폴더> sheet`(서버 8802)
- 학생들2에서 남긴 것: 앉은 학생 자세 확대 확인, B 모델 머리 틈 밝은 점, 휴대폰 성능 재기(사용자가 아직 고르지 않음)

## 학생들3 (2026-12-16): 학생 E~H 확정
- 명단(학생들 세션 roster): E 여 갈색 웨이브·목도리·도서관 공부 / F 남 검은 짧은머리·운동복 재킷·강당 농구공 / G 여 은발 단발·헤드폰·복도 음악 / H 남 금발 짧은머리·느슨한 타이·로비 휴대폰. 나머지 I~L은 아직(I 여 흑발 숏컷·스케치북·미술실, J 남 갈색 곱슬·과학 고글·과학실, K 여 밤색 땋은머리·치어 리본·강당, L 남 검은 머리·카메라·복도)
- 사용자 요청: 후보끼리 "완전히 다르게" → 후보를 아프리칸·히스패닉·북유럽 3가지(인종 비율 + 피부 그림)로, 머리 모양도 후보마다 다르게(39가지 머리 모양 그림에서 추천 조합). `gen_faces.py`의 `FACE`·`SKIN`, 학생별 `hairs`
- 확정(사용자 2232): E=B 히스패닉·긴 웨이브(2893), F=B 히스패닉·짧은 머리(short02), G=C 북유럽·앞머리 일자 단발(1681), H=B 히스패닉·남자 머리(2892) → `chars/student_e~h`. 남학생 게임용은 `theo/make_game.sh <후보폴더>`, 여학생은 make_rachel.sh가 만든 `game/`
- 남학생 다른 머리: `theo/tex_theo.py`의 `MHAIR`(기본 재료 hair/<이름> 또는 comm/h<번호>), 앞머리 정리(hairfix)는 2809 말고는 끔. 피부: `SKINSRC`·`SKINTINT`. 은발: `rachel/hairgold.py`의 `HAIRGRAY`
- 변형 48명: 학생마다 첫 변형(_0)은 명단 머리색(ORIG), 명단 순서는 A~H 번갈아(학교는 앞에서부터 21명을 씀). 엔진 `STU_HC`에 '은발' 추가
- 재료: 머리 자료는 assets.json nid로 받음(2808 2893 176 1677 3694 1681 2892 등). 받다 끊기면 HTML이 저장되니 확인
- 학생 머리 모양 후보(2026-12-16 사용자가 39가지에서 고름, F3·E2에 씌워 정면·옆·뒤 확인): 남 10가지 1(afro01), 7(short01), 8(short02), 9(short03), 10(short04), 25(220), 27(2477), 31(2809), 34(2892), 39(936) / 여 26가지 1(afro01), 3(bob02), 4(braid01), 6(ponytail01), 7(short01), 8(short02), 9(short03), 11(1334), 12(1335), 13(1336), 14(1337), 16(1673), 17(1677), 18(1681), 19(1685), 20(1689), 21(176), 25(220), 27(2477), 30(2808), 32(2810), 34(2892), 35(2893), 37(3542), 38(3694), 39(936). 번호는 머리 자료 목록(기본 재료 hair 10개 → comm 번호 글자순) 순서. 아직 변형에 넣지 않음

## 학생들3 → 학생들4 인수인계 (2026-12-16)
- 끝난 것: 학생 E~H 확정·게임 연결(변형 48명), 머리 모양 39가지 시험 → 사용자가 고른 후보 목록(바로 위 줄: 남 10·여 26)
- 다음 할 일(사용자가 아직 안 고름): ① 고른 머리 모양을 학생 변형에 섞어 넣기(지금 엔진은 기본 모델 하나에 머리 하나. 머리 모양별로 기본 모델을 따로 만들거나, 머리 조각만 따로 만들어 갈아 끼우는 방식 중 택해야 함) ② 학생 I~L 만들기 ③ 휴대폰 성능 재기(학생 모델 8개) ④ 소품(목도리·헤드폰 등) ⑤ E 모델 셔츠 깃 톱니
- 남학생 몸에서는 긴 머리가 어깨 위에서 잘림(theo 방식). 2445는 색이 안 칠해짐. 머리 시험 도구: `tools/characters/makehuman/students/hairtry/`

## 학생들4 (2026-12-16)
- 사용자 선택: ① 머리 모양 섞기 ② 학생 I~L ④ 소품 ⑤ E 셔츠 깃 (③ 성능 재기는 안 함)
- ⑤ 끝: E는 블레이저 V 틈 끝에 살이 보였음 → 게임 모델 셔츠를 늘림(`students/shirtpatch.py <game.json>`). 새로 만드는 여학생은 `rachel/shirt.py`가 고쳐져 깃 위·아래 톱니 없음·V 틈 끝까지 셔츠
- ② I~L 얼굴 후보: `gen_faces.py` ST에 I~L(후보마다 머리 모양 다르게, 고른 목록 안에서). 'IB'처럼 후보 하나만 만들 수 있음. 시안은 스크래치에만(사용자 고르기 기다림)
- ④ 소품: 엔진 `stuProp`(index.html, grep) — 변형의 prop {k:'scarf'|'phones'|'ball'|'phone'|'tie', c, c2}. 머리·목·가슴·손뼈에 붙임. 치수는 `stuMeasure`(몸·머리카락 끝에서 잼). 아직 students.json에 prop을 넣지 않음(사용자 색 고르기 기다림). 남학생은 이미 줄무늬 타이를 매고 있어 '느슨한 타이'는 후보에서 뺌. 사진 `tools/tests/students_prop.js`
- 재료: 후보 머리 220·936·1335·1336·2809는 자료 목록은 CC0인데 파일 머리글에 AGPL3 문구가 있음(제이미 머리 2809도 같음)
