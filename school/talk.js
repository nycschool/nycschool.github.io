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
#talk{position:fixed;left:0;right:0;bottom:0;z-index:60;height:min(470px,62vh);display:flex;flex-direction:column;background:rgba(245,246,250,.97);border-radius:26px 26px 0 0;box-shadow:0 -6px 24px rgba(0,0,0,.3);font-family:Montserrat,system-ui,sans-serif;transform:translateY(105%);transition:transform .35s ease}
#talk.on{transform:none}
#talk .hd{display:flex;align-items:center;gap:10px;padding:14px 16px 10px;border-bottom:1px solid #dde}
#talk .av{width:38px;height:38px;border-radius:50%;border:3px solid #3a2516;flex:none}
#talk .hd b{font:800 16px Montserrat,system-ui,sans-serif;color:#111;display:block}
#talk .hd small{font:500 12px 'Noto Sans KR',system-ui,sans-serif;color:#889}
#talk .tag{margin-left:auto;font:800 12px Montserrat,system-ui,sans-serif;letter-spacing:.08em;color:#fff;background:#ff3b55;border-radius:8px;padding:5px 9px}
#talk .x{border:0;background:none;font-size:22px;color:#99a;padding:4px 6px;cursor:pointer}
#talk .log{flex:1;overflow-y:auto;padding:4px 14px 12px;-webkit-overflow-scrolling:touch}
#talk .m{max-width:80%;margin-top:10px;padding:10px 13px;border-radius:18px;font:600 16px/1.35 Montserrat,system-ui,sans-serif;word-break:break-word}
#talk .l{background:#fff;color:#111;border:1px solid #e2e4ec;border-bottom-left-radius:4px}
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
#tgoal{position:fixed;left:50%;top:calc(200px + env(safe-area-inset-top));transform:translateX(-50%);z-index:55;max-width:min(300px,calc(100% - 200px));padding:7px 12px;border-radius:12px;background:rgba(10,14,30,.82);color:#fff;font:700 13px/1.3 Montserrat,system-ui,sans-serif;text-align:center;pointer-events:none}
#tgoal.hide{display:none}
#tgoal.tro small{display:block}
#tgoal .tr{display:block;text-align:right;margin-top:2px;font:500 10px 'Noto Sans KR',system-ui,sans-serif;color:#aab3cc;text-decoration:underline;cursor:pointer;pointer-events:auto}
#tgoal b{display:inline-block;font:800 11px Montserrat,system-ui,sans-serif;letter-spacing:.08em;background:#ff3b55;border-radius:6px;padding:2px 6px;margin-bottom:3px}
#tgoal small{display:none;font:500 11px 'Noto Sans KR',system-ui,sans-serif;color:#c8cde0;margin-top:2px}
`;
const MIC='<svg viewBox="0 0 24 24"><rect x="8" y="2" width="8" height="13" rx="4" fill="#fff"/><path d="M5 11a7 7 0 0 0 14 0M12 18v4M8 22h8" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/></svg>';
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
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
const trCache=new Map();let trTool=null;
async function translate(t,ko){if(LB==='ko'&&ko)return ko;const key=LANG+'|'+t;if(trCache.has(key))return trCache.get(key);let out='';
  const lim=(pr,ms)=>Promise.race([pr,new Promise((_,no)=>setTimeout(()=>no(new Error('timeout')),ms))]);   // 기기 번역 모델을 받느라 멈추면 3초 뒤 구글 번역으로
  try{if(window.Translator&&(await lim(Translator.availability({sourceLanguage:'en',targetLanguage:LB}),1500))==='available'){if(!trTool)trTool=Translator.create({sourceLanguage:'en',targetLanguage:LB});out=await lim((await lim(trTool,3000)).translate(t),3000)}}catch(e){trTool=null}
  if(!out)try{const ac=new AbortController();setTimeout(()=>ac.abort(),6000);const r=await fetch('https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl='+encodeURIComponent(LANG.startsWith('zh')?LANG:LB)+'&dt=t&q='+encodeURIComponent(t),{signal:ac.signal});const j=await r.json();out=(j[0]||[]).map(q=>q[0]).join('')}catch(e){}
  if(out)trCache.set(key,out);return out}
/* 번역보기 글자 하나 붙이기: box 안 .ko(번역 자리)를 눌러서 보였다 숨겼다 */
function trLink(box,t,ko,onCls){if(!NEED_TR)return null;const a=document.createElement('span');a.className='tr';a.textContent=TRL[0];let shown=false,busy=false;
  a.addEventListener('click',async()=>{if(busy)return;const k=box.querySelector('.ko,.hko');if(shown){shown=false;box.classList.remove(onCls);a.textContent=TRL[0];return}
    if(!k.textContent){busy=true;a.textContent='…';k.textContent=await translate(t,ko);busy=false;if(!k.textContent){a.textContent=TRL[0];return}}
    shown=true;box.classList.add(onCls);a.textContent=TRL[1];log&&box.closest('.log')&&(log.scrollTop=log.scrollHeight)});
  return a}
let el,log,mic,hintEl,stEl,wave,cur=null,rec=null,listening=false,tries=0;
function build(){if(el)return;const st=document.createElement('style');st.textContent=css;document.head.append(st);
  el=document.createElement('div');el.id='talk';el.innerHTML=`<div class="hd"><div class="av"></div><div><b></b><small></small></div><span class="tag" hidden></span><button class="x" type="button" aria-label="Close">×</button></div><div class="log"></div>
<div class="ft"><button class="mic" type="button" aria-label="Speak">${MIC}</button><div><div class="hint"></div><div class="hko"></div><div class="st"></div><div class="wave">${'<i></i>'.repeat(9)}</div></div></div>`;
  document.body.append(el);log=el.querySelector('.log');mic=el.querySelector('.mic');hintEl=el.querySelector('.hint');stEl=el.querySelector('.st');wave=el.querySelector('.wave');
  for(const e of['pointerdown','touchstart','keydown','wheel'])el.addEventListener(e,ev=>ev.stopPropagation());   // 대화 창을 누를 때 게임 조작으로 넘어가지 않게
  mic.addEventListener('click',()=>listening?stopRec():startRec());
  hintEl.addEventListener('click',()=>{if(hintEl.classList.contains('tap'))answer(cur.step.me.hint,true)});
  el.querySelector('.x').addEventListener('click',()=>close(false))}
function speak(t){try{const S=window.speechSynthesis;if(!S)return;S.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='en-US';u.rate=.95;
  const v=S.getVoices().find(v=>/en-US/i.test(v.lang)&&/female|samantha|jenny|aria|google us/i.test(v.name))||S.getVoices().find(v=>/^en/i.test(v.lang));if(v)u.voice=v;S.speak(u)}catch(e){}}
function add(cls,html){const d=document.createElement('div');d.className=cls;d.innerHTML=html;log.append(d);log.scrollTop=log.scrollHeight;return d}
function status(t){stEl.textContent=t}
function next(){const c=cur;if(!c)return;const s=c.D.steps[c.i++];c.step=s;
  if(!s){mic.disabled=true;hintEl.textContent='';el.querySelectorAll('.ft .tr').forEach(q=>q.remove());el.querySelector('.hko').parentNode.classList.remove('hon');hintEl.classList.remove('tap');status('');setTimeout(()=>close(true),1400);return}
  if(s.npc){mic.disabled=true;hintEl.textContent='';el.querySelectorAll('.ft .tr').forEach(q=>q.remove());el.querySelector('.hko').parentNode.classList.remove('hon');status('');const d=add('m l',`${esc(s.npc)}<button class="sp" type="button" aria-label="Listen">🔊</button><span class="ko"></span>`);const tl=trLink(d,s.npc,s.ko,'tro');if(tl){d.append(tl);d.querySelector('.ko').addEventListener('click',()=>tl.click())}
    d.querySelector('.sp').addEventListener('click',()=>speak(s.npc));speak(s.npc);setTimeout(next,Math.min(4200,900+s.npc.length*38));return}
  tries=0;mic.disabled=false;hintEl.textContent='Try: “'+s.me.hint+'”';{const hk=el.querySelector('.hko');hk.textContent='';const box=hk.parentNode;box.classList.remove('hon');box.querySelectorAll('.ft .tr').forEach(q=>q.remove());
    const tl=trLink(box,s.me.hint,s.me.ko,'hon');if(tl){hintEl.after(tl)}}
  if(!SR){hintEl.classList.add('tap');status('이 브라우저는 영어 듣기가 안 돼요. 문장을 소리 내 읽고 눌러 주세요')}
  else{hintEl.classList.remove('tap');status('마이크를 누르고 영어로 대답하세요')}}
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
  if(ok){add('ok',tapped?'✓ 다음으로':'✓ 잘 들렸어요');mic.disabled=true;setTimeout(next,700)}
  else{tries++;add('ok no','다시 말해 볼까요? 노란 문장처럼 말해 보세요');if(tries>=2){hintEl.classList.add('tap');status('어려우면 노란 문장을 소리 내 읽고 눌러도 돼요')}}}
function open(D,done){build();cur={D,i:0,done,step:null};TALK.on=true;if(gEl)gEl.classList.add('hide');log.innerHTML='';
  el.querySelector('.av').style.background=D.face||'#e9b994';el.querySelector('.av').style.borderColor=D.hair||'#3a2516';
  el.querySelector('.hd b').textContent=D.who||'';el.querySelector('.hd small').textContent=D.sub||'';
  const tg=el.querySelector('.tag');tg.hidden=!D.tag;tg.textContent=D.tag||'';
  requestAnimationFrame(()=>el.classList.add('on'));setTimeout(next,450)}
function close(fin){if(!cur)return;stopRec();try{window.speechSynthesis&&speechSynthesis.cancel()}catch(e){}
  const c=cur;cur=null;TALK.on=false;if(gEl)gEl.classList.remove('hide');el.classList.remove('on');if(c.done)c.done(!!fin)}
/* 미션 목표 알림(화면 위 가운데). goal(null)이면 숨김 */
let gEl=null;function goal(tag,t,ko){build();if(!gEl){gEl=document.createElement('div');gEl.id='tgoal';document.body.append(gEl)}
  if(!tag){gEl.hidden=true;return}gEl.hidden=false;gEl.classList.remove('tro');gEl.innerHTML=`<b>${esc(tag)}</b><br>${esc(t||'')}<small class="ko"></small>`;   // 목표 글도 영어만, 번역보기를 누를 때만 번역(2026-12-15 학교PO4)
  const tl=t&&trLink(gEl,t,ko,'tro');if(tl){for(const e of['pointerdown','touchstart','mousedown'])tl.addEventListener(e,ev=>ev.stopPropagation());gEl.append(tl)}}
const TALK=window.TALK={on:false,open,close,goal,say:t=>answer(t,false),match,get state(){return cur?{i:cur.i,me:!!(cur.step&&cur.step.me)}:null}};
})();
