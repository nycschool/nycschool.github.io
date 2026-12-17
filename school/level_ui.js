/* 레벨 표시(2026-12-16 PD3, 사용자 선택: 시안 A 방패 뱃지, docs/mockups/tier_badge_*.png)
   왼쪽 위(폴더 버튼 아래) 작은 칩 = 방패 + 티어 이름(예: BRONZE IV). 누르면 레벨 창: 큰 방패, 점수 막대(100점), 티어 색 목록, 승급전 대기 중이면 도전 버튼.
   레벨 규칙은 vocab/level.js(LEVEL.info·promoMatch). 숫자 레벨(Lv)은 화면에 안 보이고 맨 위 3티어만 S1~S3 */
(function(){
'use strict';
const css=`
#lvChip{position:fixed;z-index:56;left:calc(env(safe-area-inset-left,0px) + 12px);top:calc(env(safe-area-inset-top,0px) + 66px);display:flex;align-items:center;gap:6px;padding:5px 10px 5px 7px;border:1.5px solid #c9a64a;border-radius:14px;background:rgba(13,21,51,.9);color:#f1ead6;font:800 11px Montserrat,system-ui,sans-serif;letter-spacing:.05em;cursor:pointer;touch-action:manipulation}
#lvChip .nm{max-width:110px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;letter-spacing:0;color:#fff;padding-right:6px;border-right:1px solid rgba(201,166,74,.5)}
#lvChip.pr{animation:lvPulse 1.2s infinite}@keyframes lvPulse{50%{box-shadow:0 0 0 6px rgba(201,166,74,.35)}}
#lvChip[hidden],#lvOv[hidden]{display:none}
#lvOv{position:fixed;inset:0;z-index:70;background:rgba(8,12,30,.72);display:flex;align-items:center;justify-content:center;padding:16px;box-sizing:border-box}
#lvPn{width:min(358px,100%);max-height:92vh;overflow-y:auto;background:linear-gradient(#17224a,#0d1533);border:1.5px solid #c9a64a;border-radius:22px;padding:20px 18px;box-sizing:border-box;color:#f1ead6;font-family:Montserrat,system-ui,sans-serif;text-align:center;position:relative}
#lvPn h3{margin:8px 0 2px;font:800 24px Georgia,serif;letter-spacing:.06em}
#lvPn .x{position:absolute;top:10px;right:14px;border:0;background:none;color:rgba(241,234,214,.6);font-size:22px;cursor:pointer}
#lvPn .pg{height:10px;border-radius:5px;background:rgba(255,255,255,.18);margin:12px 0 6px;overflow:hidden}#lvPn .pg i{display:block;height:100%;background:#c9a64a}
#lvPn small{font-size:12px;opacity:.8}
#lvPn .go{display:block;width:100%;margin-top:12px;padding:13px;border:0;border-radius:14px;background:#c9a64a;color:#0d1533;font:800 15px Montserrat,system-ui,sans-serif;letter-spacing:.08em;cursor:pointer}
#lvPn .ls{display:grid;grid-template-columns:1fr 1fr;gap:8px 10px;margin-top:16px;text-align:left}
#lvPn .ls div{display:flex;align-items:center;gap:8px;font:700 12px Montserrat,system-ui,sans-serif}#lvPn .ls .me{color:#c9a64a}
`;
const shield=(c,t,w)=>`<svg width="${w}" height="${Math.round(w*1.15)}" viewBox="0 0 26 30" style="flex:none"><path d="M13 1l11 4v10c0 7-5 12-11 14C7 27 2 22 2 15V5z" fill="${c}" stroke="#c9a64a" stroke-width=".5"/>${t?`<text x="13" y="18" text-anchor="middle" font-size="9" font-family="Georgia,serif" fill="#fff" font-weight="800" stroke="rgba(0,0,0,.35)" stroke-width=".3">${t}</text>`:''}</svg>`;
let chip,ov,pn,key='';
function pName(){try{const m=JSON.parse(localStorage.getItem('ca-player')||'null');return m&&m.name||''}catch(e){return ''}}   // 플레이어 이름(2026-12-16 사용자 요청)
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function L(){return window.LEVEL}
function build(){if(chip)return;const st=document.createElement('style');st.textContent=css;document.head.append(st);
  chip=document.createElement('button');chip.id='lvChip';chip.type='button';chip.hidden=true;document.body.append(chip);
  ov=document.createElement('div');ov.id='lvOv';ov.hidden=true;ov.innerHTML='<div id="lvPn"></div>';document.body.append(ov);pn=ov.firstChild;
  for(const e of['pointerdown','touchstart','keydown','wheel'])ov.addEventListener(e,ev=>ev.stopPropagation());
  chip.addEventListener('click',open);ov.addEventListener('click',e=>{if(e.target===ov)ov.hidden=true})}
function open(){draw();ov.hidden=false}
function draw(){const I=L().info();if(!I)return;const T=L().TIERS,s=I.step;
  const nx=s>=29?'':s>=28?'S1':L().info(s+1).name+(L().info(s+1).div?' '+L().info(s+1).div:'');
  let h='<button class="x" type="button" aria-label="Close">×</button>'+shield(I.color,I.S?I.name:I.div,96)+(pName()?`<div style="font:700 14px Montserrat,system-ui,sans-serif;margin-top:6px">${esc(pName())}</div>`:'')+`<h3>${L().name()}</h3>`;
  if(s>=29)h+='<small>맨 위 티어예요. S1~S3는 순위로 정해져요(준비 중)</small>';
  else{const xp=Math.min(100,L()._xp?L()._xp():0);h+=`<div class="pg"><i style="width:${xp}%"></i></div><small>${xp} / 100 · 다음: ${nx}${I.promo?' 승급전':''}</small>`;
    if(I.promo)h+='<button class="go" type="button" id="lvPromo">승급전 도전</button>'}
  h+='<div class="ls">'+T.names.map((n,i)=>`<div class="${i===I.tier?'me':''}">${shield(T.colors[i],'',20)}${n} I–IV</div>`).join('')+T.s.map((c,i)=>`<div class="${I.S&&I.name==='S'+(i+1)?'me':''}">${shield(c,'',20)}S${i+1}</div>`).join('')+'</div>';
  pn.innerHTML=h;pn.querySelector('.x').onclick=()=>{ov.hidden=true};
  const g=pn.querySelector('#lvPromo');if(g)g.onclick=()=>{ov.hidden=true;L().promoMatch(()=>{draw();upd()})}}
function upd(){build();const hud=document.getElementById('hud');const I=L()&&L().info?L().info():null,AC=window.ACCOUNT;
  const show=!!I&&(!AC||!AC.on||!!AC.state)&&hud&&!hud.hidden&&!(window.TALK&&TALK.on);chip.hidden=!show;if(!I)return;
  const nm=pName(),k=I.step+':'+(L()._promo&&L()._promo()?1:0)+':'+nm;if(k!==key){key=k;chip.innerHTML=shield(I.color,'',16)+(nm?`<b class="nm">${esc(nm)}</b>`:'')+`<span>${L().name()}</span>`;chip.classList.toggle('pr',!!(L()._promo&&L()._promo()))}
  if(!ov.hidden)draw()}
setInterval(()=>{try{upd()}catch(e){}},700);
for(const n of['ns-levelup','ns-promo','ns-promofail'])window.addEventListener(n,()=>{try{upd()}catch(e){}});
})();
