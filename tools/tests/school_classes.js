/* 수업 3과목(school/missions.js english·history·korean, 2026-12-16 ET2) 시험: LOCKDOWN을 끝낸 것으로 두고 교실 101에 들어가 선생님(실제 모델) 수업을 끝까지 → 교실을 나갔다 들어오면 다음 수업
   사용: node tools/tests/school_classes.js [주소] [shot 앞부분]   (저장소 맨 위에서 python3 -m http.server 8802 --bind 127.0.0.1) */
const {chromium}=require('playwright');
const BASE=(process.argv[2]||'http://127.0.0.1:8802/').replace(/\/?$/,'/'),SHOT=process.argv[3];
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:390,height:844}})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
  await p.addInitScript(()=>{localStorage.setItem('ns-level',JSON.stringify({level:5,xp:0}));localStorage.setItem('ca-kay','0')});
  await p.goto(BASE+'?hour=10&wx=clear');await p.waitForFunction(()=>window.__cityReady&&document.getElementById('start'),null,{timeout:90000});
  await p.evaluate(()=>document.getElementById('start').click());await p.waitForFunction(()=>window.__miss&&window.__walker,null,{timeout:40000});await p.waitForTimeout(1500);
  await p.evaluate(()=>{const M=window.__miss.M;M.done.office=1;M.done.lockdown=1;if(TALK.on)TALK.close(false);M.on=null});   // 첫날 장면은 끝낸 것으로
  const go=(u,s)=>p.evaluate(([u,s])=>{const w=window.__walker;w.x=21.25-u;w.z=372.03+s;w.px=w.x;w.pz=w.z;w.y=0},[u,s]);
  const OK=await p.evaluate(()=>SCHOOL_MISSIONS.flatMap(m=>m.steps.flatMap(s=>s.npc&&s.npc.talk?s.npc.talk.steps.filter(t=>t.pick).flatMap(t=>t.pick.opts.filter(o=>o.ok).map(o=>o.t)):[])));
  const out=[];
  for(const id of ['english','history','korean','english2','history2','korean2','english3','history3','korean3']){
    await go(12,7.5);await p.waitForTimeout(600);
    const call=await p.evaluate(()=>{const g=document.getElementById('tgoal');return g&&!g.hidden?g.innerText.replace(/\n/g,' '):''});
    await go(12,14);
    await p.waitForFunction(()=>TALK.on,null,{timeout:20000}).catch(()=>{});
    const r={id,call,who:await p.evaluate(()=>TALK.on?document.querySelector('#talk .hd b').textContent:'-'),mh:await p.evaluate(()=>window.__miss.npcs.map(n=>n.mh).join())};let shot=0;
    for(let k=0;k<160&&await p.evaluate(()=>TALK.on);k++){await p.waitForTimeout(250);
      const st=await p.evaluate(()=>TALK.state);
      if(await p.$$eval('#talk .ft.pk .ch:not([disabled])',a=>a.length)){if(SHOT&&!shot++)await p.screenshot({path:SHOT+'_'+id+'.png'});await p.evaluate(O=>[...document.querySelectorAll('#talk .ch:not([disabled])')].find(b=>O.includes(b.textContent)).click(),OK);await p.waitForTimeout(300)}
      else if(st&&st.me){const h=await p.evaluate(()=>(document.querySelector('#talk .hint').textContent.match(/“(.*)”/)||[])[1]);if(h){await p.evaluate(t=>TALK.say(t),h);await p.waitForTimeout(400)}}}
    await p.waitForTimeout(2500);r.done=await p.evaluate(i=>!!window.__miss.M.done[i],id);out.push(r)}
  console.log(JSON.stringify(out),JSON.stringify({lv:await p.evaluate(()=>[LEVEL.get(),JSON.parse(localStorage.getItem('ns-level')).xp]),errs:errs.slice(0,3)}));
  await b.close()})();
