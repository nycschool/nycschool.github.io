/* 첫날 교무실 대화(school/missions.js 'office', 2026-12-15 ET2) 시험: 처음 출발하면 K가 다가와 대답 고르기 6번 → 레벨이 정해지는지, 틀린 대답에 반응이 나오는지
   사용: node tools/tests/school_office.js [주소] [shot.png]   (기본 http://127.0.0.1:8802/, 저장소 맨 위에서 python3 -m http.server 8802 --bind 127.0.0.1) */
const {chromium}=require('playwright');
const BASE=(process.argv[2]||'http://127.0.0.1:8802/').replace(/\/?$/,'/'),SHOT=process.argv[3];
const GOOD=['Yes, I am.','Yes, here they are.',"I'm in tenth grade.",'No. Could you show me the way?',"Got it. I'll keep it to myself.","So if I'm late, I should stop by this office first?"];
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:390,height:844},locale:'ko-KR'});const p=await ctx.newPage();
  const errs=[];p.on('pageerror',e=>errs.push(e.message));
  await p.addInitScript(()=>{try{localStorage.setItem('ns-level','null');localStorage.setItem('ca-kay','0')}catch(e){}});
  await p.goto(BASE);
  await p.waitForFunction(()=>window.__cityReady&&document.getElementById('start'),null,{timeout:90000});
  await p.waitForTimeout(800);await p.evaluate(()=>document.getElementById('start').click());
  await p.waitForFunction(()=>window.__miss&&window.__miss.M.on,null,{timeout:40000});await p.waitForTimeout(3000);
  const mh=await p.evaluate(()=>window.__miss.npcs[0].mh&&window.__miss.npcs[0].mo);
  await p.evaluate(()=>{const N=window.__miss.M.npcs[0],w=window.__walker;w.x=N.x;w.px=w.x;w.z=N.z+1.8;w.pz=w.z});   // 카운터 앞, K 맞은편으로 옮김
  await p.waitForFunction(()=>window.TALK&&TALK.on,null,{timeout:40000});
  const who=await p.evaluate(()=>document.querySelector('#talk .hd b').textContent);
  let picks=0,wrong=0;
  for(let k=0;k<200&&picks<6;k++){await p.waitForTimeout(300);
    const n=await p.$$eval('#talk .ft.pk .ch:not([disabled])',a=>a.length);if(!n)continue;
    if(picks===2&&!wrong){await p.evaluate(G=>[...document.querySelectorAll('#talk .ch:not([disabled])')].find(b=>!G.includes(b.textContent)).click(),GOOD);wrong++;await p.waitForTimeout(700);if(SHOT)await p.screenshot({path:SHOT});continue}
    await p.evaluate(G=>[...document.querySelectorAll('#talk .ch:not([disabled])')].find(b=>G.includes(b.textContent)).click(),GOOD);picks++}
  await p.waitForFunction(()=>!TALK.on,null,{timeout:20000});
  await p.waitForTimeout(2500);
  const r=await p.evaluate(()=>({room:document.body.innerText.includes('교무실'),level:LEVEL.get(),picks:TALK.picks,next:window.__miss.M.on&&window.__miss.M.on.id,keep:window.__miss.keep,done:Object.keys(window.__miss.M.done)}));
  const lv=await p.evaluate(()=>{let ups=0;addEventListener('ns-levelup',()=>ups++);LEVEL.reset();LEVEL.place([{level:1,ok:true}]);const a=LEVEL.get();for(let i=0;i<40;i++)LEVEL.gain('pick1');const b=LEVEL.get();LEVEL.gain('tr');return {a,b,ups}});   // 경험치·레벨업
  console.log(JSON.stringify({who,mh,lv,picks,wrong,...r,errs:errs.slice(0,3)}));
  await b.close()})();
