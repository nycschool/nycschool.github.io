# 테오 (학생, 부잣집 도련님, 2026-12-15 시작, 게임에는 아직 넣지 않음)

- 시안: 학생 3 B "테오"(금발 헝클어진 머리, 네이비 블레이저, 회색 바지, 버건디 넥타이·목도리). 목도리는 아직 안 만듦
- 지금 방식(A): `bash make_theo.sh <재료> <출력>` → 사진 `MHDIR=<출력> MODEL=theo.json python3 ../gallery/run.py ../jack/stand_shots.json <접두어>`
  - 몸 `theo.json`(젊은 남자, 마른 쪽, 178cm), 옷 `male_elegantsuit01` 다시 칠함(`tex_theo.py`), 구두 shoes04 갈색, 머리 커뮤니티 "Short Messy Hair"(2809, CC0) 금발
- MPFB 방식(B, 비교용): `pip install bpy==5.1.2` → mpfb2-latest.zip을 블렌더 확장으로 설치 → 재료를 `~/.config/blender/5.1/extensions/.user/user_default/mpfb/data/`에 복사하고 A의 그림으로 옷·구두·머리·눈썹 그림을 덮어씀 → `ARM=40 LENS=75 OUT=<폴더> python3 -c "import bpy;exec(open('mpfb_theo.py').read())"`
  - 머리 노멀맵이 물체 기준이라 끔(켜면 머리가 검게 나옴). 팔은 아마추어 Y축으로 40도 내림. 블렌더 5.1에서 MPFB 2.0.18 눈 재질 노드 오류 문구가 나오지만 찍히긴 함
- MPFB 모델을 게임 형식 json으로: `OUT=<폴더> python3 -c "import bpy;exec(open('mpfb_export.py').read())"` → theo_mpfb.json(키·골반 위치는 A에 맞춰 따로 보정함). 게임 엔진으로 찍으면 A와 거의 같음(2026-12-15 비교)
