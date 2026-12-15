# 얼굴 후보 한 장: python3 final_sheet.py <후보폴더(o_A..o_D의 f_0001·f_0002)> <참고 정면.jpg> <참고 비스듬히.jpg> <저장.jpg>
import sys
from PIL import Image,ImageDraw,ImageFont
import os,json
D,rf,rs,out=sys.argv[1:5]
F=lambda s:ImageFont.truetype('/usr/share/fonts/truetype/wqy/wqy-zenhei.ttc',s)
CAP={'A':'갸름한 얼굴 · 낮고 곧은 눈썹 · 가는 눈','B':'부드러운 소년 얼굴 · 큰 눈 · 옅은 눈썹','C':'각진 턱 · 짙은 일자 눈썹 · 깊은 눈','D':'V자 턱 · 올라간 눈꼬리 · 날렵한 눈썹'}
if os.path.exists(D+'/cap.json'): CAP=json.load(open(D+'/cap.json'))   # 후보 폴더에 cap.json({이름표:설명, '_title':제목})이 있으면 그것을 씀
TITLE=CAP.pop('_title','테오 얼굴 후보 (새 방식: 눈썹·음영을 그림으로)'); KS=sorted(CAP)
W=1080; HD=120; CH=56; RH=520; o=Image.new('RGB',(W,HD+len(KS)*(CH+RH)),(250,250,252)); d=ImageDraw.Draw(o)
d.text((28,22),TITLE,font=F(38),fill=(20,24,40))
d.text((28,76),'왼쪽: 시리즈 속 네이트(참고)   가운데·오른쪽: 후보 정면 · 비스듬히',font=F(24),fill=(90,96,110))
R1=Image.open(rf).convert('RGB').resize((216,260),Image.LANCZOS); R2=Image.open(rs).convert('RGB').resize((216,260),Image.LANCZOS)
for i,k in enumerate(KS):
    y=HD+i*(CH+RH); d.rectangle((0,y,W,y+CH),fill=(28,42,94)); d.text((24,y+6),k,font=F(40),fill='white'); d.text((78,y+13),CAP[k],font=F(27),fill=(230,234,246))
    o.paste(R1,(0,y+CH)); o.paste(R2,(0,y+CH+260))
    a=Image.open(f'{D}/o_{k}/f_0001.png').convert('RGB').crop((180,70,900,937)).resize((432,RH),Image.LANCZOS)
    b=Image.open(f'{D}/o_{k}/f_0002.png').convert('RGB').crop((40,70,760,937)).resize((432,RH),Image.LANCZOS)
    o.paste(a,(216,y+CH)); o.paste(b,(648,y+CH))
    d.line((216,y+CH,216,y+CH+RH),fill='white',width=3); d.line((648,y+CH,648,y+CH+RH),fill='white',width=3)
o.save(out,quality=92); print(o.size)
