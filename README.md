# 갑자기 미국고등학생이 되었다

미국 고등학생 중 한 명이 되어 학교 복도에서 시작해 실제 맨해튼 미드타운 거리를 뉴욕 현지 시간과 날씨 그대로 걸어 다니는 게임입니다. 설치 없이 브라우저에서 실행됩니다.

- 실행: https://nycschool.github.io/
- 조작: W/A/S/D 또는 방향키로 걷기. 휴대폰은 화면의 터치 버튼.
- 시티 아케이드 0.460 본게임에서 복제해 따로 만들었습니다(2026-12-15). 차 운전·차 임무 코드는 남아 있지만 꺼져 있습니다(`NOCAR`).

## 구성

- `index.html`: 게임 전체 (화면, 도시, 학교 복도, 걷기)
- `lib/`: three.js r128과 GLTFLoader
- `docs/HANDOFF.md`: 현재 상태와 남은 할 일(먼저 읽기). 주제별 문서는 `docs/decisions.md`, `docs/game.md`, `docs/engine.md`, `docs/cities/`, 코드 목차는 `docs/CODEMAP.md`
- `tools/`: 영상, 인물, 시험용 스크립트 (게임 실행에는 쓰이지 않음)

## 라이선스 표시

- three.js: MIT License (`lib/THREE-LICENSE`)
- 학생 안경 g427 "Glasses (modern form)": punkduck, MakeHuman 커뮤니티 자료실(nid 427), CC-BY 4.0. 나머지 안경(g153·g158·g928·g1233·g3334)은 CC0 (`chars/glasses/`)
