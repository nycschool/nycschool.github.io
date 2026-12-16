/* 처음 온 사람 로그인 묻기(2026-12-16 FD3, 사용자 선택: 시안 A — 게임 대화 창처럼 아래 큰 상자, 픽시는 복도 가운데)
   - 비로그인자가 처음 시작하면(학생들이 불러와지는 동안) 픽시가 와서 "전에 온 적 있어?"라고 묻는다. 한 번만 묻는다(localStorage nyc-pxask)
     1 있어·로그인할게 → 이메일 로그인 / 2 없어·로그인은 나중에 → 닫기 / 3 없어·지금 로그인하고 싶어 → 이메일 로그인
   - 케이(교무실)와 레벨 테스트를 마친 뒤에도 비로그인자면 로그인을 한 번 더 권한다(LOGIN.offer)
   - 닉네임·국가·연령대는 받지 않는다. 로그인할 때 IP로 추산한 지역(나라·지역·도시)과 브라우저 언어만 저장한다(사용자 요청)
   - 로그인 기록은 이 기기 localStorage nyc-login. 메일 확인(서버)은 아직 연결 전이다 */
(()=>{
const LB=String((navigator.languages&&navigator.languages[0])||navigator.language||'en').slice(0,2).toLowerCase(),KO=LB==='ko';
const tr=(ko,en)=>KO?ko:en;
const ls=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}};
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
const css=`body.lgOn #tgoal,body.lgOn #toast{visibility:hidden}
#lgx{position:fixed;inset:0;z-index:60;touch-action:none}
#lgx .px{position:absolute;left:50%;bottom:calc(300px + env(safe-area-inset-bottom));width:150px;height:290px;margin-left:-75px;background:center/contain no-repeat;animation:lgIn .7s ease-out both}
@keyframes lgIn{0%{transform:translate(160px,-120px) rotate(10deg);opacity:0}100%{transform:none;opacity:1}}
#lgx .bx{position:absolute;left:12px;right:12px;bottom:calc(24px + env(safe-area-inset-bottom));max-width:520px;margin:0 auto;background:rgba(10,14,30,.92);color:#fff;border-radius:18px;padding:16px;box-sizing:border-box;animation:lgUp .3s ease-out both}
@keyframes lgUp{0%{transform:translateY(30px);opacity:0}100%{transform:none;opacity:1}}
#lgx .nm{display:inline-block;background:#ff4fa3;font:800 12px Montserrat,system-ui,sans-serif;letter-spacing:.06em;border-radius:7px;padding:3px 8px;margin-bottom:8px}
#lgx .q{font:700 17px/1.4 'Noto Sans KR',system-ui,sans-serif}
#lgx .en{font:500 12px Montserrat,system-ui,sans-serif;color:#aab3cc;margin-top:4px}
#lgx .op{display:block;width:100%;box-sizing:border-box;margin-top:9px;padding:12px 14px;border-radius:12px;background:#ffffff14;border:1px solid #ffffff33;color:#fff;font:700 15px 'Noto Sans KR',system-ui,sans-serif;text-align:left;cursor:pointer}
#lgx .op:active{background:#ffd23f;color:#111}
#lgx .op b{display:inline-block;width:22px;height:22px;line-height:22px;text-align:center;border-radius:50%;background:#ffd23f;color:#111;margin-right:8px;font:900 13px system-ui}
#lgx input{display:block;width:100%;box-sizing:border-box;margin-top:12px;padding:13px 14px;border-radius:12px;border:1px solid #ffffff55;background:#ffffff10;color:#fff;font:600 16px system-ui;outline:0}
#lgx input:focus{border-color:#ffd23f}
#lgx .er{font:600 12px 'Noto Sans KR',system-ui;color:#ff8a9a;margin-top:6px;min-height:14px}`;
let el=null;
function build(){if(el)return;const st=document.createElement('style');st.textContent=css;document.head.append(st);
  el=document.createElement('div');el.id='lgx';el.hidden=true;el.innerHTML='<div class="px"></div><div class="bx"></div>';document.body.append(el);
  for(const e of['pointerdown','touchstart','keydown','keyup','wheel','mousedown'])el.addEventListener(e,ev=>ev.stopPropagation())}
const WHO={pixie:{n:'PIXIE',img:'img/chars/pixie.webp'},k:{n:'K',img:'img/chars/kay.webp'}};
function show(w,q,en,opts){build();const W=WHO[w];el.hidden=false;LOGIN.on=true;document.body.classList.add('lgOn');
  const px=el.querySelector('.px');px.style.backgroundImage=`url(${W.img})`;
  el.querySelector('.bx').innerHTML=`<span class="nm">${W.n}</span><div class="q">${esc(q)}</div>${en?`<div class="en">${esc(en)}</div>`:''}`+opts.map((o,i)=>`<button type="button" class="op" data-i="${i}"><b>${i+1}</b>${esc(o[0])}</button>`).join('');
  el.querySelectorAll('.op').forEach(b=>b.addEventListener('click',()=>opts[+b.dataset.i][1]()))}
function hide(){if(el)el.hidden=true;LOGIN.on=false;document.body.classList.remove('lgOn')}
function done(){hide();const f=LOGIN.after;LOGIN.after=null;f&&f()}
// 이메일 넣기(같은 대화 상자 안)
function email(w){show(w,tr('좋아! 이메일 주소를 알려 줘.','Great! What’s your email address?'),KO?'Great! What’s your email address?':'',[]);
  const bx=el.querySelector('.bx'),inp=document.createElement('input');inp.type='email';inp.autocomplete='email';inp.inputMode='email';inp.placeholder='name@email.com';
  const er=document.createElement('div');er.className='er';bx.append(inp,er);
  const ok=document.createElement('button');ok.type='button';ok.className='op';ok.innerHTML='<b>1</b>'+esc(tr('로그인','Log in'));
  const no=document.createElement('button');no.type='button';no.className='op';no.innerHTML='<b>2</b>'+esc(tr('나중에 할게','Maybe later'));bx.append(ok,no);
  const go=async()=>{const v=inp.value.trim();if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)){er.textContent=tr('이메일 주소를 확인해 줘','Please check your email address');return}
    ok.disabled=true;er.textContent='';await login(v);
    show(w,tr('로그인 완료! 이제 어디서든 이어서 할 수 있어.','You’re logged in! See you around.'),KO?'You’re logged in! See you around.':'',[[tr('좋아','OK'),done]])};
  ok.addEventListener('click',go);inp.addEventListener('keydown',e=>{if(e.key==='Enter')go()});no.addEventListener('click',done);
  setTimeout(()=>{try{inp.focus()}catch(e){}},50)}
// 로그인: IP로 추산한 지역 + 브라우저 언어만 저장
async function login(mail){let geo={};
  try{const c=new AbortController();setTimeout(()=>c.abort(),4000);const j=await (await fetch('https://ipapi.co/json/',{signal:c.signal})).json();geo={country:j.country_code||'',region:j.region||'',city:j.city||''}}catch(e){}
  if(!geo.country)try{const t=await (await fetch('https://www.cloudflare.com/cdn-cgi/trace')).text(),m=/\nloc=([A-Z]{2})/.exec(t);if(m)geo.country=m[1]}catch(e){}   // 첫 곳이 막히면(요청 수 제한 등) 나라만이라도
  const rec={email:mail,lang:navigator.language||'',langs:(navigator.languages||[]).slice(0,3),geo,at:new Date().toISOString()};
  ls('nyc-login',JSON.stringify(rec));return rec}
const LOGIN=window.LOGIN={on:false,after:null,
  logged:()=>!!ls('nyc-login'),
  // 처음 시작: 비로그인자에게 한 번만
  first(){if(LOGIN.logged()||ls('nyc-pxask'))return;ls('nyc-pxask','1');
    show('pixie',tr('어? 어디서 본 것 같은데… 전에 온 적 있어?','Hmm, you look familiar… have you been here before?'),KO?'Hmm, you look familiar… have you been here before?':'',[
      [tr('있어 · 로그인할게','Yes · I’ll log in'),()=>email('pixie')],
      [tr('없어 · 로그인은 나중에','No · I’ll log in later'),done],
      [tr('없어 · 지금 로그인하고 싶어','No · I want to log in now'),()=>email('pixie')]])},
  // 케이와 레벨 테스트를 마친 뒤
  offer(then){if(LOGIN.logged()){then&&then();return}LOGIN.after=then||null;
    show('k',tr('레벨이 정해졌어! 로그인하면 레벨이 저장돼서 다른 기기에서도 이어서 할 수 있어.','Your level is set! Log in to save it and keep playing on any device.'),KO?'Your level is set! Log in to save it and keep playing on any device.':'',[
      [tr('지금 로그인할게','Log in now'),()=>email('k')],
      [tr('나중에 할게','Maybe later'),done]])}};
})();
