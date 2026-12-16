# 학생 조연 얼굴 후보 만들기(2026-12-15): python3 students/gen_faces.py <재료> <출력> <학생글자 A~H ...>
# 여학생(A,C,E,G)은 rachel/make_rachel.sh, 남학생(B,D,F,H)은 theo/make_face.sh 방식. 후보 A~D는 얼굴 조절값만 다르다.
import json,os,subprocess,sys
R,O=sys.argv[1],sys.argv[2]; D=os.path.dirname(os.path.abspath(__file__)); MH=os.path.dirname(D)
FACE={ # 후보: 설명, 조절값(기본 몸 값에 더함)
 'A':('갸름·또렷한 코',{'head/head-oval':.6,'chin/chin-width-decr':.5,'nose/nose-point-up':.3,'mouth/mouth-scale-horiz-decr':.3}),
 'B':('둥근·부드러운',{'head/head-round':.6,'chin/chin-height-decr':.3,'nose/nose-scale-horiz-decr':.3,'mouth/mouth-lowerlip-volume-incr':.4}),
 'C':('각진·강한 턱',{'head/head-square':.5,'chin/chin-prominent-incr':.5,'nose/nose-scale-vert-incr':.3,'forehead/forehead-scale-vert-decr':.3}),
 'D':('하트형·도톰한 입',{'head/head-invertedtriangular':.6,'mouth/mouth-cupidsbow-incr':.4,'nose/nose-width1-decr':.5,'chin/chin-triangle':.4})}
ST={ # 학생: 몸 기준, 머리, 머리색, 피부색
 'A':dict(g='f',hair='long01',hc='0.97,0.9,0.76',sk='1.03,0.97,0.9',base={'macrodetails/universal-female-young-averagemuscle-averageweight':.45,'macrodetails/universal-female-young-averagemuscle-minweight':.55,'head/head-scale-horiz-decr':.25,'nose/nose-scale-vert-incr':.15}),   # 마르고 갸름
 'C':dict(g='f',hair='ponytail01',hc='0.17,0.15,0.14',sk='0.95,0.88,0.8',base={'macrodetails/universal-female-young-averagemuscle-averageweight':1.0,'macrodetails/universal-female-young-averagemuscle-minweight':0,'head/head-fat-incr':.3,'head/head-scale-horiz-incr':.2,'nose/nose-scale-horiz-incr':.3,'mouth/mouth-scale-horiz-incr':.3,'forehead/forehead-scale-vert-incr':.15}),   # 통통·부드러움
 'B':dict(g='m',hc='110,76,48',base={'macrodetails/universal-male-young-averagemuscle-averageweight':.4,'macrodetails/universal-male-young-averagemuscle-minweight':.6,'head/head-scale-horiz-decr':.2,'nose/nose-scale-vert-incr':.2},paint={'brow':{'thick':.05,'col':[70,50,34]}}),   # 마른·갸름, 짙은 갈색 눈썹
 'D':dict(g='m',hc='178,86,48',base={'macrodetails/universal-male-young-averagemuscle-averageweight':1.0,'macrodetails/universal-male-young-averagemuscle-minweight':0,'macrodetails/height/male-young-averagemuscle-averageweight-maxheight':0,'head/head-fat-incr':.5,'head/head-scale-horiz-incr':.3,'nose/nose-scale-horiz-incr':.4,'nose/nose-scale-depth-incr':.3,'forehead/forehead-scale-vert-incr':.2,'chin/chin-width-incr':.3,'mouth/mouth-scale-horiz-incr':.3},paint={'brow':{'thick':.13,'flat':.1,'col':[150,80,45]}}),   # 건장·둥글넓적, 굵은 붉은 눈썹
 'E':dict(g='f',hair='2893',hc='0.5,0.36,0.25',sk='1.0,0.93,0.86',wave='0.32',base={'macrodetails/universal-female-young-averagemuscle-averageweight':.75,'macrodetails/universal-female-young-averagemuscle-minweight':.25,'eyes/r-eye-scale-incr':.25,'eyes/l-eye-scale-incr':.25,'nose/nose-scale-horiz-decr':.2,'mouth/mouth-scale-horiz-decr':.15}),   # 갈색 웨이브, 큰 눈·작은 코
 'G':dict(g='f',hair='bob02',hc='0.98,1.0,1.06',gray=1,sk='1.05,0.99,0.96',base={'macrodetails/universal-female-young-averagemuscle-averageweight':.3,'macrodetails/universal-female-young-averagemuscle-minweight':.7,'head/head-scale-vert-incr':.15,'chin/chin-width-decr':.25,'nose/nose-scale-vert-decr':.15}),   # 은발 단발, 마르고 창백
 'F':dict(g='m',hc='38,32,30',base={'macrodetails/universal-male-young-averagemuscle-averageweight':.45,'macrodetails/universal-male-young-maxmuscle-averageweight':.55,'neck/neck-scale-horiz-incr':.3,'chin/chin-width-incr':.25,'head/head-square':.2},paint={'brow':{'thick':.12,'flat':.15,'col':[28,24,22]}}),   # 검은 짧은머리, 운동부 체격, 굵은 검은 눈썹
 'H':dict(g='m',hc='222,190,120',base={'macrodetails/universal-male-young-averagemuscle-averageweight':.5,'macrodetails/universal-male-young-averagemuscle-minweight':.5,'macrodetails/height/male-young-averagemuscle-averageweight-maxheight':.4,'head/head-scale-vert-incr':.15,'nose/nose-scale-vert-incr':.2},paint={'brow':{'thick':.04,'col':[150,120,70]}})}   # 금발 짧은머리, 키 크고 길쭉, 옅은 눈썹
for s in sys.argv[3:]:
    for f,(desc,tg) in FACE.items():
        out=f'{O}/{s}{f}'; os.makedirs(out,exist_ok=True)
        base=json.load(open(f'{MH}/rachel/rachel.json' if ST[s]['g']=='f' else f'{MH}/theo/theo.json'))
        for k,v in ST[s].get('base',{}).items(): base['targets'][k]=v if k.startswith('macro') else base['targets'].get(k,0)+v
        for k,v in tg.items(): base['targets'][k]=base['targets'].get(k,0)+v
        for k,v in ST[s].get('paint',{}).items(): base['paint'].setdefault(k,{}).update(v)
        jp=f'{out}.json'; json.dump(base,open(jp,'w'))
        e=dict(os.environ)
        if ST[s]['g']=='f':
            e.update(HAIR=ST[s]['hair'],HAIRTINT=ST[s]['hc'],SKINTINT=ST[s]['sk'],WAVE=ST[s].get('wave','0.12'),HAIRGRAY='1' if ST[s].get('gray') else '')
            subprocess.run(['bash',f'{MH}/rachel/make_rachel.sh',R,out,jp],env=e,check=True,stdout=subprocess.DEVNULL); model='rachel.json'
        else:
            e.update(HAIRRGB=ST[s]['hc'])
            subprocess.run(['bash',f'{MH}/theo/make_face.sh',R,jp,out],env=e,check=True,stdout=subprocess.DEVNULL); model='theo_p.json'
        e.update(VW='540',VH='675',MHDIR=out,MODEL=model)
        subprocess.run(['python3',f'{MH}/gallery/run.py',f'{MH}/theo/face_shots.json',f'{out}/f'],env=e,check=True,stdout=subprocess.DEVNULL)
        print(s,f,desc,flush=True)
