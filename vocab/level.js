/* 영어 레벨(1~10): 플레이어 정보 뒤 미니테스트(15문제)로 처음 레벨을 정하고, 진행하며 오른다(2026-12-15 사용자 요청).
   단어 → 레벨: 난이도1(기본)=레벨1~4, 난이도2(중급)=5~7, 난이도3(수능)=8~10. 같은 난이도 안에서는 짧은 단어가 쉬운 레벨(길이·가나다 순으로 균등 분할).
   저장: localStorage 'ns-level' {level, xp}. 레벨 오르는 방식(퀴즈 정답 누적 등)은 사용자와 추후 논의 — 지금은 LEVEL.answer(맞음여부)만 xp를 쌓고 레벨업 함수 뼈대만 있다 */
(function(){
  var W=window.WORDS||[],K='ns-level',BANDS={1:[1,4],2:[5,7],3:[8,10]},LV={},BYL={};
  [1,2,3].forEach(function(d){
    var a=W.filter(function(w){return w[2]===d}).sort(function(x,y){return x[0].length-y[0].length||(x[0]<y[0]?-1:1)}),lo=BANDS[d][0],n=BANDS[d][1]-lo+1;
    a.forEach(function(w,i){var l=lo+Math.floor(i*n/a.length);LV[w[0]]=l;(BYL[l]=BYL[l]||[]).push(w)})});
  var me=null;try{me=JSON.parse(localStorage.getItem(K)||'null')}catch(e){}
  if(me&&!(me.level>=1&&me.level<=10))me=null;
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
    function intro(){el.innerHTML='<div class="box"><h2>Quick English check</h2><p>15 short questions · about 2 minutes<br>Pick the Korean meaning of each word.<br>It sets your starting level (1–10).</p><button class="go" id="lvGo">Start</button></div>';
      el.querySelector('#lvGo').onclick=ask}
    function ask(){
      if(i>=qs.length){var lv=score(res);me={level:lv,xp:0};save();
        el.innerHTML='<div class="box"><h2>Your level</h2><div class="big">Lv. '+lv+'</div><p>You can move up as you play.</p><button class="go" id="lvOk">Continue</button></div>';
        el.querySelector('#lvOk').onclick=function(){end();done&&done()};return}
      var q=qs[i];
      el.innerHTML='<div class="box"><div class="bar"><i style="width:'+(i/qs.length*100)+'%"></i></div><p>'+(i+1)+' / '+qs.length+'</p><div class="w"></div></div>';
      el.querySelector('.w').textContent=q.word;
      q.options.forEach(function(o){var b=document.createElement('button');b.type='button';b.textContent=o;
        b.onclick=function(){res.push({level:q.level,ok:o===q.answer});i++;ask()};el.querySelector('.box').appendChild(b)})}
    intro()}
  var XP={pick1:3,pick2:1,say1:4,say2:2,tap:0,tr:-1},NEED=function(l){return 20+l*5};
  window.LEVEL={
    get:function(){return me?me.level:0},has:function(){return !!me},
    levelOf:function(word){return LV[String(word).toLowerCase()]||0},
    makeTest:makeTest,score:score,
    /* 플레이어 정보 뒤에 부른다. 레벨이 있으면 바로 done, 없으면 미니테스트를 거친 뒤 done */
    ensure:function(done){done&&done()},   // 2026-12-15 ET2: 15문제 시험 대신 첫 교무실 대화(school/missions.js 'office')에서 LEVEL.place로 정한다. 예전 시험은 LEVEL.test(done)
    test:function(done){run(done)},
    /* 교무실 대화 결과 [{level,ok(처음에 맞힘)}] → 처음 레벨. 레벨이 이미 있으면 그대로 */
    place:function(res){if(me||!res||!res.length)return;me={level:score(res),xp:0};save()},
    /* 추후: 정답이 쌓이면 레벨 상승(논의 후 정함). 지금은 xp만 쌓는다 */
    answer:function(ok){LEVEL.gain(ok?'pick1':'none')},
    /* 경험치(2026-12-15 ET2 사용자 결정: 대화 성공이 많고 번역보기를 적게 누를수록 오르고, 일정 수치가 되면 레벨업). 화면에 숫자는 안 보임
       pick1 대답 고르기 처음에 맞힘 +3, pick2 다시 골라 맞힘 +1, say1 마이크로 처음에 맞게 말함 +4, say2 다시 말해 맞힘 +2, tap 말 대신 문장 누름 +0, tr 번역보기 누름 -1(그 레벨 0 아래로는 안 감)
       레벨업 기준 NEED(레벨) = 20 + 레벨×5. 오르면 window에 'ns-levelup' 이벤트(detail: 새 레벨) */
    XP:XP,need:NEED,
    gain:function(kind){if(!me)return;var v=XP[kind]||0;me.n=me.n||{};me.n[kind]=(me.n[kind]||0)+1;me.xp=Math.max(0,(me.xp||0)+v);
      var up=0;while(me.level<10&&me.xp>=NEED(me.level)){me.xp-=NEED(me.level);me.level++;up=1}if(me.level>=10)me.xp=Math.min(me.xp,NEED(10));
      save();if(up)try{window.dispatchEvent(new CustomEvent('ns-levelup',{detail:me.level}))}catch(e){}},
    reset:function(){me=null;try{localStorage.removeItem(K)}catch(e){}}}
})();
