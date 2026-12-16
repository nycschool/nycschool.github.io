// 문법 검사(2026-12-16 dev1 재발 방지): 게임이 부르는 JS 파일과 index.html·admin/index.html 안의 <script>를 모두 node --check로 확인한다.
// 하나라도 틀리면 FAIL과 파일·줄을 보여 주고 1로 끝난다. 커밋 전에 꼭 돌린다(CLAUDE.md '커밋 전 문법 검사').
// 쓰는 법: node tools/tests/syntax.js
const fs=require('fs'),path=require('path'),{execFileSync}=require('child_process'),os=require('os');
const ROOT=path.resolve(__dirname,'..','..');
const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'syn-'));
let bad=0,n=0;
function check(file,code,label){n++;const f=path.join(tmp,'c'+n+'.js');fs.writeFileSync(f,code);
  try{execFileSync(process.execPath,['--check',f],{stdio:'pipe'})}
  catch(e){bad++;const msg=String(e.stderr||e.message).split('\n').filter(l=>l.trim()&&!/^\s+at |^Node\.js/.test(l)).slice(0,4).join('\n');console.log('FAIL '+label+'\n'+msg.replace(new RegExp(f.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),'g'),label))}}
// 1) HTML이 ?v=로 부르는 우리 JS 파일 + 안쪽 <script>
const files=new Set();
for(const h of['index.html','admin/index.html']){const p=path.join(ROOT,h);if(!fs.existsSync(p))continue;const s=fs.readFileSync(p,'utf8');
  for(const m of s.matchAll(/<script\s+src="([^"?]+)(?:\?[^"]*)?"/g)){const f=path.normalize(path.join(path.dirname(p),m[1]));if(!/\/lib\//.test(f)&&!/['+]/.test(m[1]))files.add(f)}
  let i=0;for(const m of s.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/g)){i++;const line=s.slice(0,m.index).split('\n').length;
    const pad='\n'.repeat(line-1);check(h,pad+m[1],h+' 안 스크립트 '+i+'(시작 '+line+'줄)')}}
// 2) 학교·단어·도시 코드 폴더의 JS 전부
for(const d of['school','vocab','chars','cities'])(function walk(dir){if(!fs.existsSync(dir))return;for(const e of fs.readdirSync(dir,{withFileTypes:true})){const f=path.join(dir,e.name);
  if(e.isDirectory())walk(f);else if(/\.js$/.test(e.name)&&!/map\.js$|terrain\.js$/.test(e.name))files.add(f)}})(path.join(ROOT,d));
for(const f of files){if(!fs.existsSync(f)){bad++;console.log('FAIL 없는 파일: '+path.relative(ROOT,f));continue}check(f,fs.readFileSync(f,'utf8'),path.relative(ROOT,f))}
fs.rmSync(tmp,{recursive:true,force:true});
console.log(bad?`FAIL ${bad}개 (검사 ${n}개)`:`OK 문법 검사 ${n}개 통과`);process.exit(bad?1:0);
