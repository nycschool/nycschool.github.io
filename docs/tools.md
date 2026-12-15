# tools 폴더 주의 사항


원래 docs/HANDOFF.md에 있던 내용을 2026-12-04에 그대로 옮겼다. 이 주제를 고칠 때만 읽는다.

## 이 저장소에 대상이 없는 도구 (2026-12-15)

시티 아케이드에서 복제할 때 카지노(`casino/`)·댄스게임(`dance/`)·Room1009(`room1009/`)·시안 자료(`docs/mockups`·`docs/videos`·`docs/reels`)를 뺐다. 아래 도구는 그 폴더를 읽거나 열기 때문에 여기서는 그대로 돌아가지 않는다. 방식 참고용으로 남겨 두었다.

- `tools/casino/`, `tools/voice/casino_*.py`, `tools/tests/casino_face_shot.js`: 카지노용
- `tools/dance_*.py`, `tools/dance_*.js`: 댄스게임용
- `tools/room1009/`: Room1009용. `record_video.js`의 소리 넣는 방식(OfflineAudioContext + ffmpeg)은 다른 페이지 영상에도 그대로 따른다
- `tools/mockups/`: 시안 그림 도구. 결과를 두던 `docs/mockups/`가 없으니 저장 자리를 스크래치로 바꿔 쓴다
- `tools/characters/makehuman/outfits/`의 일부(`pants_slim.py`, `game_outfit.py` 등): `room1009/outfits/base.json`을 읽는다. 본게임의 케이 옷은 `chars/kay/outfits/`에 있다
- 실제 주소를 여는 시험 도구(`tools/tests/live4.js`, `insta_shot.js`, `paris_live_shots.js`, `cities_smoke.js`)의 기본 주소는 https://nycschool.github.io/ 로 바꿨다
- 단체사진·릴스 도구(`tools/characters/group_*.js`, `group_photo.html`)의 기본 제목은 '갑자기 미국고등학교로 전학가기'로 바꿨다

## tools 폴더 주의 사항

이 스크립트들은 사라지는 임시 작업 폴더에서 쓰던 것을 그대로 옮긴 것이라, 그대로는 돌아가지 않는다. 다시 쓰려면 아래를 고쳐야 한다.

- 경로: 스크립트 안의 `game/index.html`, `dep/node_modules/...`, `trailer/...`, `rb/web/...`, `http://127.0.0.1:8766/...` 같은 경로를 새 작업 폴더에 맞게 바꾼다
- `tools/video/trailer30.js`
  - 게임 파일을 읽어 몇 군데를 글자 바꾸기로 고친 뒤 한 장씩 찍는 방식이다. 예전 버전의 게임 파일을 기준으로 만들었다
  - 지금의 `index.html`에는 바꾸기 대상이던 줄(`try{window.claude?.hot?.snapshot`)이 없다. 내부 값을 꺼내는 줄을 다른 위치에 넣도록 고쳐야 한다
  - 영상 속 화면 글자를 가리는 CSS와 자막 문구가 이 파일 안에 있다. 자막 글꼴은 `@fontsource/gowun-batang`, `@fontsource/cormorant-garamond`를 npm으로 받아 쓴다
  - `SHORT=1`이면 15초(450장), 없으면 30초(900장). `STAT=이름`은 관절이 한 장 사이에 도는 각도를, `GAZE=이름`은 눈과 카메라의 어긋남을 잰다. `COVER=top|bottom`은 커버용 제목을 얹는다
- `tools/video/post30.py`: 찍은 장면에 빛 번짐을 입힌다. `music15.py`, `music30.py`: 음악을 만든다(numpy 필요). 합치기는 ffmpeg
- tools/shots/loading_shots.js: 로딩 화면 배경 사진(img/cities/<id>_ld.jpg)을 찍는다. 로컬 서버(8772)를 띄우고 node tools/shots/loading_shots.js [도시,...]. 도시 모습이 바뀌면 다시 찍는다. 도시마다 시각·카메라는 파일 안 SHOT. 새 도시를 넣으면 SHOT에 한 줄 넣고 찍어야 로딩 화면에 사진이 나온다(없으면 예전 노을 그림)
