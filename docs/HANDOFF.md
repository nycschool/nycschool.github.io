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

## 학교PO2 → 학교PO3 인수인계 (2026-12-15)
- 복도 코드: index.html `HALL`·`hallBuild`·`hallEnter`·`hallLeave`·`hallStep`·`hallCam`(grep). 차 없음은 `NOCAR`·`footStart`. 복도 안에서는 render가 HALL.scene을 그림(첫 화면도)
- 복도 시안 A·B·C·D는 스크래치에만 있었음(A 적용). 실제 학교 복도 사진은 못 찾음
- 시험: 실제 주소에서 첫 화면→복도→EXIT→46번가 확인함. 로컬 시험은 localStorage ca-player {char:'kay',name:'ClaudeTest'} 넣고 #start 클릭

## 남은 할 일 (사용자가 고르기 전엔 하지 않음)
- 길의 다른 차·차 임무(손님 태우기·배달·추격)는 아직 그대로
- 주인공 새 학생 인물('캐릭터1' 세션 제작 중)으로 인물 고르기 바꾸기, 옛 인물은 나중에 선생님
- 첫 화면 큰 로고는 시안 A(세 줄 같은 크기)로 적용함(2026-12-15 사용자 선택)
- 통계를 새 구글 시트로 다시 연결할지
- 게임 내용(도시·인물·대사·이야기)을 새 제목에 맞게 바꾸기
- 문서·도구 안에 남은 시티 아케이드 이름과 없는 폴더(room1009 등) 언급 정리

## 주제별 문서
- 시티 아케이드 때의 인수인계 기록: `docs/HANDOFF_cityarcade.md`(지난 일 참고용, 평소엔 읽지 않음)
- 코드 위치: `docs/CODEMAP.md` / 결정 기록: `docs/decisions.md` / 게임: `docs/game.md` / 도시: `docs/cities/<도시>.md`
- 작은 조정은 `docs/CHANGELOG.md` 맨 아래에 한 줄
