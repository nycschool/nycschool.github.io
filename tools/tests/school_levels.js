/* 레벨대별 대사(2026-12-15 ET2) 시험: 레벨 2·5·9로 LOCKDOWN 첫 대화를 열어 크리스 첫 대사·내 힌트가 easy/보통/hard로 바뀌는지, 어려움에서 힌트가 처음엔 숨는지
   사용: node tools/tests/school_levels.js [주소] [shot 앞부분]   (저장소 맨 위에서 python3 -m http.server 8802 --bind 127.0.0.1) */
const {chromium}=require('playwright');
const BASE=(process.argv[2]||'http://127.0.0.1:8802/').replace(/\/?$/,'/'),SHOT=process.argv[3];
(async()=>{const b=await chromium.launch();
  for(const lv of [2,5,9]){const p=await (await b.newContext({viewport:{width:390,height:844}})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
    await p.addInitScript(l=>{localStorage.setItem('ns-level',JSON.stringify({level:l,xp:0}));localStorage.setItem('ca-kay','0')},lv);
    await p.goto(BASE);await p.waitForFunction(()=>window.__cityReady&&document.getElementById('start'),null,{timeout:90000});await p.evaluate(()=>document.getElementById('start').click());
    await p.waitForFunction(()=>window.__miss&&window.__miss.M.on&&window.__miss.M.on.id==='lockdown',null,{timeout:40000});
    await p.waitForFunction(()=>window.TALK&&TALK.state&&TALK.state.me,null,{timeout:40000});await p.waitForTimeout(400);
    const r=await p.evaluate(()=>({npc:document.querySelector('#talk .m.l').firstChild.textContent,hint:document.querySelector('#talk .hint').textContent}));
    if(SHOT)await p.screenshot({path:SHOT+'_lv'+lv+'.png'});
    await p.evaluate(()=>TALK.say('banana pizza'));await p.waitForTimeout(300);
    r.after=await p.evaluate(()=>document.querySelector('#talk .hint').textContent);r.keep=await p.evaluate(()=>window.__miss.keep.map(k=>k.who+(k.mh?'(mh)':'')).join());
    console.log(lv,JSON.stringify(r),errs.slice(0,2).join(' | '));await p.close()}
  await b.close()})();
