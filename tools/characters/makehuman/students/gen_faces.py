# 학생 조연 얼굴 후보 만들기(2026-12-15): python3 students/gen_faces.py <재료> <출력> <학생글자 A~L ...>
# 여학생(A,C,E,G)은 rachel/make_rachel.sh, 남학생(B,D,F,H)은 theo/make_face.sh 방식. 후보 A~D는 얼굴 조절값만 다르다.
import json,os,re,subprocess,sys
R,O=sys.argv[1],sys.argv[2]; D=os.path.dirname(os.path.abspath(__file__)); MH=os.path.dirname(D)
FACE={ # 후보: 설명, 인종 비율(얼굴 뼈대), 피부 그림, 피부색, 조절값, 눈썹 모양(남) — 2026-12-16 사용자 "완전히 다르게: 아프리칸·히스패닉·북유럽"
 'A':('아프리칸',{'african':.9,'caucasian':.1},'african','1.0,0.97,0.95',{'head/head-round':.3,'mouth/mouth-lowerlip-volume-incr':.4,'nose/nose-scale-horiz-incr':.3},{'thick':.09,'flat':.3,'tilt':.05}),
 'B':('히스패닉',{'caucasian':.55,'african':.15,'asian':.3},'caucasian','0.88,0.75,0.62',{'head/head-invertedtriangular':.4,'eyes/l-eye-scale-incr':.3,'eyes/r-eye-scale-incr':.3,'mouth/mouth-cupidsbow-incr':.4,'chin/chin-triangle':.3},{'thick':.1,'flat':0,'tilt':.1}),
 'C':('북유럽',{'caucasian':1},'caucasian','1.06,1.0,0.98',{'head/head-scale-vert-incr':.3,'head/head-square':.4,'chin/chin-prominent-incr':.4,'cheek/l-cheek-bones-incr':.5,'cheek/r-cheek-bones-incr':.5,'nose/nose-scale-vert-incr':.4,'nose/nose-scale-horiz-decr':.3},{'thick':.05,'flat':.7,'tilt':-.03})}
FACE2={ # 학생 I~L 후보(2026-12-16 학생들4, 사용자 "얼굴 기존과 완전 다르게"): A~H에 없던 동아시아·남아시아/중동·동남아/태평양 혼혈 + 다른 얼굴형(계란·마름모·세모)
 'A':('동아시아',{'asian':.95,'caucasian':.05},'asian','1.02,0.98,0.9',{'head/head-oval':.4,'eyes/l-eye-epicanthus-in':.6,'eyes/r-eye-epicanthus-in':.6,'eyes/l-eye-height2-decr':.3,'eyes/r-eye-height2-decr':.3,'nose/nose-scale-vert-decr':.25,'nose/nose-point-up':.2,'cheek/l-cheek-bones-incr':.3,'cheek/r-cheek-bones-incr':.3,'chin/chin-width-decr':.2},{'thick':.06,'flat':.5,'tilt':0}),
 'B':('남아시아·중동',{'caucasian':.6,'asian':.2,'african':.2},'caucasian','0.8,0.64,0.5',{'head/head-diamond':.45,'nose/nose-hump-incr':.5,'nose/nose-scale-vert-incr':.35,'nose/nose-point-down':.25,'eyes/l-eye-scale-incr':.35,'eyes/r-eye-scale-incr':.35,'eyebrows/eyebrows-trans-down':.3,'mouth/mouth-lowerlip-volume-incr':.25},{'thick':.14,'flat':.2,'tilt':.08}),
 'C':('동남아·태평양 혼혈',{'asian':.5,'african':.3,'caucasian':.2},'asian','0.86,0.72,0.58',{'head/head-triangular':.35,'head/head-fat-incr':.25,'nose/nose-flaring-incr':.5,'nose/nose-scale-horiz-incr':.25,'mouth/mouth-scale-vert-incr':.3,'mouth/mouth-dimples-in':.5,'eyes/l-eye-eyefold-angle-up':.4,'eyes/r-eye-eyefold-angle-up':.4,'chin/chin-prominent-decr':.2},{'thick':.09,'flat':.1,'tilt':.12})}
FACE3={ # 새 학생 얼굴 후보(2026-12-16 학생들6): 조사한 기준(평균 얼굴·눈 간격·큰 눈·갸름한 턱, 남자는 또렷한 이목구비)으로. 공통 조절값 + 여(f)·남(m) 따로
 'A':('평균 균형형',{'caucasian':.5,'asian':.25,'african':.25},'caucasian','0.97,0.9,0.82',{'eyes/l-eye-scale-incr':.25,'eyes/r-eye-scale-incr':.25,'chin/chin-width-decr':.25,'nose/nose-scale-horiz-decr':.15,'eyes/l-eye-bag-decr':.5,'eyes/r-eye-bag-decr':.5},{'thick':.08,'flat':.3,'tilt':.03},
   {'mouth/mouth-lowerlip-volume-incr':.25,'cheek/l-cheek-bones-incr':.2,'cheek/r-cheek-bones-incr':.2},{'chin/chin-prominent-incr':.2,'head/head-square':.15}),
 'B':('큰 눈·V라인형',{'asian':.7,'caucasian':.3},'asian','1.03,0.98,0.92',{'eyes/l-eye-scale-incr':.5,'eyes/r-eye-scale-incr':.5,'chin/chin-triangle':.45,'cheek/l-cheek-volume-decr':.3,'cheek/r-cheek-volume-decr':.3,'chin/chin-width-decr':.45,'chin/chin-height-decr':.2,'nose/nose-scale-horiz-decr':.35,'nose/nose-point-up':.25,'head/head-age-decr':.3,'eyes/l-eye-eyefold-angle-up':.2,'eyes/r-eye-eyefold-angle-up':.2},{'thick':.07,'flat':.6,'tilt':0},
   {'mouth/mouth-scale-horiz-decr':.2,'mouth/mouth-cupidsbow-incr':.35},{'eyebrows/eyebrows-trans-down':.2,'nose/nose-scale-vert-incr':.2}),
 'C':('또렷한 모델형',{'caucasian':.9,'african':.1},'caucasian','1.04,0.98,0.95',{'cheek/l-cheek-bones-incr':.55,'cheek/r-cheek-bones-incr':.55,'cheek/l-cheek-volume-decr':.35,'cheek/r-cheek-volume-decr':.35,'nose/nose-hump-decr':.35,'nose/nose-scale-horiz-decr':.25,'eyes/l-eye-corner2-up':.3,'eyes/r-eye-corner2-up':.3,'eyebrows/eyebrows-trans-down':.25},{'thick':.1,'flat':.15,'tilt':.1},
   {'mouth/mouth-upperlip-volume-incr':.3,'mouth/mouth-lowerlip-volume-incr':.35,'chin/chin-prominent-incr':.2},{'head/head-square':.35,'chin/chin-prominent-incr':.4,'chin/chin-bones-incr':.4,'neck/neck-scale-horiz-incr':.2}),
 'D':('부드러운 미소형',{'caucasian':.5,'asian':.3,'african':.2},'caucasian','0.9,0.78,0.66',{'head/head-oval':.35,'eyes/l-eye-scale-incr':.35,'eyes/r-eye-scale-incr':.35,'mouth/mouth-angles-up':.4,'mouth/mouth-dimples-in':.35,'nose/nose-scale-vert-decr':.2,'head/head-age-decr':.25,'eyes/l-eye-corner2-down':.2,'eyes/r-eye-corner2-down':.2},{'thick':.11,'flat':.25,'tilt':-.02},
   {'mouth/mouth-cupidsbow-incr':.4,'mouth/mouth-lowerlip-volume-incr':.3},{'chin/chin-prominent-incr':.15,'chin/chin-width-incr':.1})}
SKIN={('asian','f'):'skins/young_asian_female/young_lightskinned_female_diffuse3.png',('asian','m'):'skins/young_asian_male/young_lightskinned_male_diffuse3.png',
 ('african','f'):'skins/young_african_female/young_darkskinned_female_diffuse.png',('african','m'):'skins/young_african_male/young_darkskinned_male_diffuse.png',
 ('caucasian','f'):'skins/young_caucasian_female/young_lightskinned_female_diffuse.png',('caucasian','m'):'skins/young_caucasian_male/young_lightskinned_male_diffuse.png'}
ST={ # 학생: 몸 기준, 머리, 머리색, 피부색
 'A':dict(g='f',hair='long01',hc='0.97,0.9,0.76',sk='1.03,0.97,0.9',base={'macrodetails/universal-female-young-averagemuscle-averageweight':.45,'macrodetails/universal-female-young-averagemuscle-minweight':.55,'head/head-scale-horiz-decr':.25,'nose/nose-scale-vert-incr':.15}),   # 마르고 갸름
 'C':dict(g='f',hair='ponytail01',hc='0.17,0.15,0.14',sk='0.95,0.88,0.8',base={'macrodetails/universal-female-young-averagemuscle-averageweight':1.0,'macrodetails/universal-female-young-averagemuscle-minweight':0,'head/head-fat-incr':.3,'head/head-scale-horiz-incr':.2,'nose/nose-scale-horiz-incr':.3,'mouth/mouth-scale-horiz-incr':.3,'forehead/forehead-scale-vert-incr':.15}),   # 통통·부드러움
 'B':dict(g='m',hc='110,76,48',base={'macrodetails/universal-male-young-averagemuscle-averageweight':.4,'macrodetails/universal-male-young-averagemuscle-minweight':.6,'head/head-scale-horiz-decr':.2,'nose/nose-scale-vert-incr':.2},paint={'brow':{'thick':.05,'col':[70,50,34]}}),   # 마른·갸름, 짙은 갈색 눈썹
 'D':dict(g='m',hc='178,86,48',base={'macrodetails/universal-male-young-averagemuscle-averageweight':1.0,'macrodetails/universal-male-young-averagemuscle-minweight':0,'macrodetails/height/male-young-averagemuscle-averageweight-maxheight':0,'head/head-fat-incr':.5,'head/head-scale-horiz-incr':.3,'nose/nose-scale-horiz-incr':.4,'nose/nose-scale-depth-incr':.3,'forehead/forehead-scale-vert-incr':.2,'chin/chin-width-incr':.3,'mouth/mouth-scale-horiz-incr':.3},paint={'brow':{'thick':.13,'flat':.1,'col':[150,80,45]}}),   # 건장·둥글넓적, 굵은 붉은 눈썹
 'E':dict(g='f',hairs={'A':'2808','B':'2893','C':'176'},hair='2893',hc='0.5,0.36,0.25',sk='1.0,0.93,0.86',wave='0.32',base={'macrodetails/universal-female-young-averagemuscle-averageweight':.75,'macrodetails/universal-female-young-averagemuscle-minweight':.25,'eyes/r-eye-scale-incr':.25,'eyes/l-eye-scale-incr':.25,'nose/nose-scale-horiz-decr':.2,'mouth/mouth-scale-horiz-decr':.15}),   # 갈색 웨이브, 큰 눈·작은 코
 'G':dict(g='f',hairs={'A':'1677','B':'3694','C':'1681'},hair='bob02',hc='0.98,1.0,1.06',gray=1,sk='1.05,0.99,0.96',base={'macrodetails/universal-female-young-averagemuscle-averageweight':.3,'macrodetails/universal-female-young-averagemuscle-minweight':.7,'head/head-scale-vert-incr':.15,'chin/chin-width-decr':.25,'nose/nose-scale-vert-decr':.15}),   # 은발 단발, 마르고 창백
 'F':dict(g='m',hairs={'A':'afro01','B':'short02','C':'2809'},hc='38,32,30',base={'macrodetails/universal-male-young-averagemuscle-averageweight':.45,'macrodetails/universal-male-young-maxmuscle-averageweight':.55,'neck/neck-scale-horiz-incr':.3,'chin/chin-width-incr':.25,'head/head-square':.2},paint={'brow':{'thick':.12,'flat':.15,'col':[28,24,22]}}),   # 검은 짧은머리, 운동부 체격, 굵은 검은 눈썹
 'H':dict(g='m',hairs={'A':'short04','B':'2892','C':'2809'},hc='222,190,120',base={'macrodetails/universal-male-young-averagemuscle-averageweight':.5,'macrodetails/universal-male-young-averagemuscle-minweight':.5,'macrodetails/height/male-young-averagemuscle-averageweight-maxheight':.4,'head/head-scale-vert-incr':.15,'nose/nose-scale-vert-incr':.2},paint={'brow':{'thick':.04,'col':[150,120,70]}}),   # 금발 짧은머리, 키 크고 길쭉, 옅은 눈썹
 'I':dict(g='f',hairs={'A':'short02','B':'220','C':'1685'},hair='short02',hc='0.17,0.15,0.14',sk='1.0,0.94,0.88',base={'macrodetails/universal-female-young-averagemuscle-averageweight':.4,'macrodetails/universal-female-young-averagemuscle-minweight':.6,'eyes/r-eye-scale-incr':.15,'eyes/l-eye-scale-incr':.15,'chin/chin-width-decr':.2,'mouth/mouth-scale-horiz-decr':.1}),   # 흑발 숏컷, 마른 미술부
 'J':dict(g='m',hairs={'A':'2809','B':'2892','C':'short02'},hc='120,84,56',base={'macrodetails/universal-male-young-averagemuscle-averageweight':.6,'macrodetails/universal-male-young-averagemuscle-minweight':.4,'macrodetails/height/male-young-averagemuscle-averageweight-maxheight':0,'head/head-round':.2,'nose/nose-scale-horiz-incr':.15,'eyes/r-eye-scale-incr':.2,'eyes/l-eye-scale-incr':.2},paint={'brow':{'thick':.08,'col':[90,62,40]}}),   # 갈색 곱슬, 작은 키·둥근 얼굴 과학부
 'K':dict(g='f',hairs={'A':'braid01','B':'1335','C':'1336'},hair='braid01',hc='0.42,0.26,0.2',sk='1.02,0.95,0.88',base={'macrodetails/universal-female-young-averagemuscle-averageweight':.5,'macrodetails/universal-female-young-maxmuscle-averageweight':.5,'head/head-oval':.3,'mouth/mouth-scale-horiz-incr':.15,'cheek/l-cheek-bones-incr':.2,'cheek/r-cheek-bones-incr':.2}),   # 밤색 땋은머리, 탄탄한 치어리더
 'W':dict(g='f',clean=1,hair='long01',hc='0.42,0.28,0.18',sk='1.0,0.97,0.94'),   # 새 얼굴 후보 기준 몸(여), 갈색 긴머리
 'X':dict(g='m',hc='70,48,32',paint={'brow':{'col':[52,38,28]}}),   # 새 얼굴 후보 기준 몸(남), 짙은 갈색 머리(제이미 머리 모양)
 'L':dict(g='m',hairs={'A':'220','B':'936','C':'short03'},hc='30,28,28',base={'macrodetails/universal-male-young-averagemuscle-averageweight':.7,'macrodetails/universal-male-young-averagemuscle-minweight':.3,'macrodetails/height/male-young-averagemuscle-averageweight-maxheight':.2,'head/head-scale-horiz-decr':.1,'nose/nose-scale-vert-incr':.1,'chin/chin-prominent-incr':.2},paint={'brow':{'thick':.09,'flat':.3,'col':[30,26,24]}})}   # 검은 머리, 보통 체격 사진부
for s in sys.argv[3:]:   # 'I'는 후보 A~C 모두, 'IB'처럼 쓰면 그 후보 하나만
    s,only=s[0],s[1:]
    for f,(desc,race,skin,stint,tg,brow,*gt) in (FACE3 if s in 'WX' else FACE2 if s in 'IJKL' else FACE).items():
        if gt:   # 새 후보는 차이가 잘 보이게 키움(여 2배·남 1.5배, 여는 rachel 얼굴값이 강해 차이가 묻힘)
            m=1.5 if ST[s]['g']=='f' and ST[s].get('clean') else 2 if ST[s]['g']=='f' else 1.5; tg={**tg}; [tg.__setitem__(k,tg.get(k,0)+v) for k,v in gt[0 if ST[s]['g']=='f' else 1].items()]; tg={k:min(.9,v*m) for k,v in tg.items()}
        if only and f not in only: continue
        out=f'{O}/{s}{f}'; os.makedirs(out,exist_ok=True)
        base=json.load(open(f'{MH}/rachel/rachel.json' if ST[s]['g']=='f' else f'{MH}/theo/theo.json'))
        if ST[s].get('clean'):   # 기준 얼굴값(rachel 얼굴)을 빼고 몸만 남김(2026-12-16 학생들6 사용자 선택: 여학생 얼굴 처음부터)
            for k in [k for k in base['targets'] if k.split('/')[0] in ('head','chin','cheek','nose','mouth','eyes','eyebrows','forehead')]: del base['targets'][k]
        for k,v in ST[s].get('base',{}).items(): base['targets'][k]=v if k.startswith('macro') else base['targets'].get(k,0)+v
        g='female' if ST[s]['g']=='f' else 'male'
        for k in [k for k in base['targets'] if re.match(r'macrodetails/(african|asian|caucasian)-',k)]: del base['targets'][k]
        for r,w in race.items(): base['targets'][f'macrodetails/{r}-{g}-young']=w
        for k,v in tg.items(): base['targets'][k]=base['targets'].get(k,0)+v
        for k,v in ST[s].get('paint',{}).items(): base['paint'].setdefault(k,{}).update(v)
        if base.get('paint') is not None: base['paint'].setdefault('brow',{}).update(brow)   # 눈썹 모양은 후보, 색은 학생
        jp=f'{out}.json'; json.dump(base,open(jp,'w'))
        e=dict(os.environ); e.update(SKINSRC=SKIN[(skin,ST[s]['g'])])
        if ST[s]['g']=='f':
            hr=ST[s].get('hairs',{}).get(f,ST[s].get('hair')); e.update(HAIR=hr,HAIRTINT=ST[s]['hc'],SKINTINT=','.join(str(round(float(x)*float(y),3)) for x,y in zip(ST[s]['sk'].split(','),stint.split(','))),WAVE=ST[s].get('wave','0.12') if hr=='2893' else '0',HAIRGRAY='1' if ST[s].get('gray') else '')
            subprocess.run(['bash',f'{MH}/rachel/make_rachel.sh',R,out,jp],env=e,check=True,stdout=subprocess.DEVNULL); model='rachel.json'
        else:
            e.update(HAIRRGB=ST[s]['hc'],SKINTINT=stint)
            mh=ST[s].get('hairs',{}).get(f)
            if mh and mh!='2809':   # 다른 머리: 그림 만들기·부품 바꾸기, 앞머리 정리(2809용)는 끔
                e.update(MHAIR=mh,FR_K='0',SD_K='0'); hd=('hair/'+mh) if os.path.isdir(f'{R}/sys/hair/{mh}') else 'comm/h'+mh
                [p.update(dir=hd,tex=f'hair_h{mh}.png') for p in base['parts'] if p['name']=='hair']; json.dump(base,open(jp,'w'))
            subprocess.run(['bash',f'{MH}/theo/make_face.sh',R,jp,out],env=e,check=True,stdout=subprocess.DEVNULL); model='theo_p.json'
        e.update(VW='540',VH='675',MHDIR=out,MODEL=model)
        subprocess.run(['python3',f'{MH}/gallery/run.py',f'{MH}/theo/face_shots.json',f'{out}/f'],env=e,check=True,stdout=subprocess.DEVNULL)
        print(s,f,desc,flush=True)
