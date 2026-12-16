// 커밋 전 문법 검사 훅(2026-12-16 dev1 재발 방지, .claude/settings.json PreToolUse).
// 클로드가 Bash로 git commit을 하려 하면 tools/tests/syntax.js를 돌리고, 틀리면 커밋을 막는다(종료 코드 2 = 막기, 이유는 클로드에게 보임).
let s='';process.stdin.on('data',d=>s+=d).on('end',()=>{let c='';try{c=JSON.parse(s).tool_input.command||''}catch(e){process.exit(0)}
  if(!/\bgit\b[^;&|]*\bcommit\b/.test(c))process.exit(0);
  const path=require('path'),{spawnSync}=require('child_process');
  const r=spawnSync(process.execPath,[path.join(__dirname,'syntax.js')],{encoding:'utf8'});
  if(r.status===0)process.exit(0);
  process.stderr.write('커밋 막음: 문법 오류가 있습니다. 고친 뒤 다시 커밋하세요.\n'+(r.stdout||'').split('\n').slice(-12).join('\n'));process.exit(2)});
