// 배포 뒤 실제 주소 점검(2026-12-16 미고PO5가 이 게임에 맞게 고침: 차 없음·학교에서 걷기로 시작).
// 사용: node tools/tests/live4.js [주소]  (기본 https://nycschool.github.io/). 사진은 지금 폴더에 live4_*.png
// 보는 것: 화면 버전 표기(#ver)와 index.html VERSION, 페이지 오류·404, 걷기 시작(학교 1층), 앞으로 걸으면 움직이는지, 학교 표시창
const {chromium}=require('playwright');
const BASE=(process.argv[2]||'https://nycschool.github.io/').replace(/\/?$/,'/');
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});let bad=0;
for(const [name,o] of [['PC',{viewport:{width:1000,height:580}}],['PHONE',{viewport:{width:390,height:844},hasTouch:true,isMobile:true}]]){
  const ctx=await b.newContext(Object.assign({deviceScaleFactor:1},o)),p=await ctx.newPage(),errs=[];
  p.on('pageerror',e=>errs.push(e.message));p.on('response',r=>{if(r.status()>=400&&!/favicon/.test(r.url()))errs.push(r.status()+' '+r.url())});
  await p.route(/open-meteo|script\.google|googleusercontent/,r=>r.abort());
  await p.addInitScript(()=>{try{localStorage.setItem('ns-welcomed','1');localStorage.setItem('ca-player',JSON.stringify({char:'jamie',pid:'qa0',name:'ClaudeTest',sent:1}))}catch(e){}});   // 닉네임 ClaudeTest(통계에서 빠짐)
  await p.goto(BASE+'?v='+Date.now(),{waitUntil:'load',timeout:90000});
  await p.waitForSelector('#tapStart',{state:'visible',timeout:60000}).catch(()=>{});await p.click('#tapStart').catch(()=>{});await p.waitForTimeout(800);
  const ver=(await p.textContent('#ver').catch(()=>''))||'',code=await p.evaluate(()=>fetch('index.html?n='+Date.now()).then(r=>r.text()).then(s=>(s.match(/VERSION='([^']+)'/)||[])[1]||'').catch(()=>''));
  await p.click('#start').catch(()=>{});
  const ok=await p.waitForFunction(()=>window.__walker&&__walker.P&&__walker.P.K,null,{timeout:120000}).then(()=>1,()=>0);
  await p.waitForTimeout(4000);let moved=0,hud='';
  if(ok){const a=await p.evaluate(()=>[__walker.x,__walker.z]);await p.keyboard.down('ArrowUp');await p.waitForTimeout(2000);await p.keyboard.up('ArrowUp');
    const c=await p.evaluate(()=>[__walker.x,__walker.z]);moved=Math.hypot(c[0]-a[0],c[1]-a[1]);hud=await p.evaluate(()=>{const h=document.querySelector('#schHud');return h&&h.offsetParent?h.textContent:''})}
  await p.screenshot({path:'live4_'+name.toLowerCase()+'.png'});
  const pass=ok&&moved>.5&&!!code&&ver.includes(code)&&!errs.length;if(!pass)bad++;
  console.log((pass?'OK  ':'FAIL')+' '+name+' | 버전 '+code+' | 표기 '+JSON.stringify(ver)+' | 걷기 '+(ok?'시작':'안 됨')+' | 움직인 거리 '+moved.toFixed(1)+'m | 학교 '+JSON.stringify(hud)+' | 오류 '+JSON.stringify(errs.slice(0,5)));
  await ctx.close()}
await b.close();console.log(bad?'FAIL '+bad:'ALL OK');process.exit(bad?1:0)})();
