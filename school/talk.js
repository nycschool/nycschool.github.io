/* 대화 창(시안 C 메신저형, 2026-12-15 사용자 선택) — 학교PO3
   게임의 주목적은 비영어권 학생의 영어 학습. 학생이 다가와 말을 걸고, 플레이어는 마이크로 직접 영어로 대답한다.
   쓰는 법: TALK.open(대화, 끝났을때함수)
     대화 = {who:'Jamie', sub:'3학년 · 방송반', face:'#e9b994', hair:'#3a2516', tag:'LOCKDOWN', steps:[
       {npc:'영어 대사', ko:'한국어 번역(번역보기를 누를 때만 보임)'},
       {me:{hint:'따라 말할 문장', ko:'뜻', ok:['맞다고 볼 문장', ...]}}, ...]}
   마이크 인식(webkitSpeechRecognition)이 없거나 막히면 힌트 문장을 눌러 넘어간다. 학생 대사는 영어 음성(speechSynthesis)으로 읽어 준다.
   TALK.on: 대화 중이면 true(게임이 이 동안 걷기를 멈춘다). 시험용 TALK.say('문장')은 말한 것처럼 넣는다 */
(function(){
'use strict';
const css=`
#talk{position:fixed;left:0;right:0;bottom:0;z-index:60;min-height:min(300px,50vh);max-height:min(470px,62vh);display:flex;flex-direction:column;background:rgba(245,246,250,.97);border-radius:26px 26px 0 0;box-shadow:0 -6px 24px rgba(0,0,0,.3);font-family:Montserrat,system-ui,sans-serif;transform:translateY(105%);transition:transform .35s ease}
#talk.on{transform:none}
#talk .hd{display:flex;align-items:center;gap:10px;padding:14px 16px 10px;border-bottom:1px solid #dde}
#talk .av{width:38px;height:38px;border-radius:50%;border:3px solid #3a2516;flex:none}
#talk .hd b{font:800 16px Montserrat,system-ui,sans-serif;color:#111;display:block}
#talk .hd small{font:500 12px 'Noto Sans KR',system-ui,sans-serif;color:#889}
#talk .tag{margin-left:auto;font:800 12px Montserrat,system-ui,sans-serif;letter-spacing:.08em;color:#fff;background:#ff3b55;border-radius:8px;padding:5px 9px}
#talk .x{border:0;background:none;font-size:22px;color:#99a;padding:4px 6px;cursor:pointer}
body:has(#talk.on) #toast{visibility:hidden}   /* 대화 중에는 큰 안내 글자(School hallway 등)를 숨겨 말하는 인물이 잘 보이게(2026-12-16 FD3) */
#talk .log{flex:1;min-height:0;overflow-y:auto;padding:4px 14px 12px;-webkit-overflow-scrolling:touch}
#talk .m{max-width:80%;margin-top:10px;padding:10px 13px;border-radius:18px;font:600 16px/1.35 Montserrat,system-ui,sans-serif;word-break:break-word}
#talk .l{background:#fff;color:#111;border:1px solid #e2e4ec;border-bottom-left-radius:4px}
#talk .m.nat{background:#fff6d6;border:1px solid #f0d27a;color:#4a3a10}   /* 자국어 안내 말풍선(2026-12-17 ET3 시안 A) */
#talk .ch.help{border-style:dashed;color:#667;font-weight:500}
#talk .l .ko{display:none;margin-top:4px;font:500 13px/1.35 'Noto Sans KR',system-ui,sans-serif;color:#667}
#talk .l.tro .ko{display:block}
#talk .tr{display:block;text-align:right;margin-top:3px;font:500 11px 'Noto Sans KR',system-ui,sans-serif;color:#9aa0b0;cursor:pointer;text-decoration:underline;user-select:none}
#talk .ft>div{flex:1;min-width:0}
#talk .ft .tr{margin-top:1px}
#talk .hko{display:none;font:500 12px 'Noto Sans KR',system-ui,sans-serif;color:#667;margin-top:2px}
#talk .hon .hko{display:block}
#talk .l .sp{border:0;background:none;font-size:15px;padding:0 0 0 6px;cursor:pointer;vertical-align:middle}
#talk .r{margin-left:auto;background:#3a7bff;color:#fff;border-bottom-right-radius:4px}
#talk .r.bad{background:#8a93a8}
#talk .ok{font:700 12px 'Noto Sans KR',system-ui,sans-serif;color:#16a35a;text-align:right;margin-top:3px}
#talk .ok.no{color:#e0453a}
#talk .ft{display:flex;align-items:center;gap:12px;padding:12px 16px calc(14px + env(safe-area-inset-bottom));background:#fff;border-top:1px solid #dde}
#talk .mic{width:66px;height:66px;flex:none;border:0;border-radius:50%;background:#ff4d6a;display:flex;align-items:center;justify-content:center;box-shadow:0 0 0 7px rgba(255,77,106,.2),0 5px 14px rgba(0,0,0,.25);cursor:pointer;touch-action:manipulation}
#talk .mic svg{width:30px;height:30px}
#talk .mic.rec{animation:tkp 1s infinite}
#talk .mic:disabled{background:#c9cdd8;box-shadow:none}
@keyframes tkp{50%{box-shadow:0 0 0 14px rgba(255,77,106,.12),0 5px 14px rgba(0,0,0,.25)}}
#talk .hint{font:700 15px Montserrat,system-ui,sans-serif;color:#c47a00;cursor:pointer}
#talk .hint.tap{text-decoration:underline dotted}
#talk .st{font:500 12px 'Noto Sans KR',system-ui,sans-serif;color:#778;margin-top:3px}
#talk .wave{display:flex;gap:3px;align-items:center;height:18px;margin-top:4px}
#talk .wave i{width:4px;height:4px;border-radius:2px;background:#3a7bff;transition:height .1s}
#talk .wave.on i{animation:tkw .6s infinite alternate}
@keyframes tkw{to{height:18px}}
#talk .hd{position:relative;z-index:1;background:inherit;border-radius:26px 26px 0 0}
#talk .ft.pk{flex-direction:column;align-items:stretch;gap:0;padding-top:4px}
#talk .ft.pk>.mic,#talk .ft.pk>div:not(.chs){display:none}
#talk .chs{display:none}
#talk .ft.pk .chs{display:block}
#talk .ch{display:block;width:100%;box-sizing:border-box;margin-top:8px;padding:12px 14px;border-radius:14px;border:2px solid #d6dae6;background:#fff;font:700 15px Montserrat,system-ui,sans-serif;color:#111;text-align:left;cursor:pointer;touch-action:manipulation}
#talk .ch:active{border-color:#3a7bff;background:#eef3ff}
#talk .ch.bad{border-color:#e0453a;background:#fff0ef;color:#a33;opacity:.6}
#tgoal{position:fixed;left:50%;top:calc(200px + env(safe-area-inset-top));transform:translateX(-50%);z-index:55;max-width:min(300px,calc(100% - 200px));padding:7px 12px;border-radius:12px;background:rgba(10,14,30,.82);color:#fff;font:700 13px/1.3 Montserrat,system-ui,sans-serif;text-align:center;pointer-events:none}
#tgoal.hide{display:none}
#tgoal.tro small{display:block}
#tgoal .tr{position:static;display:block;text-align:right;margin-top:2px;font:500 10px 'Noto Sans KR',system-ui,sans-serif;color:#aab3cc;text-decoration:underline;cursor:pointer;pointer-events:auto}
#tgoal b{display:inline-block;font:800 11px Montserrat,system-ui,sans-serif;letter-spacing:.08em;background:#ff3b55;border-radius:6px;padding:2px 6px;margin-bottom:3px}
#tgoal small{display:none;font:500 11px 'Noto Sans KR',system-ui,sans-serif;color:#c8cde0;margin-top:2px}
/* 남색+금색 (PD3, 시안 A, 2026-12-16 사용자 선택) */
#talk{background:linear-gradient(#17224a,#0d1533);border-top:2px solid #c9a64a;color:#f1ead6}
@media (min-width:700px){#talk{max-width:560px;margin:0 auto 16px;border-radius:22px;border-bottom:2px solid #c9a64a;max-height:min(520px,70vh);border-left:2px solid #c9a64a;border-right:2px solid #c9a64a}}   /* PC·넓은 화면: 대화 창을 가로 전체가 아니라 가운데 적당한 폭으로(2026-12-16 미고PO5 사용자 요청) */
#talk .hd{border-bottom:1px solid rgba(201,166,74,.35)}
#talk .av{border-color:#c9a64a}
#talk .hd b{color:#f1ead6}#talk .hd small{color:rgba(241,234,214,.7)}
#talk .tag,#tgoal b{background:#c9a64a;color:#0d1533}
#talk .x{color:rgba(241,234,214,.6)}
#talk .l{background:#f4eedc;color:#0d1533;border:0}
#talk .l .ko{color:#4a5270}
#talk .r{background:#c9a64a;color:#0d1533}#talk .r.bad{background:#7d8398;color:#fff}
#talk .tr{color:rgba(241,234,214,.65)}#talk .l .tr{color:#6a7190}
#talk .ft{background:transparent;border-top:1px solid rgba(201,166,74,.35)}
#talk .mic{background:#c9a64a;box-shadow:0 0 0 7px rgba(201,166,74,.22),0 5px 14px rgba(0,0,0,.35)}
#talk .mic svg rect{fill:#0d1533}#talk .mic svg path{stroke:#0d1533}
#talk .mic:disabled{background:#6b7088}
@keyframes tkp{50%{box-shadow:0 0 0 14px rgba(201,166,74,.14),0 5px 14px rgba(0,0,0,.35)}}
#talk .hint{color:#c9a64a}#talk .st{color:rgba(241,234,214,.7)}
#talk .wave i{background:#c9a64a}
#talk .ch{background:rgba(255,255,255,.08);border:1.5px solid rgba(201,166,74,.6);color:#f1ead6}
#talk .ch:active{border-color:#c9a64a;background:rgba(201,166,74,.25)}
#talk .ch.bad{background:rgba(122,31,51,.3);border-color:#7a1f33;color:#f1ead6}
#talk .ok{color:#8fe0b0}#talk .ok.no{color:#ff8a98}
#tgoal{background:rgba(13,21,51,.9);border:1px solid #c9a64a;color:#f1ead6}
`;
const MIC='<svg viewBox="0 0 24 24"><rect x="8" y="2" width="8" height="13" rx="4" fill="#fff"/><path d="M5 11a7 7 0 0 0 14 0M12 18v4M8 22h8" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/></svg>';
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
/* 마이크 확인(2026-12-16 미고PO5 사용자 요청): 마이크가 연결돼 있고 영어 듣기가 될 때만 마이크 버튼을 보인다. 없으면 버튼을 숨기고 노란 문장을 누르면 넘어감(사용자 선택 1).
   enumerateDevices로 audioinput이 하나라도 있으면 있음(허락 전이라 이름은 비어도 개수는 보임). 마이크를 꽂거나 빼면(devicechange) 다시 확인. 확인을 못 하는 브라우저는 있다고 봄 */
let MICON=(()=>{try{return localStorage.getItem('ns-mic')==='1'}catch(e){return false}})();   // 시스템 메뉴 마이크 켜기·끄기, 처음은 끔(2026-12-17 FD5 사용자)
let HASMIC=false;   // 확인이 끝나기 전에는 없다고 보고 숨김(2026-12-16 미고PO5: 버튼이 나왔다가 사라지지 않게 처음부터 안 보이게)
const micSet=v=>{const was=HASMIC;HASMIC=v;if(was===v||!mic)return;if(cur&&cur.step&&cur.step.me)micUI(cur.step);else mic.style.display='none'};
const micCheck=()=>{if(!SR){HASMIC=false;return}const md=navigator.mediaDevices;if(!md||!md.enumerateDevices){micSet(true);return}
  md.enumerateDevices().then(L=>micSet(L.some(d=>d.kind==='audioinput'))).catch(()=>micSet(true))};
micCheck();try{navigator.mediaDevices&&navigator.mediaDevices.addEventListener&&navigator.mediaDevices.addEventListener('devicechange',micCheck)}catch(e){}
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const words=s=>String(s).toLowerCase().replace(/[’']/g,'').replace(/[^a-z0-9 ]+/g,' ').split(/\s+/).filter(Boolean);
const SMALL=new Set(['a','an','the','i','im','you','to','is','it','its','me','my','oh','so','well','um','uh','yeah']);
/* 말한 문장이 맞는지: 보기 문장의 중요한 낱말(짧은 말 뺌) 중 60% 넘게 들어 있으면 맞음 */
function match(said,oks){const w=new Set(words(said));let best=0;
  for(const o of oks){const k=words(o).filter(x=>!SMALL.has(x));const ks=k.length?k:words(o);if(!ks.length)continue;
    const hit=ks.filter(x=>w.has(x)||(x.length>4&&[...w].some(y=>y.startsWith(x.slice(0,4))))).length/ks.length;best=Math.max(best,hit)}
  return best>=.6}
/* 번역보기(2026-12-15 사용자 요청): 대사는 영어만 보이고, 기기 설정 언어가 영어가 아니면 말풍선 오른쪽 아래 작은 '번역보기'를 누를 때만 그 언어 번역을 보여 준다.
   한국어는 대사에 적힌 ko를 쓰고, 다른 언어는 브라우저 번역 기능(Translator) → 안 되면 구글 번역으로 받아 옴(대사 글만 보냄) */
const LANG=String((navigator.languages&&navigator.languages[0])||navigator.language||'en').toLowerCase(),LB=LANG.split('-')[0],NEED_TR=LB!=='en';
const TRL={ko:['번역보기','번역 숨기기'],ja:['翻訳を見る','翻訳を隠す'],zh:['查看翻译','隐藏翻译'],es:['Ver traducción','Ocultar traducción'],fr:['Voir la traduction','Masquer la traduction'],de:['Übersetzung anzeigen','Übersetzung ausblenden'],pt:['Ver tradução','Ocultar tradução'],vi:['Xem bản dịch','Ẩn bản dịch'],ru:['Показать перевод','Скрыть перевод'],th:['ดูคำแปล','ซ่อนคำแปล'],id:['Lihat terjemahan','Sembunyikan terjemahan'],ar:['عرض الترجمة','إخفاء الترجمة'],it:['Mostra traduzione','Nascondi traduzione'],tr:['Çeviriyi gör','Çeviriyi gizle']}[LB]||['See translation','Hide translation'];
/* 미션 이름표(FIRST DAY 등)는 플레이어 나라말로(2026-12-16 FD3 사용자 요청). 없는 말은 영어 그대로 */
const TAGL={'FIRST DAY':{ko:'등교 첫날',ja:'登校初日',zh:'开学第一天',es:'PRIMER DÍA',fr:'PREMIER JOUR',de:'ERSTER TAG',pt:'PRIMEIRO DIA',vi:'NGÀY ĐẦU TIÊN',ru:'ПЕРВЫЙ ДЕНЬ',th:'วันแรก',id:'HARI PERTAMA',ar:'اليوم الأول',it:'PRIMO GIORNO',tr:'İLK GÜN'},
 'LOCKDOWN':{ko:'학교 봉쇄',ja:'校舎封鎖',zh:'学校封锁',es:'CIERRE TOTAL',fr:'CONFINEMENT',de:'ABRIEGELUNG',pt:'BLOQUEIO',vi:'PHONG TỎA',ru:'БЛОКИРОВКА',th:'ปิดล็อกโรงเรียน',id:'PENGUNCIAN',ar:'إغلاق المدرسة',it:'BLOCCO TOTALE',tr:'KİLİTLENME'}};
const tagL=t=>(TAGL[t]&&TAGL[t][LB])||t;
const trCache=new Map();let trTool=null;
async function translate(t,ko){if(LB==='ko'&&ko)return ko;const key=LANG+'|'+t;if(trCache.has(key))return trCache.get(key);let out='';
  const lim=(pr,ms)=>Promise.race([pr,new Promise((_,no)=>setTimeout(()=>no(new Error('timeout')),ms))]);   // 기기 번역 모델을 받느라 멈추면 3초 뒤 구글 번역으로
  try{if(window.Translator&&(await lim(Translator.availability({sourceLanguage:'en',targetLanguage:LB}),1500))==='available'){if(!trTool)trTool=Translator.create({sourceLanguage:'en',targetLanguage:LB});out=await lim((await lim(trTool,3000)).translate(t),3000)}}catch(e){trTool=null}
  if(!out)try{const ac=new AbortController();setTimeout(()=>ac.abort(),6000);const r=await fetch('https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl='+encodeURIComponent(LANG.startsWith('zh')?LANG:LB)+'&dt=t&q='+encodeURIComponent(t),{signal:ac.signal});const j=await r.json();out=(j[0]||[]).map(q=>q[0]).join('')}catch(e){}
  if(out)trCache.set(key,out);return out}
/* 번역보기 글자 하나 붙이기: box 안 .ko(번역 자리)를 눌러서 보였다 숨겼다 */
function trLink(box,t,ko,onCls){if(!NEED_TR)return null;const a=document.createElement('span');a.className='tr';a.textContent=TRL[0];let shown=false,busy=false;
  a.addEventListener('click',async()=>{if(busy)return;const k=box.querySelector('.ko,.hko');if(shown){shown=false;box.classList.remove(onCls);a.textContent=TRL[0];return}
    if(!a._n){a._n=1;gain('tr')}
    if(!k.textContent){busy=true;a.textContent='…';k.textContent=await translate(t,ko);busy=false;if(!k.textContent){a.textContent=TRL[0];return}}
    shown=true;box.classList.add(onCls);a.textContent=TRL[1];log&&box.closest('.log')&&(log.scrollTop=log.scrollHeight)});
  return a}
const gain=k=>{try{window.LEVEL&&LEVEL.gain&&LEVEL.gain(k)}catch(e){}};
/* 레벨대(2026-12-15 ET2): 0 쉬움(레벨 1~3) 1 보통(4~7, 레벨 없음 포함) 2 어려움(8~10). 쉬움: 쉬운 문장(단계의 easy)·느린 말 / 어려움: 어려운 문장(hard)·빠른 말·마이크 힌트는 한 번 틀린 뒤에 보임 */
const band=()=>{const l=window.LEVEL&&LEVEL.get?LEVEL.get():0;return !l?1:l<=3?0:l<=7?1:2};
function lvStep(s){if(!s)return s;const v=s[['easy',null,'hard'][band()]];if(!v)return s;const r=Object.assign({},s,v);
  if(v.me&&s.me)r.me=Object.assign({},s.me,v.me,{ok:(v.me.ok||[v.me.hint]).concat(s.me.ok||[s.me.hint])});return r}
function showHint(s){hintEl.textContent='Try: “'+s.me.hint+'”';const hk=el.querySelector('.hko');hk.textContent='';const box=hk.parentNode;box.classList.remove('hon');box.querySelectorAll('.ft .tr').forEach(q=>q.remove());
  const tl=trLink(box,s.me.hint,s.me.ko,'hon');if(tl)hintEl.after(tl)}
let el,log,mic,hintEl,stEl,wave,cur=null,rec=null,listening=false,tries=0;
function build(){if(el)return;const st=document.createElement('style');st.textContent=css;document.head.append(st);
  el=document.createElement('div');el.id='talk';el.innerHTML=`<div class="hd"><div class="av"></div><div><b></b><small></small></div><span class="tag" hidden></span><button class="x" type="button" aria-label="Close">×</button></div><div class="log"></div>
<div class="ft"><button class="mic" type="button" aria-label="Speak">${MIC}</button><div><div class="hint"></div><div class="hko"></div><div class="st"></div><div class="wave">${'<i></i>'.repeat(9)}</div></div><div class="chs"></div></div>`;
  document.body.append(el);log=el.querySelector('.log');mic=el.querySelector('.mic');mic.style.display='none';hintEl=el.querySelector('.hint');stEl=el.querySelector('.st');wave=el.querySelector('.wave');
  for(const e of['pointerdown','touchstart','keydown','wheel'])el.addEventListener(e,ev=>ev.stopPropagation());   // 대화 창을 누를 때 게임 조작으로 넘어가지 않게
  mic.addEventListener('click',()=>listening?stopRec():startRec());
  hintEl.addEventListener('click',()=>{if(hintEl.classList.contains('tap'))answer(cur.step.me.hint,true)});
  el.querySelector('.x').addEventListener('click',()=>{if(!cur){el.classList.remove('on');return}close(false)});setInterval(()=>{if(!cur&&el.classList.contains('on'))el.classList.remove('on')},1000)}   /* 대화가 없는데 창이 남아 있으면 X로 끄고, 늦어도 1초 뒤 저절로 사라짐(2026-12-17 사용자) */
let spkId=0;   // 말하는 중(TALK.speaking): 인물 입 움직임용. 음성이 시작되면 끝날 때까지, 음성이 없으면 글자 수로 어림
function speak(t,rate){const id=++spkId;TALK.spkEnd=performance.now()+300+String(t).length*65;try{const S=window.speechSynthesis;if(!S)return;S.cancel();const u=new SpeechSynthesisUtterance(t);let st=0;const L=String(t).length,est=()=>(st||performance.now())+300+L*65;u.onstart=()=>{if(id===spkId){st=performance.now();TALK.spkEnd=1e15}};u.onend=()=>{if(id===spkId)TALK.spkEnd=performance.now()-st<L*25?est():0};u.onerror=()=>{if(id===spkId)TALK.spkEnd=est()};   // 음성이 소리 없이 바로 끝나거나 실패하면 글자 수 어림으로 입을 움직임u.lang='en-US';u.rate=rate||[.8,.95,1.05][band()];
  const v=S.getVoices().find(v=>/en-US/i.test(v.lang)&&/female|samantha|jenny|aria|google us/i.test(v.name))||S.getVoices().find(v=>/^en/i.test(v.lang));if(v)u.voice=v;S.speak(u)}catch(e){}}
function add(cls,html){const d=document.createElement('div');d.className=cls;d.innerHTML=html;log.append(d);log.scrollTop=log.scrollHeight;return d}
function status(t){stEl.textContent=t}
/* 자국어 대화(2026-12-16 FD3 사용자: 픽시가 묻는 건 영어 말고 자국어로 해야 게임을 진행할 수 있다, 케이 레벨 테스트도): 대화 데이터에 native:true면 인물 말과 보기를, 단계에 nat:1이면 그 인물 말만 기기 언어로(레벨 테스트 등은 영어 그대로, 진행 안내만 자국어). 영어 기기는 영어. 한국어는 ko, 다른 말은 번역 */
const NAT=()=>!!(cur&&cur.D.native&&NEED_TR);
function natSet(node,en,ko){if(LB==='ko'&&ko){node.textContent=ko;return}node.textContent=en;translate(en,ko).then(t=>{if(t)node.textContent=t}).catch(()=>{})}
function next(){const c=cur;if(!c)return;while(c.D.steps[c.i]&&c.D.steps[c.i].if&&!c.D.steps[c.i].if())c.i++;   /* {if:()=>참거짓}: 거짓이면 그 단계를 건너뜀(2026-12-16 dev1) */
  mic.style.display='none';/* 내가 말할 차례(micUI)에만 보임. 단계마다 먼저 보였다가 인물 대사·고르기에서 숨어 깜빡이던 것 고침(2026-12-17 미고PO6) */let s=lvStep(c.D.steps[c.i++]);if(s&&s.fn){const v=s.fn(TALK.picks);if(!v){next();return}s=Object.assign({},s,v)}   /* fn(picks)→{npc,ko}: 그때 정하는 대사, null이면 건너뜀(2026-12-17 ET3) */c.step=s;el.querySelector('.ft').classList.remove('pk');el.querySelector('.chs').innerHTML='';
  if(s&&s.pick){pick(s.pick);return}
  if(!s){mic.disabled=true;hintEl.textContent='';el.querySelectorAll('.ft .tr').forEach(q=>q.remove());el.querySelector('.hko').parentNode.classList.remove('hon');hintEl.classList.remove('tap');status('');setTimeout(()=>close(true),1400);return}
  if(s.npc&&(NAT()||(typeof s.nat==='function'?s.nat():s.nat)&&NEED_TR)){   /* nat이 함수면 그때 정함(입문·초급만 자국어, 2026-12-17 ET4) */mic.disabled=true;mic.style.display='none';   /* 자국어 안내 중에는 마이크 버튼도 숨김(2026-12-16 FD3) */hintEl.textContent='';status('');const d=add('m l'+(s.guide?' nat':''),(s.guide?'🌐 ':'')+'<span class="nt"></span>');natSet(d.querySelector('.nt'),s.npc,s.ko);setTimeout(next,Math.min(4200,900+(LB==='ko'&&s.ko?s.ko.length*70:s.npc.length*38)));return}
  if(s.guide){const d=add('m l nat','🌐 <span class="nt"></span>');d.querySelector('.nt').textContent=s.npc;setTimeout(next,900);return}   // 영어 기기의 안내 말풍선
  if(s.npc){c.lastQ=s;mic.disabled=true;hintEl.textContent='';el.querySelectorAll('.ft .tr').forEach(q=>q.remove());el.querySelector('.hko').parentNode.classList.remove('hon');status('');const d=add('m l',`${esc(s.npc)}<button class="sp" type="button" aria-label="Listen">🔊</button><span class="ko"></span>`);const tl=trLink(d,s.npc,s.ko,'tro');if(tl){d.append(tl);d.querySelector('.ko').addEventListener('click',()=>tl.click())}
    d.querySelector('.sp').addEventListener('click',()=>speak(s.npc));speak(s.npc);setTimeout(next,Math.min(4200,900+s.npc.length*38));return}
  tries=0;mic.disabled=false;micUI(s)}
function micUI(s){const on=SR&&HASMIC&&MICON;mic.style.display=on?'':'none';
  if(band()===2&&on&&!tries){hintEl.textContent='Answer in English 🎤';const hk=el.querySelector('.hko');hk.textContent='';hk.parentNode.classList.remove('hon');hk.parentNode.querySelectorAll('.ft .tr').forEach(q=>q.remove())}else showHint(s);
  if(!on){hintEl.classList.add('tap');status('노란 문장을 소리 내 읽고 눌러 주세요')}
  else{hintEl.classList.remove('tap');status('마이크를 누르고 영어로 대답하세요')}}
/* 대답 고르기(2026-12-15 ET2, 시안 A): {pick:{lv:레벨, opts:[{t:'맞는 대답',ok:true},{t:'틀린 대답',re:'인물 반응',ko:'반응 번역'}]}}
   틀리면 그 보기는 흐려지고 인물이 다르게 반응한 뒤 다시 고른다. 처음에 맞혔는지는 TALK.picks에 {level,ok}로 쌓인다 */
function pick(P){const ft=el.querySelector('.ft'),box=el.querySelector('.chs');ft.classList.add('pk');status('');let first=true;
  const os=P.opts.slice();for(let i=os.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[os[i],os[j]]=[os[j],os[i]]}
  for(const o of os){const b=document.createElement('button');b.type='button';b.className='ch';const NB=NEED_TR&&(cur.D.native===true||(typeof P.nat==='function'?P.nat():P.nat));if(NB)natSet(b,o.t,o.ko);else b.textContent=o.t;box.append(b);
    b.addEventListener('click',()=>{if(!cur||b.disabled)return;add('m r'+(o.ok?'':' bad'),esc(NB?b.textContent:o.t));
      if(o.ok){if(P.lv){TALK.picks.push({level:P.lv,ok:first});TALK.fails=first?0:(TALK.fails||0)+1}hb&&hb.remove();if(!P.free)gain(first?'pick1':'pick2');box.querySelectorAll('.ch').forEach(q=>q.disabled=true);
        /* 갈림길(2026-12-16 dev1): o.then:[단계…]은 이 보기를 골랐을 때만 바로 다음에 끼움. o.wait(go)는 다른 창(로그인 등)을 띄웠다가 go(키)로 돌아옴 → o[키] 단계를 끼움(없으면 o.then) */
        const c=cur,go=k=>{if(!c||cur!==c)return;if(P.lv&&c.D.stopAfter&&TALK.fails>=c.D.stopAfter){const r=c.D.steps.findIndex((x,j)=>j>=c.i&&x&&x.res);if(r>=0){const st=c.D.steps.slice();st.splice(r,0,...(c.D.stop||[]));c.D=Object.assign({},c.D,{steps:st});c.i=r}}   /* 레벨 테스트 연달아 stopAfter문항 못 하면(틀림·이해 안 됨) res 단계로 건너뜀(2026-12-17 ET3) */
        const br=(k&&o[k])||o.then;if(br&&br.length){const st=c.D.steps.slice();st.splice(c.i,0,...br);c.D=Object.assign({},c.D,{steps:st})}setTimeout(next,700)};
        if(o.wait)setTimeout(()=>{try{o.wait(go)}catch(e){go()}},600);else go();return}
      first=false;b.disabled=true;b.classList.add('bad');
      if(o.re&&NAT()){const d=add('m l','<span class="nt"></span>');natSet(d.querySelector('.nt'),o.re,o.ko)}
      else if(o.re){const d=add('m l',`${esc(o.re)}<button class="sp" type="button" aria-label="Listen">🔊</button><span class="ko"></span>`);const tl=trLink(d,o.re,o.ko,'tro');if(tl){d.append(tl);d.querySelector('.ko').addEventListener('click',()=>tl.click())}
        d.querySelector('.sp').addEventListener('click',()=>speak(o.re));speak(o.re)}})}
  /* 질문이 이해가 안 돼요(2026-12-17 ET3 사용자 요청, 시안 A): 레벨 테스트(D.help) 보기 맨 아래 점선 버튼. 1번째 = 질문을 천천히 다시, 2번째 = 질문을 자국어로. 누르면 그 문항은 처음에 못 맞힌 것으로 셈 */
  let hb=null;if(P.lv&&cur.D.help){let hs=0;hb=document.createElement('button');hb.type='button';hb.className='ch help';if(typeof cur.D.helpNat!=='function'||cur.D.helpNat())natSet(hb,"🤔 I don't understand the question.","🤔 질문이 이해가 안 돼요");else hb.textContent="🤔 I don't understand the question.";   /* helpNat: 입문·초급일 때만 자국어(2026-12-17 ET4) */box.append(hb);
    hb.addEventListener('click',()=>{const q=cur&&cur.lastQ;if(!q)return;hs++;first=false;
      if(hs===1){const d=add('m l',esc(q.npc)+' 🐢');speak(q.npc,.6)}
      else{const d=add('m l nat','🌐 <span class="nt"></span>');natSet(d.querySelector('.nt'),q.npc,q.ko);hb.remove();hb=null}})}
  log.scrollTop=log.scrollHeight}
function startRec(){if(!cur||!cur.step||!cur.step.me)return;if(!SR){status('문장을 소리 내 읽고 노란 글자를 눌러 주세요');return}
  try{window.speechSynthesis&&speechSynthesis.cancel()}catch(e){}
  rec=new SR();rec.lang='en-US';rec.interimResults=true;rec.maxAlternatives=3;let got='',alts=[];
  rec.onresult=e=>{let t='';alts=[];for(let i=0;i<e.results.length;i++){t+=e.results[i][0].transcript;if(e.results[i].isFinal)for(let a=0;a<e.results[i].length;a++)alts.push(e.results[i][a].transcript)}got=t;status('“'+t+'”')};
  rec.onerror=e=>{listening=false;mic.classList.remove('rec');wave.classList.remove('on');
    if(e.error==='not-allowed'||e.error==='service-not-allowed'){hintEl.classList.add('tap');status('마이크가 막혀 있어요. 문장을 소리 내 읽고 노란 글자를 눌러 주세요')}
    else if(e.error==='no-speech')status('잘 안 들렸어요. 다시 눌러 말해 볼까요?')};
  rec.onend=()=>{listening=false;mic.classList.remove('rec');wave.classList.remove('on');if(got)answer(got,false,alts)};
  try{rec.start();listening=true;mic.classList.add('rec');wave.classList.add('on');status('듣고 있어요…')}catch(e){status('마이크를 켤 수 없어요')}}
function stopRec(){try{rec&&rec.stop()}catch(e){}}
function answer(said,tapped,alts){const s=cur&&cur.step;if(!s||!s.me)return;
  const ok=tapped||match(said,s.me.ok||[s.me.hint])||(alts||[]).some(a=>match(a,s.me.ok||[s.me.hint]));
  add('m r'+(ok?'':' bad'),esc(said));
  if(ok){gain(tapped?'tap':tries?'say2':'say1');add('ok',tapped?'✓ 다음으로':'✓ 잘 들렸어요');mic.disabled=true;setTimeout(next,700)}
  else{tries++;if(tries===1&&band()===2)showHint(s);add('ok no','다시 말해 볼까요? 노란 문장처럼 말해 보세요');if(tries>=2){hintEl.classList.add('tap');status('어려우면 노란 문장을 소리 내 읽고 눌러도 돼요')}}}
function open(D,done){build();cur={D,i:0,done,step:null};TALK.picks=[];TALK.fails=0;TALK.on=true;if(gEl)gEl.classList.add('hide');log.innerHTML='';
  el.querySelector('.av').style.background=D.face||'#e9b994';el.querySelector('.av').style.borderColor=D.hair||'#3a2516';
  el.querySelector('.hd b').textContent=D.who||'';el.querySelector('.hd small').textContent=(window.TX?TX(D.sub||''):D.sub||'');
  const tg=el.querySelector('.tag');tg.hidden=!D.tag;tg.textContent=D.tag?tagL(D.tag):'';
  requestAnimationFrame(()=>{if(cur)el.classList.add('on')});setTimeout(next,450)}   /* 열자마자(같은 순간) 방향키로 닫히면 빈 창이 다시 켜져 X로도 안 꺼지던 것(2026-12-17 사용자) */
function close(fin){if(!cur)return;stopRec();TALK.spkEnd=0;try{window.speechSynthesis&&speechSynthesis.cancel()}catch(e){}
  const c=cur;cur=null;TALK.on=false;try{if(el.contains(document.activeElement))document.activeElement.blur()}catch(e){}   /* 닫은 뒤 X 버튼에 포커스가 남으면 창의 keydown 막기에 걸려 방향키가 안 먹었음(2026-12-17 미고PO6) */if(gEl)gEl.classList.remove('hide');el.classList.remove('on');if(fin&&c.D.after)try{c.D.after(TALK.picks)}catch(e){console.warn(e)}if(c.done)c.done(!!fin)}   // 대화를 끝까지 마치면 after(picks)(2026-12-16 FD3: 불리지 않아 교무실 레벨·ACCOUNT.seen이 안 되던 것)
/* 미션 목표 알림(화면 위 가운데). goal(null)이면 숨김 */
let gEl=null;function goal(tag,t,ko){build();MF.build();if(!gEl){gEl=document.createElement('div');gEl.id='tgoal';document.body.append(gEl)}
  if(!tag){gEl.hidden=true;return}gEl.hidden=false;gEl.classList.remove('tro');gEl.innerHTML=`<b>${esc(tagL(tag))}</b><br>${esc(t||'')}<small class="ko"></small>`;   // 목표 글도 영어만, 번역보기를 누를 때만 번역(2026-12-15 학교PO4)
  const tl=t&&trLink(gEl,t,ko,'tro');if(tl){for(const e of['pointerdown','touchstart','mousedown'])tl.addEventListener(e,ev=>ev.stopPropagation());gEl.append(tl)}   // 목표 번역은 처음엔 접어 두고 '번역보기'를 누르면 펼침(2026-12-17 미고PO6 사용자 요청, 예전 FD3는 처음부터 펼침)
  MF.cur={tag,t,ko};gEl.classList.remove('docked');MF.btn(gEl);MF.upd()}
/* 미션 폴더(2026-12-16 PD2, 사용자 선택 시안 C): 왼쪽 위 폴더 버튼 + 할 미션이 있으면 빨간 점. 미션 카드 오른쪽 위 작은 폴더 버튼을 누르면 카드가 작아지며 폴더로 들어가고, 폴더를 열면 목록(누르면 카드가 다시 나옴) */
const FOLD='<svg viewBox="0 0 46 46" width="100%" height="100%"><circle cx="23" cy="23" r="21" fill="#0d1533" stroke="#c9a64a" stroke-width="2"/><path d="M12 17q0-2 2-2h6l3 3h9q2 0 2 2v12q0 2-2 2H14q-2 0-2-2z" fill="#c9a64a"/></svg>';
const MF={cur:null,f:null,pn:null,
 css(){if(document.getElementById('mfCss'))return;const st=document.createElement('style');st.id='mfCss';st.textContent=`
#mfold{position:absolute;z-index:56;top:calc(env(safe-area-inset-top,0px) + 12px);left:calc(env(safe-area-inset-left,0px) + 12px);width:46px;height:46px;padding:0;border:0;background:none;pointer-events:auto;cursor:pointer}
#mfold.bump{animation:mfBump .45s}@keyframes mfBump{30%{transform:scale(1.25) rotate(-8deg)}60%{transform:scale(.95)}}
#mfold i{position:absolute;top:-3px;right:-3px;width:14px;height:14px;border-radius:50%;background:#ff3b30;border:2px solid #fff;display:none}#mfold.red i{display:block}
#tgoal{border:1px solid #c9a64a;padding-right:40px;top:calc(env(safe-area-inset-top,0px) + 12px)!important}#tgoal.docked{display:none}
#tgoal .mfb{position:absolute;top:6px;right:6px;width:28px;height:28px;padding:0;border-radius:50%;border:1px solid #c9a64a;background:rgba(201,166,74,.18);pointer-events:auto;cursor:pointer}
#mfpn{position:fixed;z-index:57;top:calc(env(safe-area-inset-top,0px) + 66px);left:calc(env(safe-area-inset-left,0px) + 12px);width:min(300px,calc(100% - 24px));background:rgba(13,21,51,.96);border:1px solid #c9a64a;border-radius:12px;padding:10px 12px;color:#fff;font:600 13px/1.35 Montserrat,system-ui,sans-serif}
#mfpn[hidden]{display:none}#mfpn h4{margin:0 0 6px;font:700 11px Georgia,serif;letter-spacing:.2em;color:#c9a64a}
#mfpn button{display:block;width:100%;text-align:left;margin:0 0 6px;padding:8px 10px;border-radius:8px;border:1px solid rgba(201,166,74,.5);background:rgba(255,255,255,.06);color:#fff;font:inherit;cursor:pointer}
#mfpn button.dn{opacity:.55}.mft{display:flex;gap:6px;margin-bottom:10px}.mft span{flex:1;text-align:center;padding:7px;border-radius:16px;border:1px solid rgba(201,166,74,.5);color:#c9a64a;font:700 12px Montserrat,sans-serif;cursor:pointer}.mft span.on{background:#c9a64a;color:#0d1533}.mfbar{height:6px;border-radius:3px;margin-top:6px;background:rgba(255,255,255,.18)}.mfbar i{display:block;height:100%;border-radius:3px;background:#c9a64a}#mfpn b{display:block;font:800 10px Montserrat,sans-serif;letter-spacing:.08em;color:#c9a64a}#mfpn small{display:block;color:#aab3cc;font-weight:500}`;document.head.append(st)},
 build(){this.css();if(this.f)return;const f=this.f=document.createElement('button');f.id='mfold';f.type='button';f.setAttribute('aria-label','Mission folder');f.innerHTML=FOLD+'<i></i>';(document.getElementById('hud')||document.body).append(f);
  const pn=this.pn=document.createElement('div');pn.id='mfpn';pn.hidden=true;document.body.append(pn);
  f.addEventListener('click',()=>{pn.hidden=!pn.hidden;if(!pn.hidden)this.list()});setInterval(()=>this.upd(),1000)},
 btn(g){if(g.querySelector('.mfb'))return;const b=document.createElement('button');b.type='button';b.className='mfb';b.setAttribute('aria-label','Put in mission folder');b.innerHTML='<svg viewBox="0 0 46 46" width="16" height="16"><path d="M4 12q0-4 4-4h10l4 5h16q4 0 4 4v20q0 4-4 4H8q-4 0-4-4z" fill="#c9a64a"/></svg>';
  for(const e of['pointerdown','touchstart','mousedown'])b.addEventListener(e,ev=>ev.stopPropagation());b.addEventListener('click',ev=>{ev.stopPropagation();this.dock()});g.append(b)},
 dock(){const g=gEl,f=this.f;if(!g||!f)return;const a=g.getBoundingClientRect(),b=f.getBoundingClientRect();
  const dx=b.left+b.width/2-(a.left+a.width/2),dy=b.top+b.height/2-(a.top+a.height/2),k=Math.max(.08,b.width/a.width);
  const an=g.animate([{transform:'translateX(-50%)',opacity:1},{transform:`translate(calc(-50% + ${dx}px),${dy}px) scale(${k}) rotate(-12deg)`,opacity:.2}],{duration:500,easing:'cubic-bezier(.5,0,.8,.4)'});
  an.onfinish=()=>{g.classList.add('docked');f.classList.remove('bump');void f.offsetWidth;f.classList.add('bump')}},
 pend(){const m=window.__miss&&window.__miss.M,L=window.SCHOOL_MISSIONS||[];return !!(this.cur&&gEl&&!gEl.hidden)||L.some(q=>!(m&&m.done[q.id])&&!(q.skip&&q.skip()))&&!!(m&&m.on)},
 upd(){if(this.f)this.f.classList.toggle('red',this.pend())},
 list(tab){const m=window.__miss&&window.__miss.M,L=window.SCHOOL_MISSIONS||[],pn=this.pn;tab=tab||this.tab||'todo';this.tab=tab;
  const todo=L.filter(q=>!(m&&m.done[q.id])&&!(q.skip&&q.skip())),done=L.filter(q=>m&&m.done[q.id]),now=gEl&&!gEl.hidden&&this.cur;
  let h=`<h4>MISSION FOLDER</h4><div class="mft"><span data-t="todo" class="${tab=='todo'?'on':''}">To do ${todo.length+(now&&!(m&&m.on&&todo.includes(m.on))?1:0)}</span><span data-t="done" class="${tab=='done'?'on':''}">Done ${done.length}</span></div>`;
  if(tab=='todo'){if(now){const on=m&&m.on,tot=on&&on.steps?on.steps.length:0,st=on?Math.max(0,m.step):0;h+=`<button data-now="1"><b>${esc(this.cur.tag)}</b>${esc(this.cur.t||'')}${tot?`<small>Step ${Math.min(st+1,tot)} / ${tot}</small><div class="mfbar"><i style="width:${Math.round(100*st/tot)}%"></i></div>`:''}</button>`}
    for(const q of todo){if(m&&m.on===q)continue;const g=q.steps&&q.steps[0]&&q.steps[0].goal;h+=`<button disabled><b>${esc(q.tag||q.id)}</b>${esc(g||'')}</button>`}
    if(h.indexOf('<button')<0)h+='<small style="color:#aab3cc">No missions right now</small>'}
  else{for(const q of done)h+=`<button class="dn" disabled><b>✓ ${esc(q.tag||q.id)}</b><small>Done</small></button>`;if(!done.length)h+='<small style="color:#aab3cc">Nothing finished yet</small>'}
  pn.innerHTML=h;for(const t of pn.querySelectorAll('.mft span'))t.addEventListener('click',()=>this.list(t.dataset.t));
  const n=pn.querySelector('[data-now]');if(n)n.addEventListener('click',()=>{pn.hidden=true;if(gEl){gEl.classList.remove('docked');gEl.animate([{transform:'translateX(-50%) scale(.3)',opacity:0},{transform:'translateX(-50%)',opacity:1}],{duration:300})}})}};
setTimeout(()=>MF.build(),0);
const TALK=window.TALK={get mic(){return MICON},setMic(v){MICON=!!v;try{localStorage.setItem('ns-mic',v?'1':'0')}catch(e){}if(!v)stopRec();if(cur&&cur.step&&cur.step.me)micUI(cur.step)},on:false,picks:[],spkEnd:0,get speaking(){return performance.now()<this.spkEnd},trLink,open,close,goal,say:t=>answer(t,false),match,get state(){return cur?{i:cur.i,me:!!(cur.step&&cur.step.me)}:null}};
})();
