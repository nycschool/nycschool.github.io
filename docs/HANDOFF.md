# 인수인계 문서 (갑자기 미국고등학교로 전학가기)

새 대화에서 먼저 읽는 문서입니다. 작업 규칙은 `CLAUDE.md`에 있습니다.

## 지금 상태 (2026-12-15)
- 조직 `nycschool`, 저장소 `nycschool/nycschool.github.io`(공개), 브랜치 main. 실제 주소 https://nycschool.github.io/ (GitHub Pages, main에 올리면 자동 배포, 2026-12-15 첫 화면 확인함)
- 시티 아케이드 0.460 본게임만 복제해 시작함. 시티 아케이드와 완전히 분리(사용자 요청)
- 들어 있는 것: 본게임 `index.html`, 도시 12곳(`cities/`), 인물(`chars/`), 소리(`sfx/`), 그림(`img/`), 엔진(`lib/`), 도구(`tools/`), 글 문서(`docs/`)
- 뺀 것: 카지노, 댄스게임, Room1009, 예전 파리 넘김 페이지, 시안·영상·릴스 자료(docs/mockups·videos·reels)
- 끊은 것: `CNAME`(지움), 통계 주소(`stats-config.js` 비움, `admin/`은 통계가 없어 지금은 쓸모없음)
- 바꾼 것: 제목 글자(페이지 제목, 불러오기 화면 이름, 공유 그림 글자, 바깥 유입 판별 주소)를 새 이름으로

## 남은 할 일 (사용자가 고르기 전엔 하지 않음)
- 첫 화면 큰 로고는 시안 A(세 줄 같은 크기)로 적용함(2026-12-15 사용자 선택)
- 통계를 새 구글 시트로 다시 연결할지
- 게임 내용(도시·인물·대사·이야기)을 새 제목에 맞게 바꾸기
- 없는 게임용 문서·도구(`docs/casino.md`, `docs/room1009*.md`, `tools/casino/`, `tools/room1009/`, `tools/dance_*`)를 지울지. 지금은 "이 저장소에 없음" 안내 줄만 붙여 두었다(2026-12-15, 목록은 `docs/tools.md` 맨 위)
- 세계관 문서 `docs/WORLD.md`와 인물 대사 문서는 시티 아케이드 때 내용 그대로다(위 "게임 내용 바꾸기"에서 함께)

## 주제별 문서
- 시티 아케이드 때의 인수인계 기록: `docs/HANDOFF_cityarcade.md`(지난 일 참고용, 평소엔 읽지 않음)
- 코드 위치: `docs/CODEMAP.md` / 결정 기록: `docs/decisions.md` / 게임: `docs/game.md` / 도시: `docs/cities/<도시>.md`
- 작은 조정은 `docs/CHANGELOG.md` 맨 아래에 한 줄
