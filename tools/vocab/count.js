// 대사 속 단어장 단어 세기. 사용: node tools/vocab/count.js <대사파일...>  (예: docs/*_LINES.md)
// 단어장: vocab/words.js  [단어, 뜻, 난이도(1·2·3)]. 단어 변형(-s,-ed,-ing 등)은 어간으로 맞춰 센다.
const fs=require('fs'),path=require('path');
global.window={};require(path.join(__dirname,'../../vocab/words.js'));
const W=window.WORDS,idx=new Map();W.forEach((w,i)=>idx.set(w[0].toLowerCase(),i));
function stems(t){const o=[t];
 if(t.endsWith('ies'))o.push(t.slice(0,-3)+'y');
 if(t.endsWith('es'))o.push(t.slice(0,-2));
 if(t.endsWith('s'))o.push(t.slice(0,-1));
 if(t.endsWith('ed')){o.push(t.slice(0,-2));o.push(t.slice(0,-1))}
 if(t.endsWith('ing')){o.push(t.slice(0,-3));o.push(t.slice(0,-3)+'e')}
 if(t.endsWith('ly'))o.push(t.slice(0,-2));
 return o}
const cnt=new Array(W.length).fill(0);
for(const f of process.argv.slice(2)){
 const txt=fs.readFileSync(f,'utf8').toLowerCase().match(/[a-z]+(?:'[a-z]+)?/g)||[];
 for(const t of txt)for(const s of stems(t)){if(idx.has(s)){cnt[idx.get(s)]++;break}}}
const lv=[1,2,3].map(l=>{const ids=W.map((w,i)=>i).filter(i=>W[i][2]==l);
 return{l,total:ids.length,used:ids.filter(i=>cnt[i]>0).length,miss:ids.filter(i=>!cnt[i]).map(i=>W[i][0])}});
lv.forEach(x=>console.log('난이도'+x.l+': '+x.used+'/'+x.total+'개 등장'));
if(process.env.MISS)lv.forEach(x=>console.log('난이도'+x.l+' 안 나온 단어:',x.miss.join(' ')));
