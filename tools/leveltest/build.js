/* 교무실 K 레벨 테스트 질문 모음(2026-12-17 ET4, 사용자: 한 번에 6문제, 수준마다 100개) → school/leveltest.js
   원본: tools/leveltest/lv{1,2,4,6,8,10}.json [{q,ko,a,w:[{t,re,ko},{t,re,ko}]}]
   사용: node tools/leveltest/build.js  (만든 뒤 index.html의 school/leveltest.js?v= 번호를 1 올림) */
const fs=require('fs'),path=require('path'),D=__dirname,out={};
for(const l of [1,2,4,6,8,10]){const a=JSON.parse(fs.readFileSync(path.join(D,'lv'+l+'.json'),'utf8'));
  const seen=new Set();out[l]=a.filter(x=>{const k=x.q.trim().toLowerCase();if(seen.has(k))return false;seen.add(k);return true})
    .map(x=>[x.q,x.ko,x.a,...x.w.map(w=>[w.t,w.re,w.ko])]);console.log('수준',l,out[l].length)}
fs.writeFileSync(path.join(D,'../../school/leveltest.js'),'/* 교무실 K 레벨 테스트 질문(만든 파일: node tools/leveltest/build.js). 수준별 [질문, 번역, 정답, [틀린답, K반응, 번역]×2] */\nwindow.KTEST='+JSON.stringify(out)+';\n');
/* 승급전 에메랄드(대학생 단어)·다이아몬드(관용 표현) 자료(2026-12-17 ET4) → vocab/promo.js. 만든 뒤 index.html vocab/promo.js?v= 1 올림 */
{const P={};for(const k of ['emerald','diamond']){const f=path.join(D,'promo_'+k+'.json');if(fs.existsSync(f)){P[k]=JSON.parse(fs.readFileSync(f,'utf8'));console.log('승급전',k,P[k].length)}}
 if(Object.keys(P).length)fs.writeFileSync(path.join(D,'../../vocab/promo.js'),'/* 승급전 자료(만든 파일: node tools/leveltest/build.js). emerald=대학생 단어, diamond=관용 표현 [영어, 한국어 뜻] */\nwindow.PROMO_WORDS='+JSON.stringify(P)+';\n')}
/* /leveltest/ 6번째 수능 대화 문제(2026-12-17 ET4): suneung.json → leveltest/extra.js(window.KTEST2.suneung). plat·emerald·diamond.json은 나중 승급전용으로 둠(페이지에 안 넣음). 만든 뒤 leveltest/index.html extra.js?v= 1 올림 */
{const E={};for(const k of ['suneung']){const f=path.join(D,k+'.json');if(fs.existsSync(f)){E[k]=JSON.parse(fs.readFileSync(f,'utf8')).map(x=>[x.q,x.ko,x.a,...x.w.map(w=>[w.t,w.re,w.ko])]);console.log('위 티어',k,E[k].length)}}
 if(Object.keys(E).length)fs.writeFileSync(path.join(D,'../../leveltest/extra.js'),'/* /leveltest/ 수능 대화 문제(만든 파일: node tools/leveltest/build.js) */\nwindow.KTEST2='+JSON.stringify(E)+';\n')}
/* /csat/ 수능 영어 등급 예측 전용 플래티넘 문제(2026-12-17 수능영어시험테스트, 사용자 선택: /leveltest/가 바뀌어도 안 깨지게 따로 둠): plat.json → csat/questions.js(window.CSATQ.plat). 만든 뒤 csat/index.html questions.js?v= 1 올림 */
{const f=path.join(D,'plat.json');if(fs.existsSync(f)){const Q={plat:JSON.parse(fs.readFileSync(f,'utf8')).map(x=>[x.q,x.ko,x.a,...x.w.map(w=>[w.t,w.re,w.ko])])};console.log('csat plat',Q.plat.length)
 fs.writeFileSync(path.join(D,'../../csat/questions.js'),'/* /csat/ 플래티넘 대화 문제(만든 파일: node tools/leveltest/build.js) */\nwindow.CSATQ='+JSON.stringify(Q)+';\n')}}
