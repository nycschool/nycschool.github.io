const {chromium}=require('playwright');const fs=require('fs');const [S,TS]=process.argv.slice(2);
const NM=JSON.parse(fs.readFileSync(S+'/nm.json','utf8'));const ALL=fs.readFileSync(S+'/hairlist.txt','utf8').trim().split('\n');
const K=fs.readFileSync(S+'/keep3.txt','utf8').trim().split('\n');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:2});
for(const [D,T] of [['hf','F3 남학생'],['he','E2 여학생']]){const hs=K.filter(x=>x.startsWith(D+'/')).map(x=>x.split('/')[1]);const per=6,pg=Math.ceil(hs.length/per);
 for(let k=0;k<pg;k++){const rows=hs.slice(k*per,(k+1)*per).map(h=>{const im=j=>'data:image/png;base64,'+fs.readFileSync(`${S}/${D}/${h}/t_000${j}.png`).toString('base64');
  return `<div class=l><b>${ALL.indexOf(h)+1}</b> ${NM[h]||h}</div><div class=r><img src="${im(1)}"><img src="${im(2)}"><img src="${im(3)}"></div>`}).join('');
 await p.setContent(`<style>body{margin:0;background:#1c2a5e;color:#fff;font-family:sans-serif;padding:8px 16px;box-sizing:border-box;width:390px;height:844px}h1{font-size:13px;margin:0 0 2px}
 .l{font-size:12px;margin:3px 0 2px}.l b{background:#c8a24a;color:#1c2a5e;border-radius:3px;padding:0 5px}.r{display:grid;grid-template-columns:1fr 1fr 1fr;gap:4px}
 .r img{width:100%;height:104px;object-fit:cover;object-position:50% 28%;border-radius:5px;display:block}</style><h1>${T} · 머리 모양 정면·옆·뒤 (${k+1}/${pg})</h1>${rows}`);
 await p.screenshot({path:`${S}/hsheet3/${D}_3view_${k+1}_${TS}.png`})}}
await b.close()})();
