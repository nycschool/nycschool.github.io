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
