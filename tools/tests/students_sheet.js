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
 const n=await p.evaluate(async()=>{const {stuData,stuModel,stuInst,kayWalk,scene}=__stu;const V=await stuData();window.__V=V;for(const v of V)await stuModel(v.base);
   const w=__walker;__stu.STU.crowds.forEach(c=>{c.root.visible=false;c.show=()=>{}});window.__SI=[];for(const v of V){const I=stuInst(await stuModel(v.base),v);I.root.visible=false;scene.add(I.root);kayWalk(I.K,0,0);__SI.push(I)}return V.length});
 for(let i=0;i<n;i++){await p.evaluate(i=>{const {kayWalk}=__stu,w=__walker;w.P.root.visible=false;__SI.forEach((I,j)=>{I.root.visible=j===i});const I=__SI[i],d=3.4;I.root.position.set(w.x+Math.sin(w.h)*d,0,w.z+Math.cos(w.h)*d);I.root.rotation.y=w.h+Math.PI+.35;kayWalk(I.K,0,0)},i);
   await p.waitForTimeout(500);await p.screenshot({path:`${OUT}/v${String(i).padStart(2,'0')}.png`,clip:{x:95,y:150,width:200,height:520}})}}
 console.log(JSON.stringify(errs.slice(0,8)));await b.close()})();
