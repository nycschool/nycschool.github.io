/* 영어 레벨(1~10): 플레이어 정보 뒤 미니테스트(15문제)로 처음 레벨을 정하고, 진행하며 오른다(2026-12-15 사용자 요청).
   단어 → 레벨: 난이도1(기본)=레벨1~4, 난이도2(중급)=5~7, 난이도3(수능)=8~10. 같은 난이도 안에서는 짧은 단어가 쉬운 레벨(길이·가나다 순으로 균등 분할).
   저장: localStorage 'ns-level' {level, xp}. 레벨 오르는 방식(퀴즈 정답 누적 등)은 사용자와 추후 논의 — 지금은 LEVEL.answer(맞음여부)만 xp를 쌓고 레벨업 함수 뼈대만 있다 */
(function(){
  var W=window.WORDS||[],K='ns-level',BANDS={1:[1,4],2:[5,7],3:[8,10]},LV={},BYL={};
  [1,2,3].forEach(function(d){
    var a=W.filter(function(w){return w[2]===d}).sort(function(x,y){return x[0].length-y[0].length||(x[0]<y[0]?-1:1)}),lo=BANDS[d][0],n=BANDS[d][1]-lo+1;
    a.forEach(function(w,i){var l=lo+Math.floor(i*n/a.length);LV[w[0]]=l;(BYL[l]=BYL[l]||[]).push(w)})});
  var me=null;try{me=JSON.parse(localStorage.getItem(K)||'null')}catch(e){}
  /* 31단계(2026-12-16 PD3, docs/decisions.md '게임 목표'): 1~28 = 7티어(아이언·브론즈·실버·골드·플래티넘·에메랄드·다이아몬드)×4단계(IV→I), 29~31 = S1~S3(순위로 엶, 서버는 추후).
     저장 {step, xp(0~100), promo(승급전 대기), n}. 예전 {level 1~10} 저장은 step으로 바꾼다. 단어 레벨(1~10)은 step에서 계산(wordLv) */
  var TN=['IRON','BRONZE','SILVER','GOLD','PLATINUM','EMERALD','DIAMOND'],TC=['#8a8f98','#c07a3e','#c9d0da','#e0b94a','#4fd1c5','#34c77b','#6fa8ff'],SC=['#a46bff','#ee4fa0','#ff6a3c'],RM=['IV','III','II','I'];
  function wordLv(st){return st>=28?10:Math.max(1,Math.min(10,Math.ceil(st*10/28)))}
  var DEF=8;   // 기본 레벨 BRONZE I(2026-12-16 dev1 사용자 선택): 아직 레벨이 정해지지 않았을 때 보여 주는 값. has()는 그대로 false(교무실 테스트는 그대로 함)
  function info(st){st=st||(me?me.step:DEF);if(!st)return null;
    if(st>=29)return{step:st,name:'S'+(st-28),div:'',color:SC[st-29],S:true,wl:10,tier:7+st-28,promo:false};
    var t=Math.ceil(st/4)-1;return{step:st,name:TN[t],div:RM[(st-1)%4],color:TC[t],S:false,wl:wordLv(st),tier:t,promo:!!(me&&me.step===st&&me.promo)}}
  if(me&&!me.step&&me.level>=1&&me.level<=10)me={step:Math.min(17,1+Math.round((me.level-1)*2.8)),xp:me.xp||0,n:me.n};
  if(me&&!(me.step>=1&&me.step<=31))me=null;
  function save(){try{localStorage.setItem(K,JSON.stringify(me))}catch(e){}}
  function pick(a,n){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.random()*(i+1)|0,t=a[i];a[i]=a[j];a[j]=t}return a.slice(0,n)}
  /* 15문제: 레벨 1~10에서 1개씩 + 레벨 2·4·6·8·10에서 1개 더. 보기는 같은 난이도 단어 뜻 3개를 섞는다 */
  function makeTest(){
    var lv=[1,2,3,4,5,6,7,8,9,10,2,4,6,8,10],used={},qs=[];
    lv.forEach(function(l){
      var w=pick(BYL[l].filter(function(x){return !used[x[0]]}),1)[0];used[w[0]]=1;
      var pool=W.filter(function(x){return x[2]===w[2]&&x[1]!==w[1]}),opts=pick(pool,3).map(function(x){return x[1]});
      opts.push(w[1]);qs.push({word:w[0],level:l,answer:w[1],options:pick(opts,4)})});
    return qs.sort(function(a,b){return a.level-b.level})}
  /* 결과 → 레벨: 낮은 레벨 문제부터 쌓은 정답률이 60% 이상인 가장 높은 레벨(찍기로 오르지 않게 보수적으로) */
  function score(res){
    var best=1,n=0,ok=0;
    res.slice().sort(function(a,b){return a.level-b.level}).forEach(function(r,i,arr){n++;if(r.ok)ok++;
      var last=i===arr.length-1||arr[i+1].level!==r.level;if(last&&ok/n>=.6)best=r.level});
    return best}
  var CSS='#lvT{position:fixed;inset:0;z-index:60;background:#0c0618;color:#fff;font-family:system-ui,sans-serif;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:20px;text-align:center}'+
   '#lvT .box{width:100%;max-width:420px}#lvT h2{margin:0 0 6px;font-size:22px}#lvT p{margin:0 0 16px;opacity:.75;font-size:14px}'+
   '#lvT .bar{height:6px;border-radius:3px;background:rgba(255,255,255,.15);margin-bottom:22px;overflow:hidden}#lvT .bar i{display:block;height:100%;background:#7aa2ff;width:0;transition:width .2s}'+
   '#lvT .w{font-size:34px;font-weight:800;margin:6px 0 22px;letter-spacing:.5px}'+
   '#lvT button{display:block;width:100%;margin:0 0 10px;padding:14px;border-radius:12px;border:1px solid rgba(255,255,255,.18);background:rgba(255,255,255,.07);color:#fff;font-size:17px;cursor:pointer}'+
   '#lvT button:active{background:rgba(122,162,255,.35)}#lvT .go{background:#2f5bd6;border-color:#2f5bd6;font-weight:700;margin-top:10px}#lvT .big{font-size:64px;font-weight:800;margin:10px 0}';
  function run(done){
    var st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);
    var el=document.createElement('div');el.id='lvT';document.body.appendChild(el);
    var qs=makeTest(),i=0,res=[];
    function end(){document.head.removeChild(st);document.body.removeChild(el)}
    function intro(){el.innerHTML='<div class="box"><h2>Quick English check</h2><p>15 short questions · about 2 minutes<br>Pick the Korean meaning of each word.<br>It sets your starting level.</p><button class="go" id="lvGo">Start</button></div>';
      el.querySelector('#lvGo').onclick=ask}
    function ask(){
      if(i>=qs.length){var lv=score(res);me={step:startStep(lv),xp:0};save();
        el.innerHTML='<div class="box"><h2>Your level</h2><div class="big">'+LEVEL.name()+'</div><p>You can move up as you play.</p><button class="go" id="lvOk">Continue</button></div>';
        el.querySelector('#lvOk').onclick=function(){end();done&&done()};return}
      var q=qs[i];
      el.innerHTML='<div class="box"><div class="bar"><i style="width:'+(i/qs.length*100)+'%"></i></div><p>'+(i+1)+' / '+qs.length+'</p><div class="w"></div></div>';
      el.querySelector('.w').textContent=q.word;
      q.options.forEach(function(o){var b=document.createElement('button');b.type='button';b.textContent=o;
        b.onclick=function(){res.push({level:q.level,ok:o===q.answer});i++;ask()};el.querySelector('.box').appendChild(b)})}
    intro()}
  var START={1:1,2:3,3:4,4:6,5:8,6:11,7:12,8:13,9:13,10:13};   // 처음 배치 표(2026-12-17 ET4 사용자 선택 1: 낮게 시작). 교무실 테스트 수준 1 IRON IV·2 IRON II·4 BRONZE III·6 SILVER II·8·10 GOLD IV. 3·5·7·9는 예전 15문제 시험용 중간값
  /* 처음 배치 16단계(2026-12-17 ET4 사용자 선택 3): IRON IV(1)~GOLD I(16). 맞힌 문제 수준을 더하되(1+2+4+6+8+10=31점), 더 쉬운 문제를 하나라도 틀렸으면 그 문제는 절반만. 점수를 문턱 표로 16단계에 나눔 */
  function placeStep(res,top){var a=(res||[]).filter(function(r){return r&&r.level}).slice().sort(function(x,y){return x.level-y.level}),miss=false,sc=0;
    a.forEach(function(r){if(r.ok)sc+=miss?r.level/2:r.level;else miss=true});
    var T=top===20?[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,18,21,31]:[0,1,3,4,5,6,7,8,9,10,11,12,13,15,18,31],st=0;   /* top 20: /leveltest/ 페이지는 PLATINUM I까지(2026-12-17 사용자), 나올 수 있는 점수 20가지를 한 단계씩 */T.forEach(function(t){if(sc>=t)st++});return Math.max(1,st)}   // 점수 → 단계 문턱(나올 수 있는 점수 0~16·18·21·31을 16단계에 고르게, 한 번 틀리면 절반이라 높은 점수가 드묾)
  function startStep(wl){return START[Math.max(1,Math.min(10,wl|0))]||1}
  /* 점수(100점이면 한 단계): 같은 티어 안은 자동 승급, 티어가 바뀌는 단계(4·8·…·28)는 승급전. 값은 시험하며 조정 */
  var XP={pick1:15,pick2:5,say1:20,say2:10,tap:0,tr:-5,mission:30},NEED=function(){return 100};
  function ev(n){try{window.dispatchEvent(new CustomEvent(n,{detail:info()}))}catch(e){}}
  window.LEVEL={
    get:function(){return me?wordLv(me.step):0},step:function(){return me?me.step:0},info:info,_xp:function(){return me?me.xp||0:0},_promo:function(){return !!(me&&me.promo)},name:function(){var i=info();return i?i.name+(i.div?' '+i.div:''):''},TIERS:{names:TN,colors:TC,s:SC,romans:RM},has:function(){return !!me},
    levelOf:function(word){return LV[String(word).toLowerCase()]||0},
    makeTest:makeTest,score:score,startStep:startStep,
    /* 플레이어 정보 뒤에 부른다. 레벨이 있으면 바로 done, 없으면 미니테스트를 거친 뒤 done */
    ensure:function(done){done&&done()},   // 2026-12-15 ET2: 15문제 시험 대신 첫 교무실 대화(school/missions.js 'office')에서 LEVEL.place로 정한다. 예전 시험은 LEVEL.test(done)
    test:function(done){run(done)},
    /* 교무실 대화 결과 [{level,ok(처음에 맞힘)}] → 처음 레벨. 레벨이 이미 있으면 그대로 */
    place:function(res){if(me||!res||!res.length)return;me={step:placeStep(res),xp:0};save()},placeStep:placeStep,
    /* 추후: 정답이 쌓이면 레벨 상승(논의 후 정함). 지금은 xp만 쌓는다 */
    answer:function(ok){LEVEL.gain(ok?'pick1':'none')},
    /* 경험치(2026-12-15 ET2 사용자 결정: 대화 성공이 많고 번역보기를 적게 누를수록 오르고, 일정 수치가 되면 레벨업). 화면에 숫자는 안 보임
       pick1 대답 고르기 처음에 맞힘 +3, pick2 다시 골라 맞힘 +1, say1 마이크로 처음에 맞게 말함 +4, say2 다시 말해 맞힘 +2, tap 말 대신 문장 누름 +0, tr 번역보기 누름 -1(그 레벨 0 아래로는 안 감)
       레벨업 기준 NEED(레벨) = 20 + 레벨×5. 오르면 window에 'ns-levelup' 이벤트(detail: 새 레벨) */
    XP:XP,need:NEED,
    gain:function(kind){if(!me)return;var v=XP[kind]||0;me.n=me.n||{};me.n[kind]=(me.n[kind]||0)+1;
      if(me.step>=29||me.promo){save();return}   // S는 순위로(추후), 승급전 대기 중엔 점수를 더 쌓지 않음
      me.xp=Math.max(0,(me.xp||0)+v);
      if(me.xp>=100){if(me.step%4===0&&me.step<=28){me.xp=100;me.promo=true;save();ev('ns-promo')}else{me.xp-=100;me.step++;save();ev('ns-levelup')}}else save()},
    /* 승급전(티어가 바뀔 때만): 다음 단어 수준의 대답 고르기 3문제 중 처음에 2개 이상 맞히면 통과. 실패해도 강등 없이 다시 도전 */
    promoMatch:function(done){if(!me||!me.promo||!window.TALK||TALK.on){done&&done(false);return}
      /* 승급전 난이도(2026-12-17 ET4 사용자 기준): 아이언~플래티넘 = 고등학생(고교 단어 1~10을 오르는 티어에 맞춰 브론즈 3·실버 5·골드 7·플래티넘 9), 에메랄드 = 대학생(학술 단어), 다이아몬드 = 영어 잘하는 일반인(관용 표현). 자료 vocab/promo.js */
      var ns=Math.min(28,me.step+1),tt=Math.ceil(ns/4)-1,PW=window.PROMO_WORDS||{},src=tt>=6&&PW.diamond?PW.diamond:tt===5&&PW.emerald?PW.emerald:null,wl=Math.min(10,Math.ceil(ns/2)),
        pool=(src||BYL[wl]||W).slice(),all=src||W,qs=pick(pool,3),steps=[{npc:'Promotion match! Three quick questions. Ready?',ko:'승급전이에요! 빠른 질문 세 개. 준비됐나요?'}];
      qs.forEach(function(w){var wr=pick(all.filter(function(x){return x[1]!==w[1]}),2);
        steps.push({npc:'What does “'+w[0]+'” mean?',ko:'“'+w[0]+'”은(는) 무슨 뜻일까요?'});
        steps.push({pick:{lv:wl,opts:[{t:w[1],ok:true}].concat(wr.map(function(x){return{t:x[1],re:'Hmm, not quite. Try again!',ko:'음, 아니에요. 다시 해 봐요!'}}))}})});
      steps.push({npc:'Nice work!',ko:'잘했어요!'});
      TALK.open({who:'Promotion',sub:'승급전 · '+info().name+' '+info().div,face:'#c9a64a',hair:'#0d1533',tag:'PROMOTION',steps:steps},function(fin){
        if(!fin){done&&done(false);return}
        var ok=(TALK.picks||[]).filter(function(p){return p.ok}).length>=2;
        if(ok){me.step++;me.xp=0;me.promo=false;save();ev('ns-levelup')}else ev('ns-promofail');
        done&&done(ok)})},
    dev:function(step,xp,promo){me={step:step,xp:xp||0,promo:!!promo,n:{}};save()},
    reset:function(){me=null;try{localStorage.removeItem(K)}catch(e){}}}
})();
