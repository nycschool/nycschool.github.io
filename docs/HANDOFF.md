# 인수인계 문서 (갑자기 미국고등학생이 되었다)

새 대화에서 먼저 읽는 문서입니다. 작업 규칙은 `CLAUDE.md`에 있습니다.

## dev1 → dev2 인수인계 (2026-12-16, 회원 로그인)
- 브랜치 `claude/dreamy-franklin-i66x94`(dev2도 이 브랜치에서 이어 감, main 배포는 배포 세션). 자세한 것 `tools/account/README.md`
- 끝낸 것: 이메일 + 메일로 받은 숫자 4개 로그인(school/account.js), 로그아웃 전까지 유지(ns-auth). 첫 접속 때 담당 선생님 픽시가 "전에 온 적 있어요?"(missions.js welcome, TOON.pixie), 테스트 전 교무실 K가 한 번 더, 레벨 정해진 뒤 저장 권유(나중에 가능, 미션 하나 끝나면 한 번 더), 첫 화면 '이미 계정이 있어요 → 로그인', 일시정지 메뉴 로그인·로그아웃. 로그인 창은 시안 B(아래 시트). 레벨은 로그인 뒤 왼쪽 위 칩에만, 기본 BRONZE I(level.js DEF, has()는 그대로 false). 대화 창 갈림길(talk.js pick 보기의 then·wait, 단계 if)
- 서버: `tools/stats/Code.gs` 하나로 합침(통계 + 회원 + 관리자). 관리자 페이지 /admin/에 비밀번호 칸·회원 탭. 사용자에게 비밀번호 넣은 Code.gs를 파일로 보냄(공개 저장소엔 비밀번호 없음)
- **dev2가 할 일**: 사용자가 Apps Script 배포 주소(…/exec)를 주면 `stats-config.js`의 STATS_URL·ACCOUNT_URL 둘 다에 넣고 `?v=` 올림(index.html·admin/index.html 둘 다) → 실제 메일 받기·로그인·관리자 페이지를 확인(시험 이메일은 사용자에게 번호 보기로 물음) → 확인 뒤 배포 요청(사용자 권장 보기 1)
- 시험: 가짜 서버로 page.route를 쓰는 방식(스크래치 acc_test.js·talk_test.js는 사라질 수 있음. stats-config.js를 route로 바꿔 ACCOUNT_URL을 넣고, 그 주소 POST를 Code.gs와 같은 약속으로 답함)
- 사실: 미션 진행(MISS.done)은 기기에도 저장되지 않아 기기끼리 맞추지 않음

## 제이미2 → 제이미3 인수인계 (2026-12-16)
- 사용자 요청 "목소리 선택": 학생 목소리 정하기(HANDOFF '미고6' 보기 1번). 학생(제이미·크리스·레이첼·케이트)마다 후보 A·B·C·D를 짧은 대사 한 줄씩 한 파일에 A→D 순서로 이어 들려주고(소리 파일, CLAUDE.md 목소리 후보 규칙) 번호로 고르게 한다. 고르면 `tools/voice/school_hi.py`의 VO를 바꿔 sfx/<id>/hi_n.mp3를 다시 만든다
- **목소리 확정(2026-12-16 제이미3, 사용자가 후보 A~H 중 고름)**: 제이미 am_adam, 크리스 bm_lewis, 레이첼 af_aoede, 케이트 bf_lily(Kokoro-82M, 모두 lang en-us). 인사 hi_n.mp3 26개 다시 만듦(브랜치 claude/jamie3-voice). 예전 임시: 제이미 am_liam, 크리스 am_puck, 레이첼 af_heart, 케이트 af_bella. 준비: `tools/voice/jack_lines.py` 머리 줄(venv + kokoro-onnx, 모델은 github thewh1teagle/kokoro-onnx model-files-v1.0)
- 크리스1 세션도 크리스 대사를 손보는 중이라 크리스 목소리는 그 세션과 겹치지 않게 확인
- 테오 얼굴 기록(이름은 제이미로 바뀜): `tools/characters/makehuman/theo/README.md`

## 지금 상태 (2026-12-15)
- 조직 `nycschool`, 저장소 `nycschool/nycschool.github.io`(공개), 브랜치 main. 실제 주소 https://nycschool.github.io/ (GitHub Pages, main에 올리면 자동 배포, 2026-12-15 첫 화면 확인함)
- 시티 아케이드 0.460 본게임만 복제해 시작함. 시티 아케이드와 완전히 분리(사용자 요청)
- 도시는 맨해튼 하나뿐(2026-12-15 사용자 요청: 다른 도시 폴더·사진 삭제, 도시 고르기 창 없음). 첫 화면을 누르면 인물 고르기 → 플레이어 정보 → 바로 출발(`index.html` CITY-LOAD의 ALL, 도시 고르기 블록의 open). 도시 고르기 창 안에 있던 인물 바꾸기 버튼(cpChar)은 지금 갈 길이 없음
- 들어 있는 것: 본게임 `index.html`, 맨해튼(`cities/manhattan/`), 인물(`chars/`), 소리(`sfx/`), 그림(`img/`), 엔진(`lib/`), 도구(`tools/`), 글 문서(`docs/`)
- 뺀 것: 카지노, 댄스게임, Room1009, 예전 파리 넘김 페이지, 시안·영상·릴스 자료(docs/mockups·videos·reels)
- 끊은 것: `CNAME`(지움), 통계 주소(`stats-config.js` 비움, `admin/`은 통계가 없어 지금은 쓸모없음)
- 바꾼 것: 제목 글자(페이지 제목, 불러오기 화면 이름, 공유 그림 글자, 바깥 유입 판별 주소)를 새 이름으로

- 2026-12-15 학교PO2: 제목 '갑자기 미국고등학생이 되었다', 회사 로고 hakjongfighter.com(Montserrat 흰 글씨, 로딩바 남색 #1C2A5E, 최소 1초), 차 없이 걷기(NOCAR), 시작은 학교 복도(HALL, 지도와 분리) → EXIT로 W 46th St, 첫 화면 배경도 복도. 모두 main 배포·실제 주소 확인(dfea25e). 컨셉은 docs/decisions.md '게임 컨셉·제목'

- 2026-12-15 배포는 '배포' 세션 전담(사용자 요청): 다른 세션은 작업 브랜치에만 푸시하고 main에는 배포 세션만 올린다(CLAUDE.md)

## 학교PO2 → 학교PO3 인수인계 (2026-12-15)
- 복도 코드: index.html `HALL`·`hallBuild`·`hallEnter`·`hallLeave`·`hallStep`·`hallCam`(grep). 차 없음은 `NOCAR`·`footStart`. 복도 안에서는 render가 HALL.scene을 그림(첫 화면도)
- 복도 시안 A·B·C·D는 스크래치에만 있었음(A 적용). 실제 학교 복도 사진은 못 찾음
- 시험: 실제 주소에서 첫 화면→복도→EXIT→46번가 확인함. 로컬 시험은 localStorage ca-player {char:'kay',name:'ClaudeTest'} 넣고 #start 클릭

## 새 인물(학생) 만들기 (2026-12-15 시작, "인물" 세션 → "캐릭터2" 세션)
- 사용자 결정: 바탕 분위기는 가십걸(이름·학교·대사·줄거리는 가져오지 않고 분위기·모습만). 학생 4명(여2·남2), 주인공은 한국에서 온 전학생. 기존 인물 10명은 선생님·교직원으로(학생이 게임에 들어간 뒤 고르기에서 뺌). 세리나 → 엠버로 이름 바꿈(게임 표시·자막 적용)
- 가상의 학교 ST. HALDEN ACADEMY, 교복 네이비 블레이저 + 버건디·네이비 체크
- 학생 시안(4명 × A~D)은 그림으로 보여 줌. 사용자가 "테오(학생3 B: 금발, 목도리)부터 제작"을 골랐고 나머지 3명은 아직 안 고름
- 만드는 방식: 메이크휴먼(지금 스크립트 방식). 테오 기록·다음 할 일: `tools/characters/makehuman/theo/README.md`
- 테오 얼굴 확정(2026-12-15 '어려운일1' 세션, 브랜치 `claude/kind-fermi-dvhc9w`): 앞머리 올림 + 눈썹·음영을 피부 그림에 직접 그리는 방식(`theo/make_face.sh`), 값은 `theo/theo.json`. 캐릭터2 브랜치를 합친 위에 올렸으니 이어서 할 세션은 이 브랜치를 받아 간다. 게임에는 아직 안 넣음
- **테오 → 제이미로 이름 바로잡음**(2026-12-15 사용자, WORLD.md 학생 1). 제이미를 게임에 넣음(어려운일1, 브랜치 `claude/kind-fermi-dvhc9w`, main 배포는 배포 세션): `chars/jamie/`, 인물 고르기 맨 앞·기본 선택. 소개 문구·대사·목소리·카드 동작은 임시(잭 것). 기존 10명은 고르기에서 뺌(2026-12-15 사용자 선택, index.html `CHARS_OLD`에 목록만 남김, 주소 `?char=jack`으로는 아직 볼 수 있음). 기록은 `tools/characters/makehuman/theo/README.md` 맨 아래

## 어려운일1 → 어려운일2 인수인계 (2026-12-15)
- 어려운 일 세션: 다른 세션이 2번 고쳐도 안 풀리는 일·엔진 구조·휴대폰 성능을 받는다. 끝나도 완료 메시지를 보내지 않고 문서에 적는다(CLAUDE.md)
- 어려운일1이 한 일: 제이미(예전 이름 테오) 얼굴 확정 → 게임용 가벼운 모델 → 인물 고르기 연결 → 예전 10명 고르기에서 뺌. 브랜치 `claude/kind-fermi-dvhc9w`(작업 브랜치에만 올림, main은 배포 세션이 합침). 자세한 기록 `tools/characters/makehuman/theo/README.md`
- 얼굴이 안 달라 보이던 까닭과 푼 방법(다른 학생 인물에도 쓸 수 있음): 조절값만으로는 이 화면에서 차이가 안 보임 → 앞머리 올림(`theo/hairfix.py`) + 눈썹·음영을 피부 그림에 직접 그림(`theo/face_paint.py`). 후보는 값이 0.8을 넘으면 마르고 나이 들어 보임
- 제이미에 남은 것(사용자가 고르기 전엔 하지 않음): 소개 문구(임시 'Old money, new start') 후보 A~D, 대사·목소리(잭 것 임시), 카드 대기 동작(잭 것), 목도리를 새 몸에 맞추기(지금은 어깨까지 퍼짐), 고르기 창 글자 "Who's behind the wheel?"
- 재료(메이크휴먼 자산)는 컨테이너가 바뀌면 다시 받는다: theo/README.md '재료' 줄. 재료 폴더는 `<재료>/mpfb/mpfb/data`, `<재료>/sys`(+ `sys/comm/h2809`) 모양이어야 함. scipy 필요

## 레이첼2 → 레이첼3 인수인계 (2026-12-16)
- 브랜치 `claude/rachel`(이 브랜치에서 계속, main 배포는 '배포' 세션). 기록·만드는 법·남은 일은 `tools/characters/makehuman/rachel/README.md` 맨 아래
- 레이첼2가 한 일: 블레이저 빨간 점(치마 삐져나옴), 게임 머리 12% 어둡게, 대사 187줄·목소리 af_aoede(sfx/rachel), 소개 문구 확정, 카드 고유 동작(머리 넘기기·손가락 인사·허리에 손)·서 있기(케이 값), 얼굴(입 작게·눈 양옆·광대·볼살), 표정 개선본(눈꺼풀·입 안쪽·34 unit·입꼬리 틈·상황 표정 face_expr rachel), 표정 후보 D(이 폭 0.78·faces.json), 이 사이 옅게
- 레이첼3이 할 일(사용자 요청): ① 게임 모델 눈 감을 때 흰자 쐐기 ② 표정 42개 안어색 개선(anthropic-skills:until-not-awkward) ③ cheer 아랫니 틈. 마치면 rachel/README '표정 사용 제한' 줄을 풀지 사용자에게 물음
- 재료는 컨테이너마다 다시 받음(rachel/README 1번 + 머리 2893, pip install scipy). 시험 서버는 일 끝나면 끔

## 어려운일2 (2026-12-15)
- 케이트1 요청으로 케이트(학생 4) 얼굴을 사용자와 단계별로 확정함. 브랜치 `claude/kate`(어려운일1 브랜치를 합친 위). 기록 `tools/characters/makehuman/kate/README.md` 맨 아래 '얼굴 직접 다듬기'
- 확정값은 `kate/kate.json`(warp·paint 포함): 눈 65%, 인중 짧게, 입술 F, 갸름 A, 이마 C, 눈 양옆+광대 A. 도구 `kate/face_warp.py`(모양 직접 휘기)·`kate/face_paint.py`(눈썹·눈화장 그림). 다른 학생 인물에도 쓸 수 있음
- 배운 것: 앞얼굴만 좁히는 `narrow`를 쓰면 귀가 볼보다 밖에 남아 볼 옆이 불룩해 보임 → 머리 전체 폭(`head_w`)으로 줄인다. 후보를 낼 때는 사진 md5나 수치로 후보끼리 실제로 다른지 확인한다(광대 값이 주석 처리돼 같은 얼굴을 후보로 보여 준 적 있음)
- 케이트에 남은 것(사용자가 고르기 전엔 하지 않음): 머리카락 결 줄무늬, 코 옆 그늘, 게임용 가벼운 모델·게임 연결. 제이미에 남은 것은 위 '어려운일1 → 어려운일2' 절 그대로

## 남은 할 일 (사용자가 고르기 전엔 하지 않음)
- 길의 다른 차·차 임무(손님 태우기·배달·추격)는 아직 그대로
- 주인공 새 학생 인물('캐릭터1' 세션 제작 중)으로 인물 고르기 바꾸기, 옛 인물은 나중에 선생님
- 첫 화면 큰 로고는 시안 A(세 줄 같은 크기)로 적용함(2026-12-15 사용자 선택)
- 통계를 새 구글 시트로 다시 연결할지
- 게임 내용(도시·인물·대사·이야기)을 새 제목에 맞게 바꾸기
- 없는 게임용 문서·도구(`docs/casino.md`, `docs/room1009*.md`, `tools/casino/`, `tools/room1009/`, `tools/dance_*`)를 지울지. 지금은 "이 저장소에 없음" 안내 줄만 붙여 두었다(2026-12-15, 목록은 `docs/tools.md` 맨 위)
- 세계관 문서 `docs/WORLD.md`와 인물 대사 문서는 시티 아케이드 때 내용 그대로다(위 "게임 내용 바꾸기"에서 함께)

## 학교 작업 (미고5 → 미고6, 2026-12-15)
- 작업 브랜치 그대로 `claude/gifted-tesla-pgvdp5`(main 배포는 배포 세션 전담). 아래 '미고5' 줄이 한 일
- 미고6에서 사용자에게 물을 다음 할 일(번호 보기): 1 학생 목소리 정하기(학생마다 후보 A·B·C·D 짧게 이어 한 파일, tools/voice/school_hi.py의 VO 바꿔 다시 만듦, Kokoro 모델은 jack_lines.py 준비 줄대로 스크래치에 받기) 2 레이첼·크리스 말하는 장면 찍어 확인 3 과학실·미술실에도 학생 가게(SC_ALT·SC_PAIR) 4 전부 다 하기
- 미고6: 3번(과학실·미술실에도 학생 가게) 끝냄 — SC_ALT2(fl 2), __school.stuMove(짝,2). 목소리는 제이미3 확정본 가져옴. 남은 보기: 레이첼·크리스 말하는 장면 확인
- 시험: 서버 8765, ?char=chris, ClaudeTest, 첫 화면 클릭(195,520) 후 #start.click(), window.__walker 옮기기, __school.stuMove(짝,층)·__school.mul(조명 배율). 행인 몸 밝기는 index.html kayLit(PED_GLOW)

## 학교 작업 (미고5, 2026-12-15)
- 미고5 끝냄(작업 브랜치 claude/gifted-tesla-pgvdp5): ① 학생 말풍선 대사 다듬음(extras.js SC_LINES, 6~7줄씩) ② 말풍선 뜰 때 목소리(sfx/jamie·chris·rachel·kate/hi_n.mp3, 만들기 tools/voice/school_hi.py. 목소리는 임시: 제이미 am_liam·크리스 am_puck·레이첼 af_heart·케이트 af_bella) ③ 짝(제이미·크리스 → 2층 복도, 레이첼·케이트 → 도서관)이 45~110초마다 반반 확률로 층을 바꿈(SC_ALT·SC_PAIR, 시험 훅 __school.stuMove(짝,층)) ④ 학교 안(카메라 기준)이면 사람도 밝게: 엔진 X.litIn(0~1)·LITIN(index.html kayLit)
- 미고5 추가: 펀치 버튼 숨김(#b-ab.punch), 악셀 버튼 → 둥근 뛰는 사람 버튼(#t-gas), 행인 몸 밤 밝히기(uGlow)가 주석에 묻혀 안 되던 것 고침(길 .25·학교 안 .6, kayLit), 학교 조명 배율 WIN.schMul(지금 1, 시험 훅 __school.mul), 모델 학생 말할 때 입(X.npcSay)
- 남은 것: 학생 목소리 확정, 케이트 모델

## 학교 작업 (미고4 → 미고5, 2026-12-15)
- 작업 브랜치 그대로 `claude/gifted-tesla-pgvdp5`(main 배포는 배포 세션 전담)
- 미고4 끝낸 것: 학생 4명 1층 복도 자리(extras.js 맨 아래 WIN.scStu), 제이미·레이첼·크리스 실제 모델(엔진 npcChar·npcPose, XAPI hero), 다가가면 돌아보기+말풍선(SC_LINES, 임시 대사), 숨쉬기, HALL 코드 삭제, 밤 실내 밝기(wiSchMat·WIN.schL)
- 미고5 할 일(사용자 선택 4 = 전부): ① 학생 말풍선 대사 다듬기(인물 말투, docs/RACHEL_LINES.md 참고, 지금은 임시 4줄씩) ② 말풍선 뜰 때 목소리(목소리 파일 있는 인물부터, sfx/<id>/) ③ 2층(도서관·과학실)에도 학생이 가끔 옮겨 가 있게 ④ (사용자 "복도가 왜 이리 어둡나요") 벽·바닥은 밝혔으나 사람(행인 pedCrowd·인물 모델)이 밤 빛이라 아직 어두움 → 학교 안에서는 사람도 밝게
- 케이트 모델은 아직 없음(브랜치 생기면 합치기만 하면 저절로 모델로 바뀜). 다른 세션 브랜치 합칠 때 index.html 충돌은 손으로(고르기 CHARS·heroChar·kayModel BR·KA·heroLines에 학생 id 모두 넣기)
- 시험: 서버 8765, localStorage ca-player {char:'chris',name:'ClaudeTest'}, ?char=chris, 첫 화면 클릭(195,520) 후 #start.click(), window.__walker 위치 옮겨 찍기. 지금 시각이 새벽이라 밤 화면으로 찍힘

## 학교 작업 (미국고교3 → 미고4, 2026-12-15)
- 미고4 추가: 제이미·레이첼·크리스는 실제 모델(엔진 npcChar, 다른 세션 브랜치 합침), 케이트는 모델이 생기면 저절로 바뀜. 다가가면 말풍선 대사(SC_LINES, 임시)와 돌아보기·숨쉬기
- 미고4에서 끝냄: ② 학생 4명 1층 복도 자리(WIN.scStu 자리·머리색, 모습 정해지면 몸만 바꾸면 됨) ③ HALL 코드 삭제
- 작업 브랜치 `claude/gifted-tesla-pgvdp5` (배포는 배포 세션 전담, main에 직접 올리지 않음)
- 미고4 할 일(사용자 선택 2·3): ② 학생 4명(제이미·레이첼·크리스·케이트, docs/WORLD.md)을 3D 학교 안 정해진 자리에 세우기 ③ 예전 복도 장면 HALL 코드(index.html hallBuild·hallEnter·hallLeave·hallStep·hallCam, 'inhall' 클래스, __hallLeave 시험 훅) 지워 정리. 게임 시작·첫 화면은 이미 3D 학교 복도(CX.footStart·CX.titleCam)라 HALL은 안 쓰임. 지우면 footStart의 hallEnter 대신 그냥 넘어가게
- 학교 코드: `cities/manhattan/extras.js` 맨 아래 학교 블록(1층 walkIn 'school', 2층 'school2' y 4.6, 사람 WIN.scP·scP2, 걷는 학생 WIN.scW, 사물함 WIN.scLock, 표시창·사물함 UI). 좌표 u = 21.25 - x, s = z - 372.03
- 시험: 스크래치에 있던 도구는 사라질 수 있음. 서버 8765 + playwright로 시작 후 window.__walker 위치를 옮겨 찍으면 됨(계단은 0.25m씩 옮겨야 오름). 시험 훅 window.__school(SCH·cam·T)

## 학교 작업 (미국고교2 → 미국고교3, 2026-12-15)
- 작업 브랜치 `claude/gifted-tesla-pgvdp5` (main 1df4593까지 합침, main에는 아직 안 올림. 사용자: 배포는 다른 작업과 모아서 나중에)
- 끝난 것: 맨해튼 46번가 남쪽(지도 건물 1218번, 120 W 46th St)에 학교 건물 겉모습(시안 D). 이름은 지어낸 **엘리스 하트먼 고등학교**(현판 ELLIS HARTMAN / HIGH SCHOOL, 지붕 위 떠 있는 이름, 미니맵). 코드: `cities/manhattan/city.js` landmarks `jko:1`, `cities/manhattan/extras.js` `jkoSchool()`. 기록: `docs/decisions.md` '학교 위치'
- 학교 안 걷기 1층 완성(미국고교3, 2026-12-15): `cities/manhattan/extras.js` 맨 아래 '엘리스 하트먼 고등학교 안 걷기' 블록(walkIn name 'school'). 로비·사물함 복도·교실 101·카페테리아·옆 통로·강당 + 학생 10명. 실내라 햇빛을 절반만 받게 재질 색을 0.5로. 엔진 `wiCam`(index.html): 걸어 들어가는 곳 안에서 카메라가 옆방 벽을 넘지 않게. 2층·계단·사물함 열기·표시창·걷는 학생도 넣음(같은 블록 아래쪽, 2026-12-15 main 배포). 2층은 walkIn y 4.6, 계단 길(u -6.5~0.8, s 13.25~15.55)은 CX.groundY 비탈, 층 상태 WIN.sch.fl. 시험 훅 window.__school(SCH·cam·T). 게임 시작·첫 화면도 3D 학교 1층 복도(엔진 훅 CX.footStart·CX.titleCam, 없으면 예전 HALL 장면). 이 변경은 작업 브랜치에만 있음(배포는 배포 세션)
- (지난 계획) **학교 안 3D로 걸어 다니기(시안 A, 2026-12-15 사용자 선택)**. 엔진 `X.walkIn`(index.html 1672줄 설명, 예: extras.js 레지던스 인·그랜드 센트럴)으로 1층에 방을 만든다. 시안 그림은 지난 세션 스크래치에만 있음(파란 사물함 복도를 뒤에서 따라가는 화면, 사물함 앞 '사물함 열기' 버튼, 남은 시간·위치 표시)
- 정면 문: 정면 벽(가장 긴 북쪽 벽, x 2.4~40.1, z≈372.2) 가운데 x 21.25. walkIn o = {x:21.25, z:372.03, nx:0, nz:-1, front:'doors', doors:[{u:0,hw:1.6}], doorH 3.6}. 좌표 u = -(x-21.25)(서쪽이 +), s = z-372.03(안쪽 깊이)
- 건물 윤곽 주의: 가운데 뒤쪽에 빈 마당(u -8.65~1.05, s 16.9~29.9)이 있어 그 자리엔 방을 두지 않는다. 쓸 수 있는 범위 u -18.8~18.8, s 0~37(서쪽 뒤 일부는 더 좁음)
- 방 계획(제안): 0 로비 u -4~4, s 0~6, h 4.5(경비 책상, 트로피장, WELCOME 현판) / 1 복도 u -18~18, s 6~10, h 3.4, 로비와 open(양쪽 벽 파란 사물함, 문 자리 비움) / 2 교실 101 u 6~18, s 10~22(책상·의자 줄, 화이트보드, 성조기, 시계) / 3 카페테리아 u -18.4~-9.2, s 10~28(긴 탁자, 급식대, 자판기) / 4 옆 통로 u 1.5~5.5, s 10~22 / 5 강당 u 1.5~18, s 22~34, h 7, 통로 4에서 들어감(빨간 의자 휘어진 줄, 무대, 커튼. 실제 강당 사진: nelliganwhite.com 프로젝트 페이지)
- 확인: `tools/tests/walkin_shot.js`(서버 8765) 또는 title 화면 카메라 훅으로 찍기. 실제 학교 정면 사진은 Clio(theclio.com/entry/21967)
- 게임 내용 바꾸기: 글·설정은 0.461에서 함(맨해튼만, 학교생활 미션 다섯, 수학여행 경비. `docs/decisions.md` '게임 내용을 학교 이야기로'). 남은 것: 선생님 과목과 인물 고르기 문구, 새 주인공(학생) 만들기, 목소리 대사 다시 쓰기·녹음, 학교 건물 간판·미니맵 이름표
- 문서·도구 안에 남은 시티 아케이드 이름과 없는 폴더(room1009 등) 언급 정리

## PD1 → PD2 인수인계 (2026-12-15, 화면 디자인)
- 작업 브랜치 `claude/eloquent-galileo-a6uy0w`(main에는 아직 안 올림, 배포 세션이 가져감). 이어서 할 세션(PD2)은 이 브랜치를 받아 간다
- 끝난 것(모두 index.html CSS 블록, CHANGELOG에 한 줄씩): 첫 화면 = 남색+금색(시안 A), 인물 고르기 = 학생증(시안 B, 크림·버건디), 플레이어 정보 = 남색+금색(시안 D), 로딩 = 학교 복도(시안 A)
- 남은 것: ① 인물 고르기만 크림·버건디라 다른 세 화면(남색·금색)과 색이 다름 → 맞출지 시안으로 물을 것 ② 다른 화면(How to play, 게임 중 HUD, 미션 창) 디자인 ③ 인물이 여러 명일 때 고르기 카드 3장 모양은 확인 못 함
- 시안은 항상 A~D 한 장(휴대폰 390×844)으로 그려 보여 주고 승인 뒤 적용(CLAUDE.md)

## PD2 → PD3 인수인계 (2026-12-16, 화면 디자인)
- 작업 브랜치 `claude/eloquent-galileo-a6uy0w`(main 미반영, 배포 세션이 가져감). PD3도 이 브랜치에서 이어 간다
- PD2가 끝낸 것(CHANGELOG에 한 줄씩): 인물 고르기를 남색+금색으로(시안 A) + 카드 2장 이상일 때 이름 안 잘리게 / How to play 창(시안 A) / 미션 폴더(왼쪽 위 서랍 폴더 + 빨간 점, 미션 카드 오른쪽 위 폴더 버튼, 들어가는 모션, 시안 C, 목록 창은 시안 A: 할 일·끝낸 일 탭·진행 막대, 코드 `school/talk.js`의 `MF`) / 미션 카드를 맨 위로 / 일시정지 메뉴(시안 A)
- 이제 남색(#0d1533→#1C2A5E)+금색(#c9a64a)이 첫 화면·플레이어 정보·인물 고르기·로딩·How to play·일시정지·미션 폴더에 적용됨
- 남은 것: ① 대화 창(`school/talk.js`, 마이크·말풍선)·도시 소개·BUSTED·의상 고르기·'게임 끄기' 확인 창은 아직 점검 안 함(대화 창에 옛 빨강 #ff3b55 있음) ② 게임 중 HUD(돈·길 안내·별·조작 버튼)는 시안 A~D(`docs/mockups/hud_nomap_*.png`)를 그렸지만 사용자가 아직 고르지 않음 ③ 미션 카드 맨 위 이동·폴더로 들어가는 모션 중간·실제 미션을 끝까지 걸어 본 확인은 못 함
- 시안은 항상 A~D 한 장(휴대폰 390×844)으로 그려 보여 주고 승인 뒤 적용(CLAUDE.md)

## 주제별 문서
- 시티 아케이드 때의 인수인계 기록: `docs/HANDOFF_cityarcade.md`(지난 일 참고용, 평소엔 읽지 않음)
- 코드 위치: `docs/CODEMAP.md` / 결정 기록: `docs/decisions.md` / 게임: `docs/game.md` / 도시: `docs/cities/<도시>.md`
- 작은 조정은 `docs/CHANGELOG.md` 맨 아래에 한 줄

## 영어 학습 게임 (english teacher 세션, 2026-12-15)
- 방향(사용자): 별도 영어선생님 없음. 미국 학교라 모든 대사가 영어이고 고교 필수어휘 약 1000개를 학습. 단어장은 학종파이터 영어퀴즈 것을 그대로 씀: `vocab/words.js`(1097개, [단어,뜻,난이도1·2·3] = 441·361·295)
- 세기 도구: `node tools/vocab/count.js docs/*_LINES.md` (MISS=1이면 안 나온 단어 목록). 지금 옛 대사에는 난이도1 185개, 2 58개, 3 12개만 나옴
- 레벨 1~10(2026-12-15): `vocab/level.js`(window.LEVEL). 난이도1=레벨1~4, 2=5~7, 3=8~10, 같은 난이도는 짧은 단어가 쉬움. 플레이어 정보 뒤 15문제 미니테스트(index.html `open`의 LEVEL.ensure) → localStorage ns-level. 레벨 상승 방식은 추후 논의(미션 영어 진행을 보고 판단). 대사 난이도는 같은 대사에서 단어만 레벨별로 바꾸는 방식(사용자 선택). 단어 누르기·단어장 저장은 아직 안 만듦
## 학교 대화 미션 (학교PO3, 2026-12-15, 브랜치 claude/school-po3)
- 게임 주목적은 비영어권 학생의 영어 학습. 학생이 다가와 말을 걸고 마이크로 영어 대답(docs/decisions.md '게임 컨셉·제목')
- 대화 창 `school/talk.js`(시안 C 메신저형, TALK.open·TALK.goal·TALK.say 시험용). 미션 내용 `school/missions.js`(window.SCHOOL_MISSIONS, 학교 좌표 u·s)
- 엔진 index.html '학교 대화 미션'(MISS·missStep·missCam, 시험 window.__miss). 학생은 지금 단순 모형(TOON.chris·rachel·kate·hood). 실제 모델로 바꾸려면 주인공 모델 하나만 불러오는 kayModel을 여러 인물용으로 고치는 엔진 작업이 먼저 필요
- 첫 미션 LOCKDOWN: 복도 크리스 → 카페테리아 레이첼(열쇠 카드) → 옆 통로 케이트(코드 1984) → 강당 후드티(도망) → 무대 앞 음향 콘솔에 코드·명령 말하기. 끝: 'To be continued'
- 미고4가 학생 4명을 학교에 세우면 미션 학생과 겹칠 수 있음. 미션 학생은 미션 중에만 나타남
- 예전 HALL 복도의 제이미 대화는 지움(HALL은 미국고교3 학교로 바뀜)

## 학교PO3 → 학교PO4 인수인계 (2026-12-15)
- 사용자 선택: **여러 인물 모델을 함께 띄우는 엔진 작업**(미션 학생을 단순 모형 대신 실제 모델로). 레이첼 모델은 브랜치 `claude/rachel`(chars/rachel/rachel_game.json), 제이미는 main 쪽 `claude/kind-fermi-dvhc9w`(chars/jamie). 크리스·케이트 모델은 아직 없음
- 지금 구조(index.html): `kayModel()`이 주인공 하나만 Promise로 한 번 받아 둠(heroChar()로 인물 결정, kayModel.ch) → `kayInst(M[,seat])`가 {root,K} → `loadKay()`가 walker.P로 씀, 걷기는 `kayWalk(K,dt,speed)`
- 할 일: kayModel을 인물 id를 받는 캐시(Map)로 바꾸고 kayInst 안의 인물별 분기(kayModel.ch·heroChar() 참조)를 인자로 넘기기 → `npcModel(id)`로 미션 학생(missNpc, TOON.chris·rachel·kate)에 붙이기. 모델 없는 인물은 지금 단순 모형 그대로
- 대화 미션 엔진·LOCKDOWN 내용은 위 '학교 대화 미션' 항목. 시험: 서버 8765, ca-player {char:'jamie',name:'ClaudeTest'}, `window.__miss.start('lockdown')`, `TALK.say('문장')`
- **먼저 할 일(사용자 새 요청, 2026-12-15 16시 50분경): "교실로 들어갈 수 있게, 기존 카지노의 VIP룸 참조"**. 카지노 코드는 이 저장소에 없음. VIP룸 방식은 `docs/casino.md` 32·42줄(벽의 문 → 문 버튼으로 들어가는 따로 된 방, 나가기 버튼). 학교 교실 문 자리: `cities/manhattan/extras.js` 학교 블록 rooms(교실 101 u 12 s 10~22, 2층 school2 교실들). 어떤 교실 문이 지금 안 열리는지 먼저 확인하고, 디자인이 바뀌면 시안부터(CLAUDE.md). 미고4 세션(학교 건물 담당)과 겹치지 않게 HANDOFF '학교 작업' 확인
- 사용자에게 아직 답을 받지 않은 것: 다음 미션 A(Missing Exam)·B(Blackout Night)·C(Election Scandal)·D(Met Gala) 중 고르기, 통계 Apps Script 연결(새 시트는 만들어 둠, docs/STATS.md)

## 학교PO4 (2026-12-15, 브랜치 claude/school-po3)
- 교실 들어가기(사용자 선택 1: 카지노 VIP룸 방식, 버튼 없음): `cities/manhattan/extras.js` 맨 아래 '교실 들어가기' 블록(CL 교실 5곳, 시험 훅 window.__cls). 파란 두짝 문(2.4m 안이면 열림), 문 앞 1.6m 끌어 주기, 카메라 방향은 엔진 훅 `CX.camYaw`(index.html 카메라). 101 책상 줄을 문에서 비킴
- 대화 번역보기(사용자 요청): `school/talk.js` 대사·미션 목표 알림은 영어만, 기기 언어가 영어가 아니면 오른쪽 아래 '번역보기'(한국어=대사의 ko, 다른 언어=브라우저 Translator → 구글 번역)
- 여러 인물 모델(할 일 2): index.html `npcModel(id)`(인물별 캐시 NPCM, 불러오는 동안만 heroChar·kayModel.ch를 바꿨다 되돌림) → `npcInst(M)`·`npcWalk(K,dt,sp)`. 모델 있는 인물은 `NPC_MODEL`(jamie·rachel·chris). 미션 학생(missNpc)은 단순 모형으로 먼저 서고 모델을 받으면 바꿔 끼움. 레이첼 모델 파일 chars/rachel은 claude/rachel 브랜치에서 그대로 가져옴(index.html kayModel의 rachel 한 줄·KA.rachel도 그 브랜치와 똑같이 고쳐 합칠 때 충돌 없게). 케이트·후드티는 모델이 없어 단순 모형 그대로(케이트 얼굴·머리는 케이트2 세션, 브랜치 claude/kate)
- 케이트 게임용 모델은 케이트 세션이 만듦(2026-12-16 사용자 지정). chars/kate가 main에 들어오면 index.html `NPC_MODEL`에 'kate'를 더하면 미션 학생도 실제 모델(kayModel의 인물 목록에 kate가 있어야 chars/kate/에서 받음)
- 미션(다음 미션 고르기·미션 내용)은 'PL' 세션이 담당(2026-12-16 사용자 지정). 학교PO 세션은 미션을 맡지 않음
- 배포 요청: c37a167까지 배포 세션에 보냄(교실 들어가기·번역보기·레이첼 모델·시선 끌기)
## ET1 → ET2 인수인계 (영어 학습 게임, 2026-12-15)
- 사용자 원칙: 영어공부 느낌 없이 최대한 게임스럽게. 시험지·점수 숫자 노출 금지, 영어를 알아들어야 상황이 풀리는 식
- 결정: 처음 레벨은 등교 첫날 교무실 장면(직원이 말을 걸고 영어 대답 고르기)으로 정함 / 영어 풀이는 대화 선택지(이해해야 맞는 답, 틀리면 인물 반응이 달라지고 재시도). 단어 뜻 도움(Q3)은 고르지 않음 → 하지 않음
- 지금 있는 15문제 시험(`vocab/level.js` makeTest·run, index.html `open`의 LEVEL.ensure)은 시험지 모양이라 교무실 장면으로 대체할 예정. 레벨 1~10 배치·LEVEL.get()/answer()는 그대로 씀. 레벨 상승 방식은 추후 논의
- 학교PO 브랜치(`claude/school-po3`)를 이 브랜치에 합침(6089fea). 대화 창(메신저형)·미션 엔진·LOCKDOWN·교실 들어가기가 이미 있음 → 영어 대사 선택지는 그 엔진 위에 만든다(index.html에서 grep: 대화 창·미션)
- 첫 할 일: 기존 대화 창·미션 엔진 구조 읽기 → 교무실 장면 시안 A~D(HTML 목업, 휴대폰 세로 390×844) → 사용자가 고르면 적용(디자인은 시안 먼저)
- 이 브랜치: `claude/zealous-einstein-pv388v` (main 배포는 배포 세션)
- ET2 한 일(2026-12-15): 시안 A(메신저형)·직원 K(사용자 선택)로 교무실 장면 적용. school/missions.js 맨 앞 'office' 미션(복도 시작 자리에서 K가 다가옴, 레고 모양 TOON.kstaff), talk.js 대답 고르기 {pick:{lv,opts}}, vocab/level.js LEVEL.place(교무실 결과→레벨, 예전 시험은 LEVEL.test). 교무실 끝나면 바로 LOCKDOWN 시작. 3D 교무실 방은 아직 없음(복도에서 대화)
- ET2 추가: K 실제 모델(chars/idle.js CharNpc, 미션 인물 d.mh), 1층 교무실 방(시안 B), 영어 경험치·레벨업(사용자 결정: 대화 성공 많고 번역보기 적을수록 오름, vocab/level.js LEVEL.gain 주석에 점수표). 시험 tools/tests/school_office.js
- 레벨대별 대사 완료(talk.js band·lvStep, missions.js 단계의 easy·hard). 남은 것: 교무실 끝난 뒤 K가 카운터에 계속 서 있게(지금은 사라짐)

## FD1 → FD2 인수인계 (2026-12-16)
- 작업 브랜치 `claude/peaceful-edison-bsgwfn`(origin/main 합친 위). FD1이 한 일(모두 index.html·CHANGELOG, 배포 요청은 '미고배포' 세션에 보냄): 미니맵 네비 버튼 삭제, 게임하는법 4개 언어를 걷기·학교 생활로 교체, 캐릭터 고르기 2×2(한 쪽 4명 `CHPP`, 4번째 칸 COMING SOON)·상반신 카드·학년 줄 삭제, 로딩 소리 제거(`__logoSfx` 무력화)
- **첫 화면 로딩 속도(FD2에서 끝냄, 사용자 선택 1번 '도시 만들기 미루기')**
  - 맨해튼처럼 칸 없는 도시: `runGen(genGround/genBld/genRest(WHOLE))`를 바로 돌리지 않고 `CITYJOB` 줄에 세워 `frame()`에서 `cityJobStep(ms)`로 나눠 만든다. 로고(#splash)가 있는 동안 쉼, 첫 화면 14ms, 로딩 화면 40ms, 학교 안 8ms. `CX.cityWait()`가 false(학교 밖)거나 버드뷰면 한 번에 끝낸다. 상태 `window.__cityJob`(done·work·max), 끝난 시각 `window.__cityReadyT`
  - WHOLE.G는 장면 안 그룹. genRest 줄을 세우는 자리에서 그때까지 장면에 놓인 합칠 물체(`bakeable`)를 그룹으로 옮겨 예전처럼 합친다. 미룬 생성은 전용 난수 RG를 쓴다
  - 건물(genBld) 결과가 필요한 도시 코드는 `CX.afterCity`(맨해튼: 타임스스퀘어 전광판 TSF·TKB·TSG 합치기, 예전 afterLandmarks A1)
  - 같이 고침: flatMesh 꼭짓점 열쇠를 숫자 3단 Map으로, 합치기 뒤 3만 개 빼기를 한꺼번에(0.4초→0)
  - 측정(이 컨테이너): 엔진 준비 4.3→1.9초, 로고 끝 6.5→3.8초. 나눠 만들 때 한 장면 최대 약 0.06~0.1초 멈칫
  - 2차(같은 날): 엔진 '주요 건물 간판'+`CX.landmark` 묶음(`lmSigns`)도 줄로. 맨해튼 extras는 `CX.part=f`(setter, `CX.cityParts`에 쌓임)로 명소 조각 11개를 줄에 세움. 첫 화면에 필요한 학교·실내 걷기(1031·1134·1346줄)만 `CX.afterLandmarks`로 바로. 줄 순서: 바닥→건물→간판·명소→afterCity→조각들→소품·합치기
  - 타임스스퀘어 전광판 카드(tsAds): 처음엔 바탕만, 글꼴 받은 뒤 6ms씩 나눠 그림. 합치기는 삼각형 15000개마다 쉼. jamie_game.json 소수 5자리로(gzip 308→219KB)
  - 최종 측정(이 컨테이너): 엔진 준비 4.3→1.6~1.8초, 로고 끝 6.5→3.4~4.0초(잴 때마다 흔들림), 나눠 만들 때 한 장면 최대 약 0.05초(부하 때 0.09초)
  - 남은 것: `chars/kate/kate_game.json` 404(main에도 있음). 다른 인물 json도 소수 줄이기 가능(다른 세션이 고치는 중이라 안 건드림)
- 캐릭터 고르기 화면 확인: 첫 화면에서 화면 가운데를 누르면 열림(390×844). 상반신은 `#chPanel #chList .chF canvas` 확대·이동 CSS

## 학교PO4 → 미고PO5 인수인계 (2026-12-16)
- 브랜치 `claude/school-po3` 그대로 이어 씀(배포는 '배포' 세션 전담, main에 직접 올리지 않음)
- 배포 요청은 f692646까지 보냄(교실 들어가기·번역보기·레이첼/크리스 모델·시선 끌기). 그 뒤 커밋(학생 안경 9dd3136 등)은 아직 배포 요청 안 함
- 실제 주소(https://nycschool.github.io/) 확인은 아직 안 함: 교실 101 문으로 걸어 들어가기, LOCKDOWN 크리스·레이첼 실제 모델, 휴대폰 걷기 빈 화면 끌기 시선, 대화·목표 알림 번역보기, 학생 안경
- 학생 안경: 자료실 6가지 `chars/glasses`, 도구·기록 `tools/characters/makehuman/glasses_lib/README.md`. 시안 도구(인물 머리에 안경 씌워 찍는 view.html·shoot.js)는 학교PO4 스크래치에만 있었음 — 필요하면 README대로 다시 만듦
- 담당 나눔: 미션은 'PL' 세션, 케이트 모델은 케이트 세션. 케이트 모델이 main에 오면 index.html `NPC_MODEL`에 'kate' 추가
- 할 일(대기): 케이트 모델 `chars/kate`가 main에 들어오면 index.html `NPC_MODEL`(4928줄 근처)에 'kate' 한 줄 추가. 2026-12-16 미고PO5 확인 때는 main·claude/kate 모두 없음
- 시험 방법: 서버 8765 + playwright, ca-player {char:'jamie',name:'ClaudeTest'}. 미션 끄기 `__miss.M`(npcs 지우고 done 채움), 교실 훅 `window.__cls`, 시선 `window.__look`, 여러 인물 `window.__npc`, 학생 `window.__stu`
## FD2 → FD3 인수인계 (2026-12-16)
- 작업 브랜치 `claude/peaceful-edison-bsgwfn`(main에 직접 올리지 말고 '미고배포' 세션에 배포 요청). FD2가 한 일은 모두 이 브랜치에 있고 배포 요청 보냄(마지막 a7ba83f). 실제 주소 확인은 아직
  - 첫 화면 로딩: 위 'FD1 → FD2' 아래 '첫 화면 로딩 속도' 항목 참고(CITYJOB, CX.part, CX.cityWait)
  - 펀치 기능 제거(버튼 안 띄움, X키·왼쪽 클릭 삭제, 게임하는법 줄 삭제), 인물 *_game.json 소수 5자리
  - 시점(사용자 선택 A, 배그 모바일 14·15번 참고): `FPV`(isTouch 옆, 늘 true로 시작), `viewUI()`가 버튼 글자 TPP/FPP, 휴대폰은 `#b-view`를 `#touch` 안 패드 오른쪽 아래로, PC는 오른쪽 위·V키. 걷기 패드 CSS `#touch.foot #steer`(▲▼ span 추가)
- 인물 파일(베스·올드킹(odin) 등 안 쓰는 인물)은 그대로 두기로 함(사용자 선택 1)
- 다음 할 일 후보(사용자에게 물을 것): ① 배포 뒤 실제 휴대폰에서 패드·시점 버튼 써 보고 고칠 점 ② 배그 4번 둘러보기(눈) 버튼 시안
- ET2 추가: K 실제 모델(index.html charModel·kayInst, 미션 인물 d.mh, 말할 때 입 missMouth. 예전 카드용 CharNpc는 안 씀), 1층 교무실 방(시안 B), 영어 경험치·레벨업(사용자 결정: 대화 성공 많고 번역보기 적을수록 오름, vocab/level.js LEVEL.gain 주석에 점수표). 시험 tools/tests/school_office.js
- 레벨대별 대사 완료(talk.js band·lvStep, missions.js 단계의 easy·hard).
- 수업 3과목(2026-12-16 사용자 선택: 화면 시안 A, 선생님마다 방식 다르게, 영어 엠버·세계사 오크·한국어 네이비스): missions.js english·history·korean, 교실 101. LOCKDOWN 뒤 차례로(교실을 나갔다 들어오면 다음 수업). 칠판 글은 아직 '미국사' 그대로 남은 것: 교무실 끝난 뒤 K가 카운터에 계속 서 있게(지금은 사라짐)

## ET4 → ET5 인수인계 (영어 학습 게임, 2026-12-17)
- 작업 브랜치: `claude/zealous-einstein-pv388v` (main 배포는 '미고배포' 세션). 마지막 커밋 124b52b
- ET4에서 한 것: ① K 승급전 시험 고침·확인 ② 레벨 테스트 질문 랜덤: 수준 1·2·4·6·8·10마다 100개(600개, `tools/leveltest/lv*.json` → `node tools/leveltest/build.js` → `school/leveltest.js`), 대화 열 때마다 하나씩(missions.js KQ) ③ 처음 배치 16단계 IRON IV~GOLD I(`vocab/level.js` placeStep: 맞힌 수준 합 31점, 쉬운 문제 틀린 뒤 맞힌 건 절반, 문턱 표) ④ '이해가 안 돼요' 버튼·테스트 뒤 계정 저장 대화·3층 대사는 입문·초급만 한국어(missions.js LOWLV, talk.js helpNat·nat 함수) ⑤ 승급전 난이도 = 티어 기준(플래티넘까지 고등학생, 에메랄드 대학생 학술 단어 150, 다이아몬드 관용 표현 150, `vocab/promo.js`) ⑥ 레벨 테스트만 하는 페이지 `/leveltest/`(`leveltest/index.html`, 위에 3D K 기본 의상 CharIdle, 끝나면 K가 레벨 말함, 로그인 없음, 게임 저장 안 바꿈)
- 배포: ab68593(랜덤 600개·한국어 줄이기)까지 요청함. 그 뒤 16단계 배치·승급전 난이도·/leveltest/는 아직 요청 안 함
- 사용자에게 물어둔 것(아직 안 고름): 1 /leveltest/ K가 말할 때 입 움직이기 2 결과를 아이언~다이아몬드로 넓히기(6문제 잘 맞히면 대학생 단어·관용 표현 문제 추가) 3 배포 요청 4 전부
- 시험: `[NOHELP=1] node tools/tests/school_office_help.js [주소] [shot앞]`(서버 python3 -m http.server 8802 --bind 127.0.0.1, 끝나면 끔). /leveltest/는 http://127.0.0.1:8802/leveltest/

## ET3 → ET4 인수인계 (영어 학습 게임, 2026-12-17)
- 작업 브랜치: `claude/zealous-einstein-pv388v` (main 합침, main 배포는 배포 세션)
- ET3에서 한 것: 수업 2·3번째 6개, 칠판 글 수업마다(setBoard101)·고정 카메라 CLASSCAM(시안 A), 엠버 선생님 옷 빈티지 드레스(fit), 미션 인물 옷 지정(charModel fit). 엠버 수업별 옷 바꾸기는 '선생님1' 세션이 맡음
- 진행 중(사용자 요청, 시안 A 말풍선형 선택): 교무실 K 레벨 테스트 입문 학생 돕기
  - 된 것(화면 확인): 시작 안내 자국어 노란 말풍선(step guide:1·nat:1) + OK, 테스트 보기마다 '질문이 이해가 안 돼요'(talk.js D.help: 1번째 천천히 다시 🐢, 2번째 자국어 번역, 누르면 그 문항 못 맞힌 것), 3문항 연속 못 하면 조기 종료(D.stopAfter·D.stop → res:1 단계로), 입문·초급(단어 레벨 1~3)이면 결과 안내(missions.js KRESULT, step fn)
  - 확인 안 된 것: K에게 다시 가면 승급전(missions.js KPROMO, office npc again이 함수, index.html keepStep이 함수 again 받음). 시험 tools/tests/school_office_help.js 뒷부분(승급전)이 중간에 오류로 멈춤 — K를 MISS.keep에서 찾는 부분부터 고쳐서 확인할 것
  - 레벨·승급전 규칙은 PD3(docs/decisions.md '게임 목표', vocab/level.js promoMatch). 사용자는 "레벨은 PD3 세션 참고"라고 함
- 시험: node tools/tests/school_office_help.js [주소] [shot앞] · school_office.js · school_classes.js (서버 python3 -m http.server 8802 --bind 127.0.0.1, 끝나면 끔)

## ET2 → ET3 인수인계 (영어 학습 게임, 2026-12-16)
- 작업 브랜치: `claude/zealous-einstein-pv388v` (ET1·ET2와 같음, main 배포는 배포 세션)
- ET2에서 한 것: 교무실 장면(시안 A, 직원 K, 1층 교무실 방 시안 B), 대답 고르기로 처음 레벨, 영어 경험치·레벨업, 레벨대별 대사(easy/hard), K 카운터에 남음, 학교 안 인물 실내 밝기, 플레이어용 모델 코드로 미션 인물(charModel·kayInst, 말할 때 입 missMouth), 수업 3과목(교실 101: 영어 엠버·세계사 오크·한국어 네이비스, 선생님마다 방식 다름)
- 플레이어 실습 과목: 영어·세계사·외국어(한국어) 3개(docs/WORLD.md)
- 첫 할 일(2026-12-16 사용자 선택 1·2): ① 칠판 글을 과목마다 바꾸고 선생님이 더 크게 보이게(지금 칠판은 extras.js 교실 101의 'Welcome to U.S. History!' 고정, 선생님은 칠판 앞 u 14.2 s 20.4라 대화 카메라에서 작게 보임) ② 과목마다 2·3번째 수업 늘리기(school/missions.js english·history·korean 뒤에, req·fresh·call 방식 그대로, 선생님별 방식 유지: 엠버=마법 주문 고치기 고르기, 오크=옛이야기 듣고 말로 다시 말하기, 네이비스=기계에게 한국어 낱말을 영어로 설명)
- 대사를 쓸 때는 world 스킬(docs/WORLD.md) 먼저. 칠판 등 디자인 변경은 시안 A~D 먼저
- 시험: node tools/tests/school_classes.js · school_office.js · school_levels.js (서버 python3 -m http.server 8802 --bind 127.0.0.1, 끝나면 끔)

## TR1 → TR2 인수인계 (2026-12-16, 화면 글 여러 언어)
- 작업 브랜치 `claude/trusting-faraday-85homt`(커밋 6b57661까지). main 배포는 '미고배포' 세션에 요청함(2cc113b까지 요청, 그 뒤 334fe0c·6b57661은 아직 요청 안 함)
- 제목: 한국어 그대로, 영어 Suddenly, I'm a New York High Schooler, 일본어 突然、ニューヨークの高校生になった, 스페인어 De repente, estudiante de secundaria en Nueva York(`docs/decisions.md`)
- `lang.js`: 화면 글 사전 `TX('한국어 원문')`, HTML은 `data-tx`. 언어 = 게임하는법에서 고른 것(cx-howlang) → 기기 언어 → ko·en·ja·es 밖은 영어. 바뀌면 `ns-lang` 이벤트
- 사용자 규칙: 학생 이름(Jamie·Chris·Rachel·Kate)은 모든 언어에서 영어(한국어 번역 대사 속 이름도). 대사·미션 목표는 영어 + 번역보기(영어 공부용) 그대로
- 일본어 기기로 플레이해 본 할 일(사용자가 아직 번호를 안 고름): 1 일시정지 화면(Paused·Resume·Sound·Game off, 게임하는법 밑 작은 글 겹침) 2 인물 고르기(STEP·Student ID·Enroll·소개 문구) 3 플레이어 정보 화면 4 첫 화면 위 Credit $0·Goal $20,000 남아 있음 5 게임 화면 위 표시창·FIRST DAY 상자·번역 보기·시계가 몰려 겹침 6 실제 뉴욕 시각이라 새벽에 학교 7 처음 알림(School hallway)이 인물과 겹침 8 목표 상자의 번역 보기 글자가 겹침 9 복도 EXIT까지 키보드로 14초 걸어도 못 감(확인 필요)
- 시험: `python3 -m http.server 8765`, playwright locale:'ja-JP' 등, #tapStart → #chGo → #idName 'ClaudeTest' → #idGo. 끝나면 서버 끄기

## 나중에 할 일: 여러 명이 같이 하기 (2026-12-16 미고PO5, 사용자 "추후에")
- 사용자 생각: 최대 4명 또는 8명 정도. 미고PO5 권장안: 친구끼리 방 코드로 최대 4명부터 → 잘 되면 8명
- 방식 안: 위치·방향·이름만 주고받는 작은 중계 서버(Cloudflare, 무료 범위), 다른 사람 위치는 사이를 부드럽게 이어 그림. 대화·미션은 각자, 같이 미션은 그 다음 단계
- 주의: 8명이 한 층에 모이면 오래된 휴대폰이 버벅일 수 있음 → 같이 있을 때 학생 조연 줄이기·먼 친구 가볍게 그리기
- TR2(2026-12-16): 할 일 1~9 전부 끝냄(사용자 '전부 다 하기' + '시스템메뉴화면도'). 자세한 것은 CHANGELOG 맨 아래 TR2 줄. 일시정지 메뉴는 영어 큰 글 + 작은 번역 방식(How to play와 같은 모양). 학교 나가는 길은 복도 끝 EXIT가 아니라 로비 정문

## PL2 → PL3 인수인계 (2026-12-16, 미션진행 담당)
- 작업 브랜치 `claude/tender-fermat-30niyz`(main은 배포 세션 전담). 배포 요청 보냄: ce43fe0 → '미고배포' 세션
- PL2가 한 일: ① 학교 게임(NOCAR)에서 시티 아케이드 돌발 이벤트 끔(폭주차·길거리 싸움·케이 혼잣말, index.html `PL2)` 주석으로 grep). 소방차·푸드트럭은 거리 풍경으로 남김 ② LOCKDOWN 후드티(???)를 학생 모델 F(`student_f_0`) + 검은 후드티로: 미션 npc 값 `stu`(학생 변형 id)·`hoodie`(색), 엔진 `stuHoodie`(옷 그림 검게 다시 칠함·머리카락 숨김·머리뼈 후드 껍데기+정수리 덮개·목 밑자락·가슴 끈), missNpc의 `d.stu` 분기 ③ `school/missions.js?v=4`
- 크리스·레이첼·케이트는 이미 실제 모델로 미션에 나옴(다른 세션 작업, main)
- 후드티 남은 모양: 몸은 블레이저 모양에 색만 바꿔 앞깃이 보임. 정면만 확인(인물이 플레이어를 보고 돌아서 옆·뒤는 못 찍음)
- 미션은 11개(FIRST DAY, LOCKDOWN, ENGLISH·WORLD HISTORY·KOREAN 1~3). 이야기 미션은 2개
- 사용자에게 물어둔 것(아직 안 고름): 1 후속 이야기 미션(A Missing Exam·B Blackout Night·C Election Scandal·D Met Gala) 2 LOCKDOWN 길게 3 후드 깊게 눌러쓰기 4 전부
- 시험: 서버 8765, localStorage ca-player {char:'jamie',name:'ClaudeTest'}, #start를 코드로 click(), `window.__miss.start('lockdown')`. 특정 단계부터 보려면 SCHOOL_MISSIONS에 steps를 잘라 넣은 미션을 push해서 start. 인물 앞에 서려면 window.__walker x·z·h·camYaw를 바꿈(좌표 x=21.25-u, z=372.03+s)

## FD3 → FD4 인수인계 (2026-12-16)
- 작업 브랜치 `claude/peaceful-edison-bsgwfn`(main에 직접 올리지 말고 '미고배포' 세션에 배포 요청). 작업 전에 늘 `git fetch origin main` 후 합치기(다른 세션이 같은 곳을 자주 고침: 회원 로그인은 dev1·dev2, 픽시 WELCOME 자리·거리는 미고PO5)
- FD3가 한 일(모두 배포 요청함, 마지막 f837dab — 로그인 창 키보드 고침은 고장 수정으로 바로 요청)
  - 버드뷰 메뉴·B키 제거(코드는 남김), 미션 이름표 자국어(talk.js TAGL), 목표 알림 번역 자동 펼침
  - 대화가 끝나면 after(picks) 부르기(talk.js close): 예전엔 안 불려 교무실 레벨·ACCOUNT.seen이 안 됨
  - 대화 창 반응형(내용만큼 높이, PC 560px 가운데), 대화 중 #toast 숨김, 자국어 안내 중 마이크 숨김
  - 미션 인물 값: `near`(다가와 서는 거리), `view:{b,s,h,l}`(대화 카메라), `expr`(얼굴 값, npcFace가 모델 받자마자 입힘). 픽시 얼굴 시안 C(눈꺼풀 조금 내림·눈썹 일자·입꼬리 살짝)
  - 자국어: 대화 `native:true`(픽시 첫 대화, 보기까지), 단계·보기 `nat:1`(케이 계정 묻기·'3층이야'). 레벨 테스트는 영어 그대로(사용자: 진행 관련 말만 자국어). 한국어는 ko, 다른 말은 번역
  - 첫 화면 '이미 계정이 있어요' 링크 제거(사용자 선택: 로그인은 픽시 대화에서만)
  - 로그인 창(account.js)이 휴대폰 키보드에 가리던 것: visualViewport 높이로 키보드 위, 창 안 스크롤, 입력칸 보이게, viewport interactive-widget=resizes-content. 실제 휴대폰 키보드 확인은 아직
- 남은 일(사용자에게 물을 것): ① 배포 뒤 휴대폰에서 로그인 창(키보드)·픽시 대화 확인 ② 픽시에게 '처음이에요'라 해도 케이가 계정을 또 묻는 중복 ③ tools/tests/school_office.js는 첫 미션이 WELCOME으로 바뀌어 예전 순서라 실패

## 미고PO5 → 미고PO6 인수인계 (2026-12-16 18시대)
- 브랜치 `claude/school-po3` 그대로(배포는 '미고배포' 세션 전담, 요청은 send_message). 마지막 배포 0.483까지 실제 주소 확인함
- 미고PO5가 한 일(모두 배포·실제 주소 확인): 학생 안경, 복도 학생 피해 걷기·각자 속도·멈춰 둘러보기, 인물은 모델 받기 전엔 안 보이고 받으면 교실 문(u 8·-13.8)에서 걸어 나옴(로딩 기다림은 사용자가 거절해 되돌림), 복도 사람 수 랜덤(WIN.scDen 없음20·조금30·보통30·많음20%, 70~160초마다), 마이크 있을 때만 마이크 버튼(처음부터 숨김, talk.js HASMIC), PC 대화 창 520px 가운데, 학교 표시창은 새 방에서만 방 이름 1초(층·남은 시간 뺌), 픽시는 6m에서 걸어와 1.35m에서 멈추고 카메라 제자리(view b 0), 처음이라고 하면 가입할지 한 번 더 물음(ACCOUNT.open('save'))
- 규칙 정리: CLAUDE.md에 버전·캐시 번호 규칙과 시티 아케이드 작업 규칙(배포 전 main 합치기 등) 옮김. tools/tests/live4.js를 이 게임에 맞게 고침
- 시험 훅: `__school.walk·den·stand·stu`, `__miss.start(id)·M·cam`, `TALK.open`. 스크래치 시험 스크립트는 새 세션에 없음(필요하면 tools/tests/live4.js 방식으로)
- 남은 것(사용자 미결): 여러 명이 같이 하기는 '추후에'(위 '나중에 할 일' 칸). 케이트 NPC_MODEL은 케이트 세션 브랜치에 있음

## FD4 → FD5 인수인계 (2026-12-17)
- 작업 브랜치 `claude/peaceful-edison-bsgwfn`(main에 직접 올리지 말고 '미고배포'에 배포 요청). 작업 전에 늘 `git fetch origin main` 후 합치기. 케이 교무실 대화·talk.js는 ET 세션도 자주 고침(nat 값이 함수일 수 있음, LOWLV)
- FD4가 한 일(모두 배포 요청함, 0.496까지 실제 주소 반영 확인. 마지막 575064d = 메이 표정 C·표정 준비 기다리기, 배포 요청 보냄)
  - 로그인: 숫자 4칸이 차도 저절로 보내지 않음('확인'을 눌러야). 원인: 키보드가 메일 숫자를 자동으로 넣어 모르는 새 로그인(서버 시트 accounts 18:54:51 기록). 로그아웃 버튼 글 두 줄로
  - 캐릭터 고르기: 가로 화면(PC·가로 휴대폰) 반응형 B(상자를 화면 폭까지, 4명 크게), 3D 전 사진도 상반신 확대(작았다 커지던 것), 캐릭터는 한 번 고르면 못 바꿈(#cpChar 숨김)
  - 담당 선생님 픽시 → 메이 파커(May Parker): 시티 아케이드 chars/maypark(d50bacf) 복사 → chars/maypark/maypark_game.json, idle.js WHO·index KA·kayModel 목록. 대화 카메라 B(view h 1.72 l 1.5), 표정 C(따뜻한 미소). npcFace가 표정 자료(M.mo) 준비 전에 불려 그냥 넘어가던 것 고침(기다렸다 입힘, 시험 훅 window.__miss.face). PD3에 WORLD.md 담당 선생님 변경 전달함
  - 계정 질문 최대 2번: 메이 1번 + 레벨 테스트 끝난 뒤 케이 1번("이메일을 등록하면 등급 결과가 왼쪽 위에 표시돼", 입문·초급 자국어·그 위 영어). 레벨 직후 저장하기 창·미션 뒤 다시 권하기 끔(account.js). 등급 칩은 로그인한 사람만(사용자 선택)
  - 첫 로딩 화면 hakjongfighter.com 아래 한글 '학종파이터닷컴'(#spK, 시안 B)
  - 규칙: CLAUDE.md '담당에게 전달'(묻고, 전달하라면 담당 최근 세션에 보냄)
- 남은 일(사용자에게 물을 것): ① 배포 뒤 실제 주소에서 메이 대화(표정·카메라)·레벨 테스트 끝 케이 안내·로딩 화면 확인 ② 메이 키가 커서 다가와 서는 거리(near 1.35)가 맞는지 ③ 닉네임 화면은 사용자가 그대로 두기로 함(고르지 않음) ④ tools/tests/school_office.js는 첫 미션 순서가 바뀌어 실패(예전 그대로)
## PD4 → PD5 인수인계 (2026-12-17)
- 작업 브랜치 `claude/eloquent-galileo-a6uy0w`(계속 이 브랜치에만 푸시, main 배포는 배포 세션). 마지막 커밋 55de0bb 이후 이 문서 커밋
- PD4 뒤에 한 것: ① 복도 익명 학생 1~3명(사용자 선택 211: 1·2·3층 모두, 1~3명 무작위, 서 있는 학생 포함). 1층은 `WIN.scDen` 표를 1~3명으로, 2·3층은 새 `WIN.scH`(층마다 wiStu 3명, 교실 문에서 나와 오가다 들어감, 70~160초마다 다시 정함, 시험 훅 `__school.hall`) ② 다가오는 미션 인물(come, 예 Chris)이 교실 벽을 뚫고 오던 것·벽에 막혀 제자리걸음하던 것 수정(index.html `npcLos`, missStep 'come'). PL3에 알림 보냄
- 캐시 번호: extras.js ?v=117, lang.js ?v=6. 배포 요청은 아직 안 보냄(모아서 보낼 것: 3층·복도 학생·미션 인물 벽)
- 사용자에게 물어 둔 다음 일(아직 답 없음): 1 305호에서 메이 파커 장면 / 2 3층 빈자리(계단 왼쪽 u -18~-9)에 304호 / 3 전부 다 하기
- 시험 방법: `python3 -m http.server 8802`, playwright로 ?hour=10, ca-player {char,name:'ClaudeTest'}, #start.click(), `window.__walker` x=21.25-u·z=372.03+s·y=(층-1)*4.6, `__school.SCH.fl=층`. 키보드 KeyW + w.h(0=+s, -π/2=+u)로 실제 걷기

## PD4 (2026-12-17, 학교 3층 완성)
- 작업 브랜치 `claude/eloquent-galileo-a6uy0w`(main 합친 뒤 작업, 배포 세션이 가져감)
- 3층 `X.walkIn({name:'school3',y:9.2})`(`cities/manhattan/extras.js` SG3): 방 0 교실 305(담임, 칠판 'Homeroom 305 · Ms. Parker', 성조기) · 1 3층 복도(사물함 장식) · 2 교실 301(U.S. History) · 3 교실 302(Biology) · 4 교실 303(Spanish I) · 5 계단(층계참 u -0.4~6, 복도 문 u 3.5). 사물함 열기는 없앤 그대로
- 계단 2(2층→3층): s 10.3~12.95, u -6.5(2층 층계참, 4.6m) → -0.4(3층, 9.2m). `lane2`가 높이를 주고 `SCH.fl`은 u -3.45 기준으로 2·3층. lane은 fl<3, lane2는 fl>1일 때만. 2층 계단방은 h 4.6·천장 없음
- 층 배열 `WIN.scF=[sc1,sc2,sc3]`, `NM` 3층, 교실 문 `CL`에 fl:2(305·301·302·303), 3층 학생 `WIN.scP3`(앉은 4명), `lang.js` 방 이름 추가
- 확인: 실제 화면에서 1층 계단 아래 → 2층 층계참 → 3층 층계참 → 3층 복도 → 305호까지 걸어감(HUD 'Room 305'), 다시 1층까지 내려옴. 오류 없음
- 담임 이름: K·메이 파커 대사(`school/missions.js`)에 'Mr. Harris'는 없음(main의 FD4 커밋 41883f5에서 이미 바뀜). 305호 칠판도 Ms. Parker
- 남은 일(사용자가 고르기 전엔 안 함): 3층 남은 자리(u -18~-9, 계단 왼쪽)에 304호 등, 305호에서 메이 파커 장면

## PD3 → PD4 인수인계 (2026-12-17, 3층 만들기 + 레벨 시스템)
- 작업 브랜치 `claude/eloquent-galileo-a6uy0w`(main 미반영, 배포 세션이 가져감)
- PD3가 끝낸 것(CHANGELOG·decisions.md '게임 목표'): 남색+금색 마무리(HUD·대화 창·BUSTED), 돈 화면 삭제(코드는 숨김), **레벨 31단계**(7티어×4단계 + S1~S3, `vocab/level.js`·`school/level_ui.js`, 방패 칩·레벨 창·승급전, 순위 서버 스크립트 `tools/rank/`는 플레이어 10명 되면 설치), 학교 안 학생 등장 간격 랜덤, 사물함 열기 버튼 없앰(extras.js `btn.style.display='none'`), 메이 파커(담임, WORLD.md)
- **남은 큰 일: 3층 만들기**(사용자 선택 "3층 = 교실 중심(305호 담임 교실 + 301~303호 + 3층 복도)"). K 대사(`school/missions.js` office)가 "305호, 3층"이라고 해서 필요. 담임이 메이 파커로 바뀌었으니 대사의 "Mr. Harris"도 FD4 쪽(커밋 41883f5)에서 확인
- 3층이 어려운 까닭: `cities/manhattan/extras.js`의 학교 코드가 두 층(1·2층) 기준이다. 고칠 곳:
  1. `X.walkIn({name:'school3',y:9.2,...})` 새로 만들기(2층 `SG2`를 본떠: 복도 `rooms[0]`, 교실 301·302·303·305, 사물함은 지금 없앴으니 장식만)
  2. 계단 2층→3층: 1→2층 계단(u 0.8→-6.5, s 13.25~15.55)은 `CX.groundY`의 `lane()`이 높이를 줌. 3층 계단은 **s 10.5~12.8, u -6.5→0.8로 올라가는 두 번째 계단**(층계참 u -7.75에서 이어짐) 제안. 2층 계단방(`u:-4,s:10,w:10,d:6.6,nf:true`)에 `nc`(천장 없음)를 주고 3층에 같은 자리 계단방(`nf`) + 맨 위 층계참 방(u 0.8~6.2, s 10~13.5)을 둠. 난간·표지판 'STAIRS ↑ 3F'
  3. 층 전환 `SCH.fl`: 1297줄 부근(`if(w.y>4.3)SCH.fl=2`)을 1·2·3층으로. `CX.groundY`(1270줄) `SCH.fl===2?4.6:g` → `(SCH.fl-1)*4.6`, 계단 둘이 겹치지 않게 SCH.fl·위치로 가름
  4. `E=SCH.fl===2?WIN.sc2:WIN.sc1` 세 군데(1302·1326줄 등)를 층 배열로. `NM`(방 이름 배열)에 3층 추가. 교실 문 `CL`(1318줄)에 fl:2 교실 추가, `hold.position.set(e.x,c.fl?4.6:0,...)`를 `c.fl*4.6`으로
  5. 층 높이는 이미 (층-1)×4.6이라 높이 규칙은 그대로. 학생 조연 `wiStu` 3층용 묶음(`scP3`)도 추가 가능
  6. 확인: `tools/tests/walkin_shot.js`, 또는 `window.__school`·`LEVEL.dev` 같은 훅으로 3층에 바로 세워 찍기(스크래치 시험 방법은 PD3 대화 참고: 1층에서 `__walker`로 위치 이동)
- 이 일은 대화가 이미 길어(20만 토큰 근처) 새 세션에서 하기로 했다(CLAUDE.md '긴 대화는 새 세션으로')
