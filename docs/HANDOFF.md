# 인수인계 문서 (갑자기 미국고등학생이 되었다)

새 대화에서 먼저 읽는 문서입니다. 작업 규칙은 `CLAUDE.md`에 있습니다.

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

## 남은 할 일 (사용자가 고르기 전엔 하지 않음)
- 길의 다른 차·차 임무(손님 태우기·배달·추격)는 아직 그대로
- 주인공 새 학생 인물('캐릭터1' 세션 제작 중)으로 인물 고르기 바꾸기, 옛 인물은 나중에 선생님
- 첫 화면 큰 로고는 시안 A(세 줄 같은 크기)로 적용함(2026-12-15 사용자 선택)
- 통계를 새 구글 시트로 다시 연결할지
- 게임 내용(도시·인물·대사·이야기)을 새 제목에 맞게 바꾸기
- 없는 게임용 문서·도구(`docs/casino.md`, `docs/room1009*.md`, `tools/casino/`, `tools/room1009/`, `tools/dance_*`)를 지울지. 지금은 "이 저장소에 없음" 안내 줄만 붙여 두었다(2026-12-15, 목록은 `docs/tools.md` 맨 위)
- 세계관 문서 `docs/WORLD.md`와 인물 대사 문서는 시티 아케이드 때 내용 그대로다(위 "게임 내용 바꾸기"에서 함께)

## 학교 작업 (미국고교3 → 미고4, 2026-12-15)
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

## ET1 → ET2 인수인계 (영어 학습 게임, 2026-12-15)
- 사용자 원칙: 영어공부 느낌 없이 최대한 게임스럽게. 시험지·점수 숫자 노출 금지, 영어를 알아들어야 상황이 풀리는 식
- 결정: 처음 레벨은 등교 첫날 교무실 장면(직원이 말을 걸고 영어 대답 고르기)으로 정함 / 영어 풀이는 대화 선택지(이해해야 맞는 답, 틀리면 인물 반응이 달라지고 재시도). 단어 뜻 도움(Q3)은 고르지 않음 → 하지 않음
- 지금 있는 15문제 시험(`vocab/level.js` makeTest·run, index.html `open`의 LEVEL.ensure)은 시험지 모양이라 교무실 장면으로 대체할 예정. 레벨 1~10 배치·LEVEL.get()/answer()는 그대로 씀. 레벨 상승 방식은 추후 논의
- 학교PO 브랜치(`claude/school-po3`)를 이 브랜치에 합침(6089fea). 대화 창(메신저형)·미션 엔진·LOCKDOWN·교실 들어가기가 이미 있음 → 영어 대사 선택지는 그 엔진 위에 만든다(index.html에서 grep: 대화 창·미션)
- 첫 할 일: 기존 대화 창·미션 엔진 구조 읽기 → 교무실 장면 시안 A~D(HTML 목업, 휴대폰 세로 390×844) → 사용자가 고르면 적용(디자인은 시안 먼저)
- 이 브랜치: `claude/zealous-einstein-pv388v` (main 배포는 배포 세션)
- ET2 한 일(2026-12-15): 시안 A(메신저형)·직원 K(사용자 선택)로 교무실 장면 적용. school/missions.js 맨 앞 'office' 미션(복도 시작 자리에서 K가 다가옴, 레고 모양 TOON.kstaff), talk.js 대답 고르기 {pick:{lv,opts}}, vocab/level.js LEVEL.place(교무실 결과→레벨, 예전 시험은 LEVEL.test). 교무실 끝나면 바로 LOCKDOWN 시작. 3D 교무실 방은 아직 없음(복도에서 대화)
- ET2 추가: K 실제 모델(index.html charModel·kayInst, 미션 인물 d.mh, 말할 때 입 missMouth. 예전 카드용 CharNpc는 안 씀), 1층 교무실 방(시안 B), 영어 경험치·레벨업(사용자 결정: 대화 성공 많고 번역보기 적을수록 오름, vocab/level.js LEVEL.gain 주석에 점수표). 시험 tools/tests/school_office.js
- 레벨대별 대사 완료(talk.js band·lvStep, missions.js 단계의 easy·hard).
- 수업 3과목(2026-12-16 사용자 선택: 화면 시안 A, 선생님마다 방식 다르게, 영어 엠버·세계사 오크·한국어 네이비스): missions.js english·history·korean, 교실 101. LOCKDOWN 뒤 차례로(교실을 나갔다 들어오면 다음 수업). 칠판 글은 아직 '미국사' 그대로 남은 것: 교무실 끝난 뒤 K가 카운터에 계속 서 있게(지금은 사라짐)

## ET2 → ET3 인수인계 (영어 학습 게임, 2026-12-16)
- 작업 브랜치: `claude/zealous-einstein-pv388v` (ET1·ET2와 같음, main 배포는 배포 세션)
- ET2에서 한 것: 교무실 장면(시안 A, 직원 K, 1층 교무실 방 시안 B), 대답 고르기로 처음 레벨, 영어 경험치·레벨업, 레벨대별 대사(easy/hard), K 카운터에 남음, 학교 안 인물 실내 밝기, 플레이어용 모델 코드로 미션 인물(charModel·kayInst, 말할 때 입 missMouth), 수업 3과목(교실 101: 영어 엠버·세계사 오크·한국어 네이비스, 선생님마다 방식 다름)
- 플레이어 실습 과목: 영어·세계사·외국어(한국어) 3개(docs/WORLD.md)
- 첫 할 일(2026-12-16 사용자 선택 1·2): ① 칠판 글을 과목마다 바꾸고 선생님이 더 크게 보이게(지금 칠판은 extras.js 교실 101의 'Welcome to U.S. History!' 고정, 선생님은 칠판 앞 u 14.2 s 20.4라 대화 카메라에서 작게 보임) ② 과목마다 2·3번째 수업 늘리기(school/missions.js english·history·korean 뒤에, req·fresh·call 방식 그대로, 선생님별 방식 유지: 엠버=마법 주문 고치기 고르기, 오크=옛이야기 듣고 말로 다시 말하기, 네이비스=기계에게 한국어 낱말을 영어로 설명)
- 대사를 쓸 때는 world 스킬(docs/WORLD.md) 먼저. 칠판 등 디자인 변경은 시안 A~D 먼저
- 시험: node tools/tests/school_classes.js · school_office.js · school_levels.js (서버 python3 -m http.server 8802 --bind 127.0.0.1, 끝나면 끔)
