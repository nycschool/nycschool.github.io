# 학교 복도 학생 인사 목소리(Kokoro-82M). 대사 원본은 cities/manhattan/extras.js 의 SC_LINES 하나뿐 → sfx/<id>/hi_<번호>.wav
# 목소리(2026-12-16 사용자 선택, 제이미3 후보 A~H): 제이미 am_adam(F), 크리스 bm_lewis(G), 레이첼 af_aoede(D), 케이트 bf_lily(H). 영국 목소리도 lang en-us로 읽힌 소리로 골랐음
# 준비·모델은 jack_lines.py 와 같다. 실행: ./venv/bin/python school_hi.py cities/manhattan/extras.js 모델폴더 출력폴더 [jamie ...]
# 변환: for f in 출력폴더/*/*.wav; do ffmpeg -i $f -ac 1 -ar 24000 -b:a 40k sfx/<id>/hi_n.mp3; done (출력폴더/<id>/hi_n.wav 구조)
import sys,re,os,json,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
VO={'jamie':'am_adam','chris':'bm_lewis','rachel':'af_aoede','kate':'bf_lily'}
js,M,O=sys.argv[1:4];ONLY=set(sys.argv[4:])
src=open(js,encoding='utf-8').read();i=src.index('const SC_LINES={');j=src.index(']]};',i)
L={m.group(1):[x.group(1).replace("\\'","'") for x in re.finditer(r'\["((?:[^"\\]|\\.)*)"',m.group(2))] for m in re.finditer(r'(\w+):\[(\[.*?\])\]',src[i+15:j+3],re.S)}
k=Kokoro(M+'/kokoro-v1.0.onnx',M+'/voices-v1.0.bin');n=0
for cid,arr in L.items():
  if ONLY and cid not in ONLY: continue
  os.makedirs(f'{O}/{cid}',exist_ok=True)
  for idx,t in enumerate(arr):
    a,sr=k.create(t,voice=VO[cid],speed=1.0,lang='en-us')
    sf.write(f'{O}/{cid}/hi_{idx}.wav',np.concatenate([a,np.zeros(int(sr*.1),dtype=a.dtype)]),sr);n+=1
print('made',n,{c:len(v) for c,v in L.items()})
