# 학생 조연 변형 목록 만들기(2026-12-15 학생들1): python3 students/variants.py → chars/students.json
# 확정한 학생 기본 모델(chars/student_a~d, 새로 확정하면 BASES에 추가)마다 머리색·피부색·눈색·안경·키·몸 굵기(근육)를 달리한 변형 N명.
# 실행 중에 새 모델을 빌드하지 않는다. 엔진이 기본 모델 하나를 불러와 재질 색(곱하기)과 크기만 바꿔 복제한다(가볍게).
import json,random,os
BASES={'student_a':'f','student_b':'m','student_c':'f','student_d':'m'}   # 확정할 때마다 여기에 추가 → 변형이 자동으로 늘어난다
PER=6   # 기본 모델 하나당 변형 수
HAIR=[('금발',[1,1,1]),('갈색',[.62,.5,.42]),('검정',[.3,.28,.28]),('적갈색',[.95,.55,.4]),('밤색',[.55,.38,.32]),('회금발',[.85,.82,.78])]   # 원래 그림 색에 곱하는 값(기본 머리색 기준이라 모델마다 결과가 다르니 사진으로 확인)
SKIN=[[1,1,1],[.93,.86,.8],[.8,.69,.6],[.58,.5,.46],[1.03,.97,.94],[.68,.6,.55]]   # 2026-12-15 안어색개선: 어두운 피부가 주황빛이라 붉은 기를 줄임
EYE=['파랑','갈색','초록','회색','연갈색']
GLASS=[None,None,'round','square']
random.seed(1215)
out=[]
for b,g in BASES.items():
    for i in range(PER):
        hn,hc=random.choice(HAIR)
        out.append(dict(id=f'{b}_{i}',base=b,sex=g,hair=hn,hairMul=hc,skinMul=random.choice(SKIN),eye=random.choice(EYE),
            glasses=random.choice(GLASS),height=round(random.uniform(.94,1.06),3),width=round(random.uniform(.92,1.14),3)))   # width: 몸 가로 크기(마름~근육), height: 키
json.dump(dict(note='학생 조연 변형(2026-12-15). 엔진 연결은 docs/students.md',variants=out),open(os.path.join(os.path.dirname(__file__),'../../../../chars/students.json'),'w'),ensure_ascii=False,indent=1)
print(len(out),'명')
