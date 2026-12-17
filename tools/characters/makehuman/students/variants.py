# 학생 조연 변형 목록 만들기(2026-12-15 학생들1): python3 students/variants.py → chars/students.json
# 확정한 학생 기본 모델(chars/student_a~d, 새로 확정하면 BASES에 추가)마다 머리색·피부색·눈색·안경·키·몸 굵기(근육)를 달리한 변형 N명.
# 실행 중에 새 모델을 빌드하지 않는다. 엔진이 기본 모델 하나를 불러와 재질 색(곱하기)과 크기만 바꿔 복제한다(가볍게).
import json,random,os
BASES={'student_a':'f','student_b':'m','student_c':'f','student_d':'m','student_e':'f','student_f':'m','student_g':'f','student_h':'m','student_i':'f','student_j':'m','student_k':'f','student_l':'m','student_m':'f','student_n':'f','student_o':'f','student_p':'m','student_q':'m','student_r':'m'}   # 확정할 때마다 여기에 추가 → 변형이 자동으로 늘어난다
ORIG={'student_m':('갈색',[.62,.5,.42]),'student_n':('갈색',[.62,.5,.42]),'student_o':('갈색',[.62,.5,.42]),'student_p':('갈색',[.62,.5,.42]),'student_q':('갈색',[.62,.5,.42]),'student_r':('갈색',[.62,.5,.42]),'student_e':('갈색',[.62,.5,.42]),'student_f':('검정',[.3,.28,.28]),'student_g':('은발',[.9,.92,.96]),'student_h':('금발',[1,1,1]),'student_i':('검정',[.3,.28,.28]),'student_j':('갈색',[.62,.5,.42]),'student_k':('밤색',[.55,.38,.32]),'student_l':('검정',[.3,.28,.28])}   # 학생 E~H(2026-12-16) 명단 머리색
PER=6   # 기본 모델 하나당 변형 수
HAIR=[('금발',[1,1,1]),('갈색',[.62,.5,.42]),('검정',[.3,.28,.28]),('적갈색',[.95,.55,.4]),('밤색',[.55,.38,.32]),('회금발',[.85,.82,.78])]   # 원래 그림 색에 곱하는 값(기본 머리색 기준이라 모델마다 결과가 다르니 사진으로 확인)
SKIN=[[1,1,1],[.93,.86,.8],[.8,.69,.6],[.58,.5,.46],[1.03,.97,.94],[.68,.6,.55]]   # 2026-12-15 안어색개선: 어두운 피부가 주황빛이라 붉은 기를 줄임
EYE=['파랑','갈색','초록','회색','연갈색']
GLASS=[None,None,'g427','g153','g158','g928','g1233','g3334']   # 2026-12-16 자료실 안경 6가지(사용자 선택 A·H·I·J·L·R, chars/glasses). 예전 round·square도 엔진에서 그대로 됨
NOGLASS=True   # 2026-12-16 학생들5 사용자 "안경제거": 안경을 모두 뺌(뽑기는 그대로 해서 다른 값 순서 유지). 다시 쓰려면 False
PROPS=[   # 2026-12-17 학생들6 사용자 "농구공삭제": ball 2가지 뺌(엔진 stuProp의 ball은 남겨 둠)
 dict(k='scarf',c='#3e0d14'),dict(k='scarf',c='#7a5432'),dict(k='scarf',c='#101838',c2='#bdb8ae'),dict(k='scarf',c='#55575c',c2='#3e0d14'),
 dict(k='phones',c='#0c0c0e',c2='#18181b'),dict(k='phones',c='#c9c8c2',c2='#6a6a70'),dict(k='phones',c='#c48090',c2='#e8e0e0'),dict(k='phones',c='#7a1016',c2='#0c0c0e'),
 dict(k='phone',c='#0c0c0e'),dict(k='phone',c='#d8d8d2'),dict(k='phone',c='#c46a84')]   # 소품 후보 전부(2026-12-16 학생들4 사용자: "악세서리는 전부 다 다양하게 랜덤으로"). 엔진 stuProp
HAIRS={'m':'afro01 short01 short02 short03 short04 220 2477 2809 2892 936'.split(),'f':'afro01 bob02 braid01 ponytail01 short01 short02 short03 1334 1335 1336 1337 1673 1677 1681 1685 1689 176 220 2477 2808 2810 2892 2893 3694 936'.split()}   # 3542는 2026-12-16 학생들5 사용자가 뺌(무거움)   # 머리 모양 후보(2026-12-16 사용자 선택 남 10·여 26). 조각: chars/stuhair/<f|m>_<머리>(students/hairpiece.py)
HR=random.Random(1217)   # 머리 모양도 따로 뽑음(다른 값 순서 유지). 첫 변형(_0)은 명단 머리 그대로
PR=random.Random(1216)   # 소품은 따로 뽑아 다른 값(머리색 등)의 무작위 순서를 바꾸지 않는다
random.seed(1215)
out=[]
for b,g in BASES.items():
    for i in range(PER):
        hn,hc=random.choice(HAIR)
        if i==0 and b in ORIG: hn,hc=ORIG[b]   # 첫 변형은 명단 설명의 머리색(뒤 변형의 무작위 순서는 그대로)
        out.append(dict(id=f'{b}_{i}',base=b,sex=g,hair=hn,hairMul=hc,skinMul=random.choice(SKIN),eye=random.choice(EYE),
            glasses=(random.choice(GLASS),None)[NOGLASS],prop=PR.choice(PROPS),hairId=None if i==0 else g+'_'+HR.choice(HAIRS[g]),height=round(random.uniform(.94,1.06),3),width=round(random.uniform(.92,1.14),3)))   # width: 몸 가로 크기(마름~근육), height: 키
out=[out[b*PER+i] for i in range(PER) for b in range(len(BASES))]   # 학교는 앞에서부터 뽑으므로 학생 A~H가 번갈아 오게(2026-12-16)
json.dump(dict(note='학생 조연 변형(2026-12-15). 엔진 연결은 docs/students.md',variants=out),open(os.path.join(os.path.dirname(__file__),'../../../../chars/students.json'),'w'),ensure_ascii=False,indent=1)
print(len(out),'명')
