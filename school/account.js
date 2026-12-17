/* 회원(2026-12-16 dev1, 사용자 결정): 이메일이 아이디. 로그인은 이메일 → 메일로 받은 숫자 4자리(보낼 때마다 랜덤).
   한 번 로그인하면 로그아웃할 때까지 이 기기(localStorage 'ns-auth')에 남는다.
   언제 묻나(사용자 선택 1): 처음엔 묻지 않고, 레벨이 정해진 직후(LEVEL.place) "저장하기" 창. "나중에" 가능 → 미션을 하나 끝내면 한 번 더 권함.
   이미 가입한 사람은 첫 화면 "이미 계정이 있어요 → 로그인"으로 들어와 저장 내용을 받고 바로 이어 한다.
   서버: tools/account/Code.gs(구글 시트 Apps Script), 주소 window.ACCOUNT_URL(stats-config.js). 비어 있으면 이 기능은 통째로 꺼진다.
   시험 훅: window.ACCOUNT (open('login'|'save'), state, logout()) */
(function(){
  var URL_=window.ACCOUNT_URL||'',AK='ns-auth',LK='ns-auth-later';
  var SYNC=['ca-player','ns-level','ca-fit','ns-lang'];   // 기기끼리 맞출 것. 소리·조작 같은 기기 설정은 뺌
  function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,v)}catch(e){return null}}
  function T(k){return window.TX?TX(k):k}
  var auth=null;try{auth=JSON.parse(ls(AK)||'null')}catch(e){}if(auth&&!(auth.email&&auth.token))auth=null;
  function snap(){var o={};SYNC.forEach(function(k){var v=ls(k);if(v!=null)o[k]=v});return o}
  function apply(d){if(!d)return;SYNC.forEach(function(k){if(k in d)ls(k,d[k])})}
  function api(a,o){o=o||{};o.a=a;return fetch(URL_,{method:'POST',headers:{'Content-Type':'text/plain'},body:JSON.stringify(o)}).then(function(r){return r.json()})}
  var dev=(function(){var u=navigator.userAgent;return (/iPhone|iPad/.test(u)?'iOS':/Android/.test(u)?'Android':/Windows/.test(u)?'Windows':/Mac/.test(u)?'Mac':'Other')+' '+(/CriOS|Chrome/.test(u)?'Chrome':/Safari/.test(u)?'Safari':/Firefox/.test(u)?'Firefox':'')})();

  /* ---------- 올리기: 바뀌면 30초마다, 화면을 떠날 때 ---------- */
  var last=JSON.stringify(snap());
  function push(beacon){if(!URL_||!auth)return;var d=snap(),s=JSON.stringify(d);if(s===last)return;last=s;
    var body=JSON.stringify({a:'save',email:auth.email,token:auth.token,data:d});
    if(beacon&&navigator.sendBeacon&&navigator.sendBeacon(URL_,new Blob([body],{type:'text/plain'})))return;
    fetch(URL_,{method:'POST',headers:{'Content-Type':'text/plain'},body:body}).then(function(r){return r.json()}).then(function(r){if(r&&r.err==='auth')drop()}).catch(function(){last=''})}
  if(URL_){setInterval(function(){push()},30000);addEventListener('pagehide',function(){push(true)});document.addEventListener('visibilitychange',function(){if(document.hidden)push(true)})}
  /* 다른 기기에서 그 사이 바뀌었으면 받아 오기(아직 출발 전일 때만, 한 번만 새로 고침) */
  if(URL_&&auth){api('load',{email:auth.email,token:auth.token}).then(function(r){
    if(r&&r.err==='auth'){drop();return}if(!r||!r.ok)return;
    if(!r.data){push();return}
    var s=JSON.stringify(r.data);if(s===last)return;
    var started=document.body.classList.contains('playing')||!!(document.getElementById('title')&&document.getElementById('title').hidden);
    if(started||sessionStorage.getItem('ns-auth-rl')){last='';push();return}
    apply(r.data);sessionStorage.setItem('ns-auth-rl','1');location.reload()}).catch(function(){})}
  function drop(){auth=null;ls(AK,null);paint()}   // 서버가 이 기기 표를 모르면(다른 데서 지움 등) 로그아웃 상태로

  /* ---------- 창 ---------- */
  var css='#acPanel{position:fixed;inset:0;z-index:70;display:flex;align-items:flex-end;justify-content:center;background:rgba(6,10,28,.45);font-family:var(--f-body,sans-serif)}#acPanel[hidden]{display:none}'
   +'#acPanel .ac{width:100%;max-width:520px;max-height:100%;overflow-y:auto;box-sizing:border-box;background:#0f1a40;border-top:2px solid #c9a64a;border-radius:24px 24px 0 0;padding:14px 22px calc(env(safe-area-inset-bottom,0px) + 26px);color:#fff;text-align:left;box-shadow:0 -10px 34px rgba(0,0,0,.45);animation:acUp .28s ease-out}@keyframes acUp{from{transform:translateY(100%)}}#acPanel .grab{width:44px;height:5px;border-radius:3px;background:#3a4a86;margin:0 auto 16px}#acPanel .lk{display:block;margin:10px auto 0;text-align:center}#acPanel .code{margin:4px 0}'
   +'#acPanel h3{margin:0 0 6px;font:800 22px system-ui,"Noto Sans KR",sans-serif;color:#fff}#acPanel .s{margin:0 0 18px;font-size:14px;color:#c9cfe6;line-height:1.45}'
   +'#acPanel input{width:100%;box-sizing:border-box;height:50px;border-radius:12px;border:1.5px solid #3a4a86;background:#0a1130;color:#fff;font-size:17px;padding:0 14px;outline:none}#acPanel input:focus{border-color:#c9a64a}'
   +'#acPanel .code{display:flex;gap:10px;justify-content:center}#acPanel .code input{width:58px;height:66px;padding:0;text-align:center;font:700 30px var(--f-num,monospace)}'
   +'#acPanel .go{width:100%;height:52px;margin-top:14px;border:0;border-radius:12px;background:#c9a64a;color:#0d1533;font:800 17px var(--f-body,sans-serif)}#acPanel .go:disabled{opacity:.5}'
   +'#acPanel .lk{margin-top:12px;background:none;border:0;color:#c9cfe6;font-size:14px;text-decoration:underline;padding:6px}#acPanel .err{min-height:18px;margin:10px 0 0;color:#ff8a8a;font-size:13px}#acPanel .lv{display:inline-block;margin-bottom:10px;padding:4px 12px;border-radius:99px;background:rgba(201,166,74,.16);color:#c9a64a;font:700 13px var(--f-num,monospace);letter-spacing:.12em}'
   +'#pmAcct small{overflow-wrap:anywhere}#acLogin{display:block;margin:10px auto 0;background:none;border:0;color:#c9cfe6;font-size:14px;text-decoration:underline;opacity:.9}#acLogin[hidden]{display:none}';
  var P,mode='save',email='',then=null,wait=0,timer=0;
  function el(){if(P)return P;var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
    P=document.createElement('div');P.id='acPanel';P.hidden=true;document.body.appendChild(P);
    /* 키보드가 올라오면 창을 키보드 위로(2026-12-16 FD3 사용자: 입력창이 안 보여서 넣을 수가 없음). 전체 화면에서는 화면 크기가 안 줄어 visualViewport 높이에 맞춘다 */
    var vv=window.visualViewport;if(vv){var fit=function(){if(P.hidden)return;P.style.top=vv.offsetTop+'px';P.style.bottom='auto';P.style.height=vv.height+'px'};vv.addEventListener('resize',fit);vv.addEventListener('scroll',fit);new MutationObserver(fit).observe(P,{attributes:true,attributeFilter:['hidden']})}
    P.addEventListener('focusin',function(ev){var t=ev.target;if(t&&t.tagName==='INPUT')[150,400,800].forEach(function(ms){setTimeout(function(){try{t.scrollIntoView({block:'center'})}catch(e){}},ms)})});   // 입력칸을 누르면 그 칸이 보이게
    return P}
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function close(res){if(P)P.hidden=true;clearInterval(timer);var f=then;then=null;if(f)f(res)}
  function stepMail(){var p=el(),sv=mode==='save';   // 레벨은 여기서 알려 주지 않음 — 로그인 뒤 왼쪽 위 칩에서 확인(2026-12-16 사용자)
    p.innerHTML='<form class="ac" novalidate><div class="grab"></div><h3>'+(sv?'Save your progress':'Log in')+'</h3><p class="s">'+esc(T(sv?'이메일로 저장하면 다른 기기에서도 이어 할 수 있어요':'가입한 이메일을 넣으면 숫자 4개를 보내 드려요'))+'</p>'
      +'<input type="email" inputmode="email" autocomplete="email" placeholder="email@example.com" value="'+esc(email)+'"><p class="err"></p>'
      +'<button class="go" type="submit">'+esc(T('숫자 받기'))+'</button>'
      +'<button class="lk" type="button" data-k="later">'+esc(T(sv?'나중에':'닫기'))+'</button></form>';
    var f=p.querySelector('form'),i=f.querySelector('input'),er=f.querySelector('.err'),b=f.querySelector('.go');
    f.querySelector('[data-k=later]').onclick=function(){if(sv)ls(LK,'1');close()};
    f.onsubmit=function(ev){ev.preventDefault();var m=i.value.trim().toLowerCase();if(!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/.test(m)){er.textContent=T('이메일 주소를 확인해 주세요');return}
      email=m;b.disabled=true;b.textContent='…';send(function(ok,msg){b.disabled=false;b.textContent=T('숫자 받기');if(ok)stepCode();else er.textContent=msg})};
    p.hidden=false;setTimeout(function(){i.focus()},50)}
  function errMsg(r){var e=r&&r.err;return e==='wait'?T('잠시 뒤 다시 보낼 수 있어요')+' ('+r.sec+'s)':e==='day_limit'||e==='quota'?T('오늘은 더 보낼 수 없어요. 내일 다시 해 주세요'):e==='bad_email'?T('이메일 주소를 확인해 주세요'):T('연결이 안 돼요. 잠시 뒤 다시 해 주세요')}
  function send(cb){api('send',{email:email}).then(function(r){if(r&&r.ok){wait=60;cb(true)}else cb(false,errMsg(r))}).catch(function(){cb(false,errMsg())})}
  function stepCode(){var p=el();
    p.innerHTML='<form class="ac" novalidate><div class="grab"></div><h3>'+esc(T('메일로 받은 숫자 4개'))+'</h3><p class="s">'+esc(email)+'</p>'
      +'<div class="code">'+[0,1,2,3].map(function(){return '<input inputmode="numeric" pattern="[0-9]*" autocomplete="one-time-code">'}).join('')+'</div><p class="err"></p>'
      +'<button class="go" type="submit" disabled>'+esc(T('확인'))+'</button>'
      +'<button class="lk" type="button" data-k="re"></button><button class="lk" type="button" data-k="back">'+esc(T('이메일 바꾸기'))+'</button></form>';
    var f=p.querySelector('form'),I=[].slice.call(f.querySelectorAll('.code input')),er=f.querySelector('.err'),b=f.querySelector('.go'),re=f.querySelector('[data-k=re]');
    function val(){return I.map(function(x){return x.value}).join('')}
    I.forEach(function(x,n){x.addEventListener('input',function(){var v=x.value.replace(/\D/g,'');if(v.length>1){v.slice(0,4).split('').forEach(function(c,j){if(I[j])I[j].value=c});I[Math.min(3,v.length-1)].focus()}else{x.value=v;if(v&&I[n+1])I[n+1].focus()}
        er.textContent='';b.disabled=val().length!==4});   // 4자리가 차도 저절로 보내지 않는다: 키보드가 메일 숫자를 자동으로 넣어 모르는 새 로그인되던 것(2026-12-16 FD4). '확인'을 눌러야 로그인
      x.addEventListener('keydown',function(ev){if(ev.key==='Backspace'&&!x.value&&I[n-1])I[n-1].focus()})});
    function tick(){if(wait>0){re.disabled=true;re.textContent=T('다시 보내기')+' ('+wait+'s)';wait--}else{re.disabled=false;re.textContent=T('다시 보내기')}}
    clearInterval(timer);tick();timer=setInterval(tick,1000);
    re.onclick=function(){re.disabled=true;send(function(ok,msg){er.textContent=ok?T('새 숫자를 보냈어요'):msg;tick()})};
    f.querySelector('[data-k=back]').onclick=function(){clearInterval(timer);stepMail()};
    f.onsubmit=function(ev){ev.preventDefault();var c=val();if(c.length!==4||b.disabled&&b.textContent==='…')return;b.disabled=true;b.textContent='…';
      api('verify',{email:email,code:c,dev:dev}).then(function(r){b.textContent=T('확인');
        if(!r||!r.ok){b.disabled=false;I.forEach(function(x){x.value=''});I[0].focus();
          er.textContent=r&&r.err==='wrong'?T('숫자가 달라요')+' ('+r.left+')':r&&(r.err==='expired'||r.err==='too_many')?T('숫자가 만료됐어요. 다시 보내기를 눌러 주세요'):errMsg(r);return}
        auth={email:r.email,token:r.token};ls(AK,JSON.stringify(auth));ls(LK,null);
        if(r.data&&!r.isNew&&Object.keys(r.data).length){apply(r.data);last=JSON.stringify(snap());sessionStorage.setItem('ns-auth-rl','1');location.reload();return}   // 이어 하기: 받은 내용으로 다시 시작
        last='';push();paint();close('in')}).catch(function(){b.disabled=false;b.textContent=T('확인');er.textContent=errMsg()})};
    p.hidden=false;setTimeout(function(){I[0].focus()},50)}

  /* ---------- 첫 화면 링크·일시정지 메뉴 ---------- */
  function paint(){if(!URL_)return;var t=document.getElementById('tapStart');
    /* 첫 화면 '이미 계정이 있어요 → 로그인' 링크는 넣지 않는다(2026-12-16 FD3 사용자 선택 1: 로그인은 픽시 대화에서만 묻는다) */
    if(false&&t&&!document.getElementById('acLogin')){var a=document.createElement('button');a.id='acLogin';a.type='button';a.onclick=function(ev){ev.stopPropagation();ACCOUNT.open('login')};t.insertAdjacentElement('afterend',a)}
    var a2=document.getElementById('acLogin');if(a2){a2.hidden=!!auth;a2.textContent=T('이미 계정이 있어요')+' → '+T('로그인')}
    var m=document.getElementById('pmMain'),off=document.getElementById('pmOff');
    if(m&&off&&!document.getElementById('pmAcct')){var b=document.createElement('button');b.className='pmBtn';b.id='pmAcct';b.type='button';b.onclick=function(){if(auth){if(confirm(T('로그아웃할까요?')+'\n'+auth.email))ACCOUNT.logout()}else ACCOUNT.open('save')};m.insertBefore(b,off)}
    var b2=document.getElementById('pmAcct');if(b2)b2.innerHTML=auth?'<span>Log out</span><small class="s">'+esc(T('로그아웃'))+' · '+esc(auth.email)+'</small>':'<span>Save progress</span><small class="s">'+esc(T('이메일로 저장하기'))+'</small>'}   // 작은 글은 다른 버튼처럼 줄 바꿈·소문자(class s, 2026-12-16 FD4: LOG OUTAVECVALSE…로 붙어 나오던 것)
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',paint);else paint();
  addEventListener('ns-lang',paint);

  /* ---------- 언제 묻나 ---------- */
  function offer(){if(!URL_||auth||ls(LK))return;setTimeout(function(){if(window.TALK&&TALK.on){offer.n=(offer.n||0)+1;if(offer.n<60)offer();return}ACCOUNT.open('save')},1200)}   // 대화 창이 닫힌 뒤
  function hook(){if(!window.LEVEL||LEVEL.__ac)return;var pl=LEVEL.place;LEVEL.__ac=1;LEVEL.place=function(r){var had=LEVEL.has&&LEVEL.has();var x=pl.apply(this,arguments);if(!had&&LEVEL.has&&LEVEL.has())offer();return x}}
  hook();if(!window.LEVEL)document.addEventListener('DOMContentLoaded',hook);
  addEventListener('ns-missdone',function(){if(!URL_||auth||!ls(LK))return;ls(LK,null);offer()});   // "나중에" 한 사람에게 미션 하나 끝나면 한 번 더

  window.ACCOUNT={
    get on(){return !!URL_},get state(){return auth?{email:auth.email}:null},
    open:function(m,cb){if(!URL_){cb&&cb();return}mode=m==='login'?'login':'save';then=cb||null;stepMail()},
    logout:function(){var a=auth;if(a)api('logout',{email:a.email,token:a.token}).catch(function(){});push(true);
      auth=null;ls(AK,null);ls(LK,null);SYNC.forEach(function(k){ls(k,null)});sessionStorage.removeItem('ns-auth-rl');setTimeout(function(){location.reload()},300)},   // 이 기기에서는 처음 상태로
    push:push,
    /* 대화 창 갈림길용(픽시·케이가 "전에 온 적 있어요?"): 로그인 창을 띄우고, 들어오면 저장 내용으로 새로 시작(새로 고침).
       저장 내용 없는 새 계정이면 go('in'), 닫으면 go('no') */
    ask:function(go){if(!URL_||auth){go(auth?'in':'no');return}mode='login';then=function(r){go(r==='in'?'in':'no')};stepMail()},
    /* 처음 온 사람에게만 묻기(픽시): 서버가 있고, 로그인 안 했고, 레벨도 없고, 아직 안 물어봤을 때 */
    get askFirst(){return !!URL_&&!auth&&!ls('ns-level')&&!ls('ns-welcomed')},
    seen:function(){ls('ns-welcomed','1')}};
})();
