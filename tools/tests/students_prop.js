// 학생 소품·변형 후보 사진(2026-12-16 학생들4): 서버(8802) 켜고 CANDS='[{"i":변형번호,"prop":{"k":"scarf","c":"#3e0d14"},"v":{바꿀 값}}]' [D=거리 RT=돌림 CLIP=json] node tools/tests/students_prop.js <폴더> → c0.png~
// 학생 조연 변형 사진(2026-12-15 학생들2): 서버(8802)를 켜고 node tools/tests/students_sheet.js <출력 폴더> [sheet|school]. sheet: 변형마다 복도에서 한 명씩 찍음(v00~), school: 학교 복도 학생 모습
const {chromium}=require('playwright');const fs=require('fs');const OUT=process.argv[2];const MODE=process.argv[3]||'sheet';
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 const ctx=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2,hasTouch:true,isMobile:true});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(/student|Error/i.test(m.text()))errs.push(m.text())});
 await p.route(/fonts\.|open-meteo|script\.google|googleusercontent/,r=>r.abort());
 await p.addInitScript(()=>{try{localStorage.setItem('ca-player',JSON.stringify({char:'jamie',pid:'qa0',name:'ClaudeTest',sent:1}))}catch(e){}});
 await p.goto('http://127.0.0.1:8802/?hour=14&wx=clear');
 await p.waitForSelector('#tapStart',{state:'visible',timeout:60000}).catch(()=>{});await p.click('#tapStart').catch(()=>{});await p.waitForTimeout(800);await p.click('#start').catch(()=>{});
 await p.waitForFunction(()=>{const L=document.querySelector('#loading');return !L||L.hidden},null,{timeout:90000,polling:100}).catch(()=>{});await p.waitForTimeout(3000);
 console.log(errs);console.log(await p.evaluate(()=>JSON.stringify({w:!!window.__walker,P:!!(window.__walker&&__walker.P),K:!!(window.__walker&&__walker.P&&__walker.P.K),hall:typeof HALL!=='undefined'&&HALL.on})));await p.waitForFunction(()=>window.__walker&&__walker.P&&__walker.P.K,null,{timeout:60000});
 await p.evaluate(()=>{const U=__stu;if(U.hall.on)U.hallLeave();const w=__walker;w.x=21.25;w.z=372.03+8.2;w.y=0;w.h=w.camYaw=Math.PI/2;w.px=w.x;w.pz=w.z});
 await p.click('#b-view').catch(()=>{});await p.addStyleTag({content:'#toast,.toast,#banner,#news,#bigmsg{display:none!important}'}).catch(()=>{});await p.waitForTimeout(6000);
 if(MODE==='school'){for(const [i,yaw] of [[0,Math.PI/2],[1,-Math.PI/2],[2,0]]){await p.evaluate(y=>{__walker.h=__walker.camYaw=y},yaw);await p.waitForTimeout(1500);await p.screenshot({path:`${OUT}/school_${i}.png`})}
   console.log(await p.evaluate(()=>JSON.stringify({vis:__stu.STU.mats.length,tri:__stu.renderer.info.render.triangles,calls:__stu.renderer.info.render.calls})));}

 else{
 const C=JSON.parse(process.env.CANDS);const D=+(process.env.D||2.2),RT=+(process.env.RT||.35),CL=JSON.parse(process.env.CLIP||'{"x":70,"y":120,"width":250,"height":420}');
 await p.evaluate(async()=>{const {stuData,stuModel}=__stu;window.__V=await stuData();__stu.STU.crowds.forEach(c=>{c.root.visible=false;c.show=()=>{}})});
 await p.addStyleTag({content:'body *{visibility:hidden!important} canvas{visibility:visible!important}'});await p.evaluate(()=>{window.__CAMFRONT=1});for(const [k,c] of C.entries()){await p.evaluate(async([c,D,RT])=>{const {stuModel,stuInst,kayWalk,scene}=__stu,w=__walker;if(window.__CI)scene.remove(__CI.root);w.P.root.visible=false;const v=Object.assign({},__V[c.i],{prop:c.prop||null},c.v||{});if(c.cfg){Object.assign(__stu.STU,c.cfg);const M0=await stuModel(__V[c.i].base);M0.MC={};M0.EY={}}const I=window.__CI=stuInst(__stu.stuLoad?await __stu.stuLoad(v):await stuModel(v.base),v);scene.add(I.root);const cm=__stu.camera;if(cm&&window.__CAMFRONT){const f=new THREE.Vector3();cm.getWorldDirection(f);const t=cm.position.clone().addScaledVector(f,D);I.root.position.set(t.x,t.y-1.55*(I.K.hs||1),t.z);I.root.rotation.y=Math.atan2(-f.x,-f.z)+RT}else{I.root.position.set(w.x+Math.sin(w.h)*D,0,w.z+Math.cos(w.h)*D);I.root.rotation.y=w.h+Math.PI+RT;}kayWalk(I.K,0,0)},[c,D,RT]);
   await p.waitForTimeout(700);await p.screenshot({path:`${OUT}/c${k}.png`,clip:CL})}}
 console.log(JSON.stringify(errs.slice(0,8)));await b.close()})();
