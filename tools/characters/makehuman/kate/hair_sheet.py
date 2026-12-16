from PIL import Image,ImageDraw,ImageFont
import sys
F=ImageFont.truetype('/usr/share/fonts/truetype/wqy/wqy-zenhei.ttc',22); FT=ImageFont.truetype('/usr/share/fonts/truetype/wqy/wqy-zenhei.ttc',32)
L=[('long01','긴 생머리'),('bob01','단발'),('bob02','턱선 단발'),('braid01','한 갈래 땋기'),('ponytail01','포니테일'),('2893','지금 머리(웨이브)'),('1471','층진 긴 머리'),('176','굵은 곱슬'),('182','프렌치 단발'),('207','가닥 올림머리'),('1677','안으로 말린 단발'),('1689','말린 단발+앞머리'),('2445','짧은 웨이브'),('2479','짧은 커트'),('2477','올림머리+리본'),('2808','풍성한 웨이브'),('2810','일자 앞머리'),('3542','헝클어진 똥머리'),('3694','단발 3'),('1466','곱슬 긴 머리')]
import os
if os.environ.get('SET')=='26':   # 2026-12-16 학생들3에서 사용자가 고른 여자 머리 26가지(docs/students.md)
    L=[('afro01','아프로'),('bob02','턱선 단발'),('braid01','한 갈래 땋기'),('ponytail01','포니테일'),('short01','짧은 머리 1'),('short02','짧은 머리 2'),('short03','짧은 머리 3'),('1334','헝클어진 땋기'),('1335','프렌치 땋기'),('1336','두 갈래 땋기'),('1337','땋은 올림머리'),('1673','뒤 짧은 단발'),('1677','안으로 말린 단발'),('1681','앞머리 단발'),('1685','뒤 짧은 단발+앞머리'),('1689','말린 단발+앞머리'),('176','굵은 곱슬'),('220','짧은 커트'),('2477','올림머리+리본'),('2808','풍성한 웨이브'),('2810','일자 앞머리'),('2892','짧은 옆가르마'),('2893','지금 머리(웨이브)'),('3542','헝클어진 똥머리'),('3694','단발 3'),('936','보브컷')]
C=4;W=270;H=360;top=70   # 휴대폰 세로로 보기 좋게 4열×5줄
S=Image.new('RGB',(C*W,top+((len(L)+C-1)//C)*(H+40)),'white');d=ImageDraw.Draw(S);d.text((16,16),f'케이트 머리 모양 {len(L)}가지',font=FT,fill='black')
for i,(k,n) in enumerate(L):
    im=Image.open(f'hs/{k}/p_0003.png').convert('RGB');w,h=im.size
    cw=int(h*0.9*W/H);x0=(w-cw)//2;im=im.crop((x0,0,x0+cw,int(h*0.9))).resize((W,H),Image.LANCZOS)   # 가로세로 비율 그대로 자름(예전엔 가로로 33% 늘어나 얼굴이 넓어 보였음)
    x,y=(i%C)*W,top+(i//C)*(H+40);S.paste(im,(x,y+40))
    d.rectangle([x,y,x+W-2,y+38],fill='#1C2A5E');d.text((x+8,y+7),f'{chr(65+i)} {n}',font=F,fill='white')
S.save(sys.argv[1],quality=88)
