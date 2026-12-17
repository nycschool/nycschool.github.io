# 여러 각도 사진(angles.sh 결과) 한 장으로: python3 angle_sheet.py <폴더> <접두어> <제목> <저장.jpg>  (2026-12-16)
import sys
from PIL import Image,ImageDraw,ImageFont
D,PF,TT,OUT=sys.argv[1:5]
F=ImageFont.truetype('/usr/share/fonts/truetype/wqy/wqy-zenhei.ttc',26);FT=ImageFont.truetype('/usr/share/fonts/truetype/wqy/wqy-zenhei.ttc',34)
N=['정면','비스듬히','옆(오른쪽)','뒤 비스듬히','뒤','옆(왼쪽)','위에서','전신 앞','전신 뒤']
C=3;W=360;H=440;top=76
S=Image.new('RGB',(C*W,top+3*(H+44)),'white');d=ImageDraw.Draw(S);d.text((16,18),TT,font=FT,fill='black')
for i,n in enumerate(N):
    im=Image.open(f'{D}/{PF}_{i+1:04d}.png').convert('RGB');w,h=im.size
    if i<7: cw=int(h*W/H);x0=(w-cw)//2;im=im.crop((x0,0,x0+cw,h))
    else: hh=int(h*0.92);cw=int(hh*W/H);x0=(w-cw)//2;im=im.crop((x0,int(h*0.04),x0+cw,int(h*0.04)+hh))
    x,y=(i%C)*W,top+(i//C)*(H+44);S.paste(im.resize((W,H),Image.LANCZOS),(x,y+44))
    d.rectangle([x,y,x+W-2,y+42],fill='#1C2A5E');d.text((x+10,y+7),n,font=F,fill='white')
S.save(OUT,quality=90)
