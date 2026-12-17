// /csat/ 수능 영어 등급 예측 계산을 모의로 돌려 보는 도구(2026-12-17). 쓰는 법: node tools/leveltest/csat_sim.js
// csat/index.html과 같은 계산: 수능 수준 모음 3개(골드 8·골드 10·플래티넘)에서 10문제, 답 10개 전체로 확률 계산, 결과는 가능성 높은 이웃 두 등급(5등급 아래는 한 칸으로 묶음).
// 가정(확인된 값 아님): 문제 단계가 실력보다 높을수록 아는 비율이 줄고(로지스틱, 기울기 S), 모르면 3개 중 찍음. 단계→점수 표 SC도 정한 값.
const SC=[0,18,22,26,30,34,38,42,46,50,54,58,62,66,70,74,78,82,85,88,91,93,95,96,97,98,99,100,100];
const CEN=e=>e<=14?13.5:e<=16?15.5:18.5,TH=[];for(let t=1;t<=28;t+=.5)TH.push(t);
const cl=x=>Math.max(1,Math.min(28,x)),g=s=>Math.max(1,Math.min(9,10-Math.floor(s/10)));
const sc=t=>{t=cl(t);const lo=Math.floor(t),hi=Math.min(28,lo+1);return SC[lo]+(SC[hi]-SC[lo])*(t-lo)};
function once(a,S){let P=TH.map(()=>1);const mean=()=>{let s=0,w=0;TH.forEach((t,i)=>{s+=t*P[i];w+=P[i]});return s/w};
  for(let q=0;q<10;q++){const d=CEN(Math.round(mean())),kn=1/(1+Math.exp((d-a)/S)),ok=Math.random()<kn+(1-kn)/3;
    P=P.map((p,i)=>{const k=1/(1+Math.exp((d-TH[i])/2)),pc=k+(1-k)/3;return p*(ok?pc:1-pc)})}
  const tot=P.reduce((x,y)=>x+y,0),m=[0,0,0,0,0,0];TH.forEach((t,i)=>{m[Math.min(5,g(sc(t)))]+=P[i]/tot});   // 5 = 5등급 아래 전부
  if(m[1]>=.7)return[1,1];if(m[5]>=.7)return[5,5];let b=1,bv=-1;for(let k=1;k<5;k++)if(m[k]+m[k+1]>bv){bv=m[k]+m[k+1];b=k}return[b,b+1]}
const NM=r=>r[1]===5?r[0]+'등급 이하':r[0]===r[1]?r[0]+'등급':r[0]+'~'+r[1]+'등급';
for(const S of [2,3]){console.log('== 가정 기울기',S);let N=0,H=0,W=0;
  for(const a of [2,5,8,11,13,15,17,19,21,24,27]){const n=5000,cnt={};let hit=0,wid=0;const gt=Math.min(5,g(SC[a]));
    for(let i=0;i<n;i++){const r=once(a,S);if(gt>=r[0]&&gt<=r[1])hit++;wid+=r[1]-r[0]+1;const k=NM(r);cnt[k]=(cnt[k]||0)+1}
    N+=n;H+=hit;W+=wid;const top=Object.entries(cnt).sort((x,y)=>y[1]-x[1]).slice(0,3).map(x=>x[0]+' '+Math.round(x[1]/n*100)+'%').join(', ');
    console.log('실제',g(SC[a])+'등급(단계',a+')','포함',Math.round(hit/n*100)+'%','너비',(wid/n).toFixed(1),'| 자주 나오는 결과:',top)}
  console.log('전체 포함',Math.round(H/N*100)+'%','평균 너비',(W/N).toFixed(1),'칸')}
