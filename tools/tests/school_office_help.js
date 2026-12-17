/* 교무실 레벨 테스트 입문 학생 흐름(2026-12-17 ET3): 시작 안내(자국어 노란 말풍선) → 문항마다 '질문이 이해가 안 돼요' 2번(천천히·자국어) → 3문항 연속이면 조기 종료 → 입문·초급 결과 안내 → K에게 다시 가면 승급전
   사용: [NOHELP=1] node tools/tests/school_office_help.js [주소] [shot 앞부분]  (NOHELP=1: 다 맞히는 학생)   (저장소 맨 위에서 python3 -m http.server 8802 --bind 127.0.0.1) */
const {chromium}=require('playwright');
const BASE=(process.argv[2]||'http://127.0.0.1:8802/').replace(/\/?$/,'/'),SHOT=process.argv[3];
const GOOD=['Yes, I am.','Yes, here they are.',"I'm in tenth grade.",'No. Could you show me the way?',"Got it. I'll keep it to myself.","So if I'm late, I should stop by this office first?",'OK!','Maybe later.','나중에 할게요'];
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:390,height:844},locale:'ko-KR'})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
  await p.addInitScript(()=>{try{localStorage.setItem('ns-level','null');localStorage.setItem('ca-kay','0')}catch(e){}});
  await p.goto(BASE);await p.waitForFunction(()=>window.__cityReady&&document.getElementById('start'),null,{timeout:90000});
  await p.waitForTimeout(800);await p.evaluate(()=>document.getElementById('start').click());
  await p.waitForFunction(()=>window.__miss&&window.__miss.M.on,null,{timeout:40000});await p.waitForTimeout(3000);
  await p.evaluate(()=>{const N=window.__miss.M.npcs[0],w=window.__walker;w.x=N.x;w.px=w.x;w.z=N.z+1.8;w.pz=w.z});
  await p.waitForFunction(()=>window.TALK&&TALK.on,null,{timeout:40000});
  const click=t=>p.evaluate(t=>{const b=[...document.querySelectorAll('#talk .ch:not([disabled])')].find(b=>b.textContent===t);if(b){b.click();return 1}return 0},t);
  const ANS=new Set(await p.evaluate(()=>Object.values(window.KTEST||{}).flat().map(x=>x[2])));   // 랜덤 질문의 정답(2026-12-17 ET4)
  const NOHELP=!!process.env.NOHELP;let helps=0,shot=0,log='';const hl=[];
  for(let k=0;k<300&&await p.evaluate(()=>TALK.on);k++){await p.waitForTimeout(300);
    const bs=await p.$$eval('#talk .ft.pk .ch:not([disabled])',a=>a.map(b=>b.textContent));if(!bs.length)continue;
    log=await p.evaluate(()=>document.querySelector('#talk .log').innerText);
    if(bs[0]==='OK!'&&SHOT&&shot<3){await p.screenshot({path:SHOT+'_'+(shot++)+'.png'})}
    {const t=bs.find(t=>/이해가 안|understand/.test(t));if(t)hl.push(/이해가/.test(t)?'ko':'en')}
    const h=NOHELP?null:bs.find(t=>/이해가 안|understand/.test(t));
    if(h){await click(h);helps++;await p.waitForTimeout(900);await click(h);helps++;await p.waitForTimeout(900);if(SHOT&&helps===2)await p.screenshot({path:SHOT+'_help.png'})}
    const g=(await p.$$eval('#talk .ft.pk .ch:not([disabled])',a=>a.map(b=>b.textContent))).find(t=>GOOD.includes(t)||ANS.has(t));if(g)await click(g)}
  await p.waitForTimeout(2000);
  const r=await p.evaluate(()=>({step:LEVEL.step(),name:LEVEL.name(),picks:TALK.picks.length}));
  // 승급전: 승급전 대기로 두고 K에게 다시 감
  await p.evaluate(()=>{LEVEL.dev(8,100,true);const w=window.__walker;w.z+=6;w.pz=w.z});await p.waitForTimeout(1500);
  await p.evaluate(()=>{const N=window.__miss.keep.find(n=>n.who==='K'),w=window.__walker;w.x=N.x;w.px=w.x;w.z=N.z+1.8;w.pz=w.z});
  await p.waitForFunction(()=>TALK.on,null,{timeout:20000}).catch(()=>{});
  await p.waitForFunction(()=>document.querySelectorAll('#talk .ft.pk .ch:not([disabled])').length,null,{timeout:20000}).catch(()=>{});
  const plog=await p.evaluate(()=>document.querySelector('#talk .log').innerText);if(SHOT)await p.screenshot({path:SHOT+'_promo.png'});
  await click("Yes, let's do it!");
  await p.waitForFunction(()=>TALK.on&&document.querySelector('#talk .hd b').textContent!=='K',null,{timeout:20000}).catch(()=>{});
  const promoWho=await p.evaluate(()=>TALK.on?document.querySelector('#talk .hd b').textContent:'-');
  console.log(JSON.stringify({helpLbl:hl.join(','),acctKo:/이메일로 진행을 저장/.test(log),acctEn:/save your progress with your email/.test(log),helps,...r,resultShown:/입문|초급/.test(log),stopShown:/여기까지|stop the questions/.test(log),plog:plog.slice(0,160),promoWho,errs:errs.slice(0,3)}));
  await b.close()})();
