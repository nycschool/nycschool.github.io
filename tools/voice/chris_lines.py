# 크리스 대사 목소리 만들기 (Kokoro-82M, Apache 2.0, 목소리 bm_lewis, 2026-12-16 사용자 선택: 제이미3 후보 G, lang en-us)
# 대사 원본은 index.html의 CLINES_D 하나뿐이다(docs/CHRIS_LINES.md와 같음). 상황_번호.wav 를 만든다
# 준비·모델은 jack_lines.py 와 같다. 실행: ./venv/bin/python chris_lines.py index.html 모델폴더 출력폴더 [late_2 ...]
# 변환: for f in 출력폴더/*.wav; do ffmpeg -i $f -ac 1 -ar 24000 -b:a 40k sfx/chris/$(basename ${f%.wav}).mp3; done
import sys,re,json,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
html,M,O=sys.argv[1:4];ONLY=set(sys.argv[4:])
src=open(html,encoding='utf-8').read();i=src.index('const CLINES_D=')+len('const CLINES_D=');j=src.index(';const CLINES=',i)
L=json.loads(src[i:j])
k=Kokoro(M+'/kokoro-v1.0.onnx',M+'/voices-v1.0.bin');n=0
for key,arr in L.items():
  for idx,t in enumerate(arr):
    name=f'{key}_{idx}'
    if ONLY and name not in ONLY: continue
    t=t.split(': ',1)[1]
    a,sr=k.create(t,voice='bm_lewis',speed=1.0,lang='en-us')
    sf.write(f'{O}/{name}.wav',np.concatenate([a,np.zeros(int(sr*.1),dtype=a.dtype)]),sr);n+=1
print('made',n)
