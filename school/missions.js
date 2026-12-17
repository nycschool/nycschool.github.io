/* 학교 대화 미션 내용(2026-12-15 학교PO3). 엔진은 index.html '학교 대화 미션', 대화 창은 school/talk.js
   게임 주목적: 비영어권 학생의 영어 학습. 학생이 다가와 말을 걸고, 마이크로 영어 대답해서 미션을 푼다. 미션은 흥미진진하게(사용자 요청)
   좌표 u·s: 학교 좌표(cities/manhattan/extras.js 학교 블록). 복도 s≈8, 카페테리아 u≈-13.8 s 10~28, 옆 통로 u≈3.5 s 10~22, 강당 u 1.5~18.5 s 22~36(무대 s 31~, 의자 s 22.6~29.4, 왼쪽 통로 u<5.4·가운데 통로 u≈11.5)
   인물: 주인공은 제이미(docs/WORLD.md). 크리스(제이미 절친·문제아)·레이첼·케이트. 넷 다 10학년이고 서로 반말 */
/* 레벨별 대사(2026-12-15 ET2): 단계에 easy:{…}(레벨 1~3)·hard:{…}(레벨 8~10)를 붙이면 그 레벨대에서 바꿔 씀(4~7은 원래 문장). me의 ok는 원래 ok에 더해짐. school/talk.js band() */
const CLASSCAM={p:[14.1,18.4,1.25],l:[14.1,22,1.25]};   // 수업 대화 카메라(학교 좌표 u,s,높이): 선생님 상반신은 오른쪽, 칠판 글은 그 왼쪽(2026-12-16 ET3, 시안 A)
/* 교무실 K 레벨 테스트 결과 안내(2026-12-17 ET3 사용자 요청): 입문·초급(단어 레벨 1~3)으로 판정되면 자국어로 앞으로의 진행을 알려 줌 */
function KRESULT(picks){const L=window.LEVEL;if(!L)return null;const lv=L.score(picks||[]);if(lv>3)return null;const i=L.info(L.startStep(lv)),tn=i?i.name+(i.div?' '+i.div:''):'',st=lv<=1?['beginner','입문']:['elementary','초급'];
  return{npc:"Test done! You're at the "+st[0]+" stage ("+tn+"). Don't worry. From now on, people will talk to you with easy sentences and a slow voice. Tap 'Translate' under a bubble to see the meaning. If speaking is hard, you can tap the yellow sentence. When you get better, come back to K in the front office for a promotion match.",
    ko:"테스트 끝! 지금은 "+st[1]+" 단계예요("+tn+"). 걱정 마세요. 앞으로 대사는 쉬운 문장과 느린 목소리로 나와요. 말풍선 아래 '번역보기'를 누르면 뜻을 볼 수 있어요. 말하기가 어려우면 노란 문장을 눌러도 돼요. 실력이 쌓이면 교무실 K에게 다시 오세요. 승급전을 볼 수 있어요."}}
/* K에게 다시 가면 승급전(2026-12-17 ET3 사용자 요청: 레벨 테스트 뒤 K를 찾아가면 승급 심사). 승급전 규칙은 vocab/level.js promoMatch(PD3) */
let kPromoGo=0;
function KPROMO(){const L=window.LEVEL,i=L.info(L.step()+1),a=L.name(),b=i?i.name+(i.div?' '+i.div:''):'';
  return{after:()=>{if(kPromoGo){kPromoGo=0;setTimeout(()=>L.promoMatch(),600)}},steps:[
    {npc:"Hi again! You're ready for your promotion match. Do you want to take it now?",ko:"또 왔네! 승급전 볼 준비가 됐구나. 지금 볼래?",easy:{npc:"Hi again! Do you want your promotion match now?",ko:"또 왔네! 지금 승급전 볼래?"}},
    {nat:1,guide:1,npc:"Promotion match: "+a+" → "+b+". Answer 2 of 3 questions to move up.",ko:"승급전: "+a+" → "+b+". 질문 3개 중 2개를 맞히면 올라가요."},
    {pick:{free:1,opts:[{t:"Yes, let's do it!",ok:true,wait:go=>{kPromoGo=1;go()},then:[{npc:"Good luck!",ko:"행운을 빌어!"}]},{t:"Not now.",ok:true,then:[{npc:"Okay. Come back anytime!",ko:"알겠어. 언제든 다시 와!"}]}]}}]}}
window.SCHOOL_MISSIONS=[
{id:'welcome',tag:'WELCOME',start:{u:-10,s:8,r:7},skip:()=>!(window.ACCOUNT&&ACCOUNT.askFirst),   // 첫 접속(2026-12-16 dev1, 사용자 요청): 담당 선생님 픽시가 "전에 온 적 있어요?" → 예면 로그인(이메일 + 메일 숫자 4개, school/account.js)
 steps:[
  {goal:'May Parker wants to talk to you',ko:'메이 파커 선생님이 말을 걸어요',   /* 담당 선생님 픽시 → 메이 파커(2026-12-17 FD4 사용자 요청, 모델은 시티 아케이드 chars/maypark d50bacf에서 복사) */
   npc:{kind:'kstaff',mh:'maypark',who:'May Parker',sub:'담당 선생님',face:'#f0d2c0',hair:'#5a3a28',u:-3.6,s:8.4,h:Math.PI/2,come:true,r:9,near:1.35,csp:1.5,view:{b:0,s:.1,h:1.72,l:1.5}/* 메이 키에 맞춘 대화 카메라 B(2026-12-17 FD4 사용자 선택 2) */,expr:{'mouth-corner-puller':.7,'mouth-elevation':.1,'eye-left-slit':.2,'eye-right-slit':.2,'eyebrows-left-extern-up':.2,'eyebrows-right-extern-up':.2}/* 메이 표정 C 따뜻한 미소(2026-12-17 FD4 사용자 선택 3) */,   /* 미고PO5(6m 떨어져 서 있다 1.5m/초로 걸어와 말 걸기, 예전 u:-7.6,r:4) + FD3 시안 C(어깨 위 카메라 view, 다가오는 거리 near 1.15). 배포 세션이 두 브랜치를 합침 2026-12-16 */   /* 2026-12-16 미고PO5(사용자: 앞으로 튀어나와 박을 뻔하다 뒤로 감): 1인칭에서 1.15m까지 온 뒤 카메라가 0.2m 물러나던 것 → 1.35m에서 서고 카메라는 제자리(b 0). 화면 속 거리는 시안 C와 같음(약 1.35m) */
    talk:{native:true,after:()=>window.ACCOUNT&&ACCOUNT.seen(),steps:[   /* native: 처음부터 자국어(2026-12-16 FD3) */
     {npc:"Hi there! I'm May Parker, your homeroom teacher. I help new students find their way.",ko:"안녕! 난 메이 파커, 너의 담당 선생님이야. 새로 온 학생들 길 안내를 맡고 있어."},
     {npc:"Have you been to this school before?",ko:"전에 이 학교에 와 본 적 있니?"},
     {pick:{free:1,opts:[
       {t:"Yes, I have an account.",ko:"응, 계정 있어요",ok:true,wait:go=>window.ACCOUNT?ACCOUNT.ask(go):go('no'),
        in:[{npc:"You're logged in! Your progress will be saved. Now go see K at the front office.",ko:"로그인됐어! 이제 진행이 저장돼. 교무실의 K에게 가 봐."}],   // 저장 내용이 있는 계정이면 이 줄 전에 받은 내용으로 새로 시작
        no:[{npc:"No problem. You can log in later from the pause menu. First, go see K at the front office!",ko:"괜찮아. 나중에 일시정지 메뉴에서 로그인할 수 있어. 먼저 교무실의 K에게 가 봐!"}]},
       {t:"No, this is my first time.",ko:"아니요, 처음이에요",ok:true,then:[   // 처음이면 가입할지 한 번 더 묻기(2026-12-16 미고PO5 사용자 요청)
         {npc:"Welcome! Do you want to make an account? Then your progress is saved.",ko:"환영해! 계정을 만들래? 그러면 진행이 저장돼."},
         {pick:{free:1,opts:[
           {t:"Yes, sign me up.",ko:"네, 가입할래요",ok:true,wait:go=>window.ACCOUNT?ACCOUNT.open('save',r=>go(r==='in'?'in':'no')):go('no'),
            in:[{npc:"Done! Your progress will be saved. Now go to the front office. K will register you.",ko:"됐어! 이제 진행이 저장돼. 교무실로 가 봐. K가 등록해 줄 거야."}],
            no:[{npc:"That's okay. You can sign up later from the pause menu. Go to the front office. K will register you.",ko:"괜찮아. 나중에 일시정지 메뉴에서 가입할 수 있어. 교무실로 가 봐. K가 등록해 줄 거야."}]},
           {t:"Maybe later.",ko:"나중에 할게요",ok:true,then:[{npc:"No problem. You can sign up anytime from the pause menu. Go to the front office. K will register you.",ko:"괜찮아. 일시정지 메뉴에서 언제든 가입할 수 있어. 교무실로 가 봐. K가 등록해 줄 거야."}]}]}}]}]}}]}}}],
 end:{title:'Welcome',sub:'담당 선생님 메이 파커'}},
{id:'office',tag:'FIRST DAY',start:{u:-10,s:8,r:7},skip:()=>!!(window.LEVEL&&LEVEL.has()),   // 등교 첫날 교무실(2026-12-15 ET2, 사용자 선택: 시안 A·직원 K). 대답 고르기로 처음 영어 레벨을 정한다(lv 낮은 질문→높은 질문). 레벨이 이미 있으면 건너뜀
 steps:[
  {goal:'Check in with K at the front office',ko:'교무실 직원 K에게 등록하세요',
   npc:{kind:'kstaff',mh:'kay',who:'K',sub:'교무실 직원',face:'#e8bfa0',hair:'#c9a46a',u:-11,s:1.9,h:0,come:false,r:2.6,stay:true,again:()=>window.LEVEL&&LEVEL._promo()?KPROMO():{steps:[{nat:1,npc:"Hi again! Do you need anything? Room 305 is on the third floor.",ko:"또 왔네! 필요한 거 있니? 305호는 3층이야.",easy:{npc:"Hi again! Room 305 is on the third floor.",ko:"또 왔네! 305호는 3층이야."},hard:{npc:"Back again? If you get turned around, Room 305 is up on the third floor.",ko:"또 왔어? 길 헤매면, 305호는 3층에 있어."}}]},   // 승급전 대기 중이면 K가 승급전을 권함(2026-12-17 ET3 사용자 요청)
    talk:{after:r=>window.LEVEL&&LEVEL.place(r),help:1,stopAfter:3,stop:[{npc:"That's okay! Let's stop the questions here.",ko:"괜찮아! 질문은 여기까지 하자."}],steps:[   /* help: '질문이 이해가 안 돼요' 보기, stopAfter: 3문항 연속 못 하면 res 단계로(2026-12-17 ET3 사용자 요청) */   /* 레벨 테스트는 영어, 진행 안내(nat:1)만 자국어(2026-12-16 FD3) */
     /* 레벨 테스트 전 케이의 계정 질문은 뺌(2026-12-17 FD4 사용자: 케이는 레벨 테스트가 끝난 뒤에만 묻는다, 계정 질문은 최대 2번 = 담당 선생님 1번 + 케이 1번) */
     {npc:"Good morning! You look a little lost. Are you the new student?",ko:"좋은 아침! 좀 헤매는 것 같네. 새로 온 학생이니?"},
     {nat:1,guide:1,npc:"From now on, please answer my questions in English. This talk is your English level test. If you don't understand a question, tap “I don't understand the question.”",ko:"지금부터 K의 질문에 영어로 답해 주세요. 이 대화가 영어 실력 테스트를 대신해요. 모르는 질문은 '질문이 이해가 안 돼요'를 누르면 돼요."},   // 시작 안내(자국어 노란 말풍선, 2026-12-17 ET3)
     {pick:{free:1,opts:[{t:"OK!",ok:true}]}},
     {pick:{lv:1,opts:[{t:"Yes, I am.",ok:true},{t:"Good night!",re:"Good night? It's eight in the morning!",ko:"잘 자라고? 지금 아침 8시야!"},{t:"I am a teacher.",re:"Oh? You look a little young for that!",ko:"어머? 선생님이라기엔 좀 어려 보이는데!"}]}},
     {npc:"Welcome! I'm K from the front office. Do you have your transfer papers?",ko:"환영해! 난 교무실의 K야. 전학 서류 가져왔니?"},
     {pick:{lv:2,opts:[{t:"Yes, here they are.",ok:true},{t:"I'm fifteen years old.",re:"Good to know... but I asked about your papers.",ko:"알아 둘게… 근데 난 서류를 물어봤어."},{t:"No, thank you. I'm full.",re:"Full? I didn't offer you any food, sweetie!",ko:"배부르다고? 먹을 걸 준 적 없는데!"}]}},
     {npc:"Thanks. Which grade are you in?",ko:"고마워. 몇 학년이니?"},
     {pick:{lv:4,opts:[{t:"I'm in tenth grade.",ok:true},{t:"I'm in the gym.",re:"Ha, no, you're in the hallway. I mean, what year are you?",ko:"하하, 여긴 복도야. 몇 학년이냐는 거야."},{t:"My grade was an A.",re:"Impressive! But I meant your school year.",ko:"대단한데! 근데 학년을 물어본 거야."}]}},
     {npc:"Your homeroom is Room 305, with Mr. Harris. Do you know where that is?",ko:"담임 교실은 305호, 해리스 선생님 반이야. 어딘지 아니?"},
     {pick:{lv:6,opts:[{t:"No. Could you show me the way?",ok:true},{t:"Yes, I'm Mr. Harris.",re:"You are? Then who's teaching your class?",ko:"네가? 그럼 너희 반은 누가 가르치니?"},{t:"Room 305 is my favorite.",re:"Your favorite? You haven't even seen it yet!",ko:"제일 좋아한다고? 아직 가 보지도 않았잖아!"}]}},
     {nat:1,npc:"Sure, it's on the third floor.",ko:"그래, 3층이야."},   /* 진행 안내만 자국어. 뒷부분은 다음 레벨 문제의 답이 되므로 영어(2026-12-16 FD3) */
     {npc:"And here's your locker combination. Please don't share it with anyone.",ko:"그리고 이건 사물함 비밀번호야. 아무한테도 알려 주지 마."},
     {pick:{lv:8,opts:[{t:"Got it. I'll keep it to myself.",ok:true},{t:"Sure, I'll tell everyone.",re:"Everyone?! That's exactly what I asked you not to do.",ko:"모두한테?! 그게 바로 하지 말라는 거야."},{t:"Can I share my lunch with you?",re:"That's sweet, but I was talking about your locker code.",ko:"고맙지만, 사물함 번호 얘기였어."}]}},
     {npc:"One more thing. If you're ever late, you have to sign in here first and get a tardy slip.",ko:"하나 더. 지각하면 먼저 여기서 이름 적고 지각 확인증을 받아야 해."},
     {pick:{lv:10,opts:[{t:"So if I'm late, I should stop by this office first?",ok:true},{t:"So I can skip class if I'm late?",re:"Nice try. Nobody skips class here.",ko:"좋은 시도였어. 여기선 아무도 수업 안 빠져."},{t:"So the office opens late?",re:"No, the office opens early. You should come on time!",ko:"아니, 교무실은 일찍 열어. 너는 제시간에 와야지!"}]}},
     {res:1,nat:1,guide:1,fn:KRESULT},   // 결과 안내: 입문·초급으로 판정되면 자국어로(2026-12-17 ET3 사용자 요청). 아니면 건너뜀
     {if:()=>!!(window.LEVEL&&LEVEL.score(TALK.picks)<=3),pick:{free:1,opts:[{t:"OK!",ok:true}]}},
     /* 계정 묻기 2번째(마지막, 2026-12-17 FD4): 이메일을 등록해야 등급 결과가 왼쪽 위에 표시된다고 안내(사용자 선택 1). 입문·초급(단어 레벨 1~3)은 자국어, 그 위는 영어. 로그인 안 했을 때만 */
     {if:()=>!!(window.ACCOUNT&&ACCOUNT.on&&!ACCOUNT.state&&window.LEVEL&&LEVEL.score(TALK.picks)<=3),nat:1,npc:"You're all registered. If you register your email, your level result will show at the top left. Your progress will be saved, too. Do you want to register?",ko:"등록 끝났어. 이메일을 등록하면 등급 결과가 왼쪽 위에 표시돼. 진행도 저장되고. 등록할래?"},
     {if:()=>!!(window.ACCOUNT&&ACCOUNT.on&&!ACCOUNT.state&&window.LEVEL&&LEVEL.score(TALK.picks)<=3),pick:{free:1,nat:1,opts:[
       {t:"Yes, register my email.",ko:"네, 등록할래요",ok:true,wait:go=>window.ACCOUNT?ACCOUNT.open('save',r=>go(r==='in'?'in':'no')):go('no'),
        in:[{nat:1,npc:"Done! When we finish talking, check your level at the top left.",ko:"됐어! 대화가 끝나면 왼쪽 위에서 등급을 확인해 봐."}],
        no:[{nat:1,npc:"That's okay. You can register anytime from the pause menu. Then your level will show at the top left.",ko:"괜찮아. 일시정지 메뉴에서 언제든 등록할 수 있어. 그러면 등급이 왼쪽 위에 표시돼."}]},
       {t:"Maybe later.",ko:"나중에 할게요",ok:true,then:[{nat:1,npc:"Okay. You can register anytime from the pause menu. Then your level will show at the top left.",ko:"알겠어. 일시정지 메뉴에서 언제든 등록할 수 있어. 그러면 등급이 왼쪽 위에 표시돼."}]}]}},
     {if:()=>!!(window.ACCOUNT&&ACCOUNT.on&&!ACCOUNT.state&&window.LEVEL&&LEVEL.score(TALK.picks)>3),npc:"You're all registered. If you register your email, your level result will show at the top left. Your progress will be saved, too. Do you want to register?",ko:"등록 끝났어. 이메일을 등록하면 등급 결과가 왼쪽 위에 표시돼. 진행도 저장되고. 등록할래?"},
     {if:()=>!!(window.ACCOUNT&&ACCOUNT.on&&!ACCOUNT.state&&window.LEVEL&&LEVEL.score(TALK.picks)>3),pick:{free:1,opts:[
       {t:"Yes, register my email.",ko:"네, 등록할래요",ok:true,wait:go=>window.ACCOUNT?ACCOUNT.open('save',r=>go(r==='in'?'in':'no')):go('no'),
        in:[{npc:"Done! When we finish talking, check your level at the top left.",ko:"됐어! 대화가 끝나면 왼쪽 위에서 등급을 확인해 봐."}],
        no:[{npc:"That's okay. You can register anytime from the pause menu. Then your level will show at the top left.",ko:"괜찮아. 일시정지 메뉴에서 언제든 등록할 수 있어. 그러면 등급이 왼쪽 위에 표시돼."}]},
       {t:"Maybe later.",ko:"나중에 할게요",ok:true,then:[{npc:"Okay. You can register anytime from the pause menu. Then your level will show at the top left.",ko:"알겠어. 일시정지 메뉴에서 언제든 등록할 수 있어. 그러면 등급이 왼쪽 위에 표시돼."}]}]}},
     {npc:"Perfect. Welcome to our school! Oh, and stay close to your friends today. Something feels... off.",ko:"좋아. 우리 학교에 온 걸 환영해! 아, 그리고 오늘은 친구들 곁에 있어. 뭔가… 이상해."}]}}}],
 end:{title:'Checked in',sub:'First day · 교무실 등록 끝'}},
{id:'lockdown',tag:'LOCKDOWN',start:{u:-10,s:8,r:7},
 steps:[
  {goal:'Someone is running toward you',ko:'누가 이쪽으로 뛰어와요',
   npc:{kind:'chris',who:'Chris',sub:'10학년 · Jamie 절친',face:'#e6b48e',hair:'#2a1a10',u:-1,s:8,h:Math.PI/2,come:true,r:10,
    talk:{steps:[
     {npc:"Dude! Every door in the school just locked. Nobody can get out.",ko:"야! 학교 문이 전부 방금 잠겼어. 아무도 못 나가.",easy:{npc:"Hey! All the doors are locked. We can't go out.",ko:"야! 문이 다 잠겼어. 나갈 수가 없어."},hard:{npc:"Dude, the whole building just went into lockdown. Every single exit is sealed shut.",ko:"야, 건물 전체가 방금 봉쇄됐어. 출구가 하나도 빠짐없이 꽉 막혔어."}},
     {me:{hint:"What? Who did it?",ko:"뭐? 누가 그랬어?",ok:["What? Who did it?","Who did it?","What happened?","Who did that?","Who locked the doors?"]},easy:{me:{hint:"Who did it?",ko:"누가 그랬어?",ok:["Who did it?"]}},hard:{me:{hint:"Wait, seriously? Who's behind this?",ko:"잠깐, 진짜? 누가 이런 거야?",ok:["Who's behind this?", "Who is behind this?"]}}},
     {npc:"No idea. And listen... that creepy music on the speakers? Someone hacked the sound system.",ko:"몰라. 그리고 들어 봐… 스피커에서 나오는 저 소름 끼치는 음악? 누가 음향 시스템을 해킹했어.",easy:{npc:"I don't know. And listen. Someone is playing scary music on the speakers.",ko:"몰라. 그리고 들어 봐. 누가 스피커로 무서운 음악을 틀고 있어."},hard:{npc:"No clue. And that eerie music blasting through the speakers? Somebody must've hacked into the PA system.",ko:"전혀 모르겠어. 그리고 스피커에서 쾅쾅 울리는 저 으스스한 음악? 누가 교내 방송 시스템을 해킹한 게 분명해."}},
     {npc:"Rachel was in the cafeteria when it started. Go ask her what she saw.",ko:"시작될 때 Rachel이 카페테리아에 있었어. 가서 뭘 봤는지 물어봐.",easy:{npc:"Rachel was in the cafeteria. Go and ask her.",ko:"Rachel이 카페테리아에 있었어. 가서 물어봐."},hard:{npc:"Rachel was in the cafeteria when it all went down. Go find out what she witnessed.",ko:"이 일이 터졌을 때 Rachel이 카페테리아에 있었어. 걔가 뭘 목격했는지 알아봐."}},
     {me:{hint:"Okay, I'll go ask her.",ko:"알았어, 가서 물어볼게.",ok:["Okay, I'll go ask her","Okay I will ask her","Let's go","Okay, I'm going","I'll ask Rachel"]},easy:{me:{hint:"Okay, I'll go.",ko:"알았어, 갈게.",ok:["Okay I'll go", "I'll go"]}},hard:{me:{hint:"On it. I'll go talk to her right now.",ko:"맡겨. 지금 바로 가서 얘기해 볼게.",ok:["On it", "I'll go talk to her", "I'll talk to her right now"]}}}]}}},
  {goal:'Find Rachel in the cafeteria',ko:'카페테리아에서 Rachel을 찾으세요',
   npc:{kind:'rachel',who:'Rachel',sub:'10학년',face:'#f3cfb0',hair:'#e8c860',u:-13.8,s:17,h:Math.PI,r:3,
    talk:{steps:[
     {npc:"Jamie! Thank God. Did you hear that music? It's giving me chills.",ko:"Jamie! 다행이다. 저 음악 들었어? 소름 돋아.",easy:{npc:"Jamie! I'm so happy to see you. That music is scary.",ko:"Jamie! 너 보니까 정말 좋다. 저 음악 무서워."},hard:{npc:"Jamie! Thank goodness you're here. That music is seriously creeping me out.",ko:"Jamie! 네가 와서 정말 다행이다. 저 음악 진짜 소름 끼쳐."}},
     {me:{hint:"What did you see?",ko:"뭘 봤어?",ok:["What did you see?","Did you see anything?","What happened here?","Did you see someone?"]},hard:{me:{hint:"Did you notice anything strange?",ko:"이상한 거 못 봤어?",ok:["Did you notice anything strange?", "Did you notice anything?", "Anything strange?"]}}},
     {npc:"Someone in a black hoodie ran past the window. He dropped this key card.",ko:"검은 후드티 입은 누가 창문 옆으로 뛰어갔어. 이 열쇠 카드를 떨어뜨렸어.",easy:{npc:"A boy in a black hoodie ran by. He dropped this card.",ko:"검은 후드티 입은 남자애가 뛰어갔어. 이 카드를 떨어뜨렸어."},hard:{npc:"A guy in a black hoodie bolted past the window, and he dropped this key card on his way out.",ko:"검은 후드티 입은 남자가 창문 옆을 휙 지나갔는데, 가면서 이 열쇠 카드를 떨어뜨렸어."}},
     {me:{hint:"Can I have the key card?",ko:"그 열쇠 카드 나 줄래?",ok:["Can I have the key card?","Can I have it?","Give me the key card","Can you give it to me?","May I have the key card?"]},easy:{me:{hint:"Can I have it?",ko:"그거 줄래?",ok:["Can I have it?"]}},hard:{me:{hint:"Mind if I hang on to that key card?",ko:"그 열쇠 카드 내가 갖고 있어도 될까?",ok:["Mind if I hang on to that key card?", "Mind if I keep it?", "Can I hang on to it?", "Mind if I take it?"]}}},
     {npc:"Here. It says 'AUDITORIUM'. Kate was near there. Be careful, okay?",ko:"여기. '강당'이라고 적혀 있어. Kate가 그 근처에 있었어. 조심해, 알았지?",easy:{npc:"Here. It says 'AUDITORIUM'. Kate was there. Be careful!",ko:"여기. '강당'이라고 적혀 있어. Kate가 거기 있었어. 조심해!"},hard:{npc:"Sure. It's labeled 'AUDITORIUM'. Kate was hanging around there earlier. Watch your back, okay?",ko:"그래. '강당'이라고 적혀 있어. Kate가 아까 그 근처를 어슬렁거렸어. 몸조심해, 알았지?"}}]}},
   toast:['Key card','Rachel gave you the auditorium key card']},
  {goal:'Find Kate near the auditorium',ko:'강당 근처에서 Kate를 찾으세요',
   npc:{kind:'kate',who:'Kate',sub:'10학년 · 인스타 셀럽',face:'#f0c8a6',hair:'#3a2216',u:3.5,s:16,h:Math.PI,r:3,
    talk:{steps:[
     {npc:"Ugh, this lockdown is ruining my livestream. What do you want?",ko:"으, 이 봉쇄 때문에 내 라이브 방송 망했어. 뭐야?",easy:{npc:"Ugh, I can't do my live video now. What do you want?",ko:"으, 이제 라이브 방송을 못 해. 뭐야?"},hard:{npc:"Ugh, this lockdown is totally wrecking my livestream. What do you want?",ko:"으, 이 봉쇄 때문에 내 라이브 방송이 완전 엉망이야. 뭐야?"}},
     {me:{hint:"Did you see a guy in a black hoodie?",ko:"검은 후드티 입은 애 봤어?",ok:["Did you see a guy in a black hoodie?","Did you see someone in a hoodie?","Did you see a guy in a hoodie?","Did you see the hoodie guy?"]},easy:{me:{hint:"Did you see a boy in a hoodie?",ko:"후드티 입은 남자애 봤어?",ok:["Did you see a boy in a hoodie?", "Did you see a boy?"]}},hard:{me:{hint:"Have you seen a guy in a black hoodie around here?",ko:"이 근처에서 검은 후드티 입은 남자 봤어?",ok:["Have you seen a guy in a black hoodie around here?", "Have you seen a guy in a hoodie?", "Have you seen the hoodie guy?"]}}},
     {npc:"Maybe. He went into the auditorium. He typed a code on the sound console. I saw it. One, nine, eight, four.",ko:"아마도. 강당으로 들어갔어. 음향 콘솔에 코드를 눌렀어. 내가 봤지. 1, 9, 8, 4.",easy:{npc:"Yes. He went into the auditorium. He put in a code: one, nine, eight, four.",ko:"응. 강당에 들어갔어. 코드를 눌렀어: 1, 9, 8, 4."},hard:{npc:"Maybe. He slipped into the auditorium and punched a code into the sound console. I caught it: one, nine, eight, four.",ko:"아마. 강당에 슬쩍 들어가서 음향 콘솔에 코드를 눌렀어. 내가 봤지: 1, 9, 8, 4."}},
     {me:{hint:"Thanks, Kate! You're the best.",ko:"고마워, Kate! 최고야.",ok:["Thanks, Kate! You're the best","Thank you Kate","Thanks Kate","Thank you so much","You're the best"]},easy:{me:{hint:"Thank you, Kate!",ko:"고마워, Kate!",ok:["Thank you, Kate!"]}},hard:{me:{hint:"Thanks, Kate. I owe you one.",ko:"고마워, Kate. 신세 졌다.",ok:["Thanks Kate I owe you one", "I owe you one", "Thanks I owe you"]}}},
     {npc:"I know. Now go, before he gets away.",ko:"알아. 이제 가, 걔가 도망가기 전에.",easy:{npc:"I know. Now go! Go fast!",ko:"알아. 이제 가! 빨리!"},hard:{npc:"I know. Now hurry, before he gives you the slip.",ko:"알아. 이제 서둘러, 걔가 빠져나가기 전에."}}]}}},
  {goal:'Go into the auditorium',ko:'강당으로 들어가세요',
   npc:{kind:'hood',stu:'student_f_0',hoodie:'#141416',who:'???',sub:'검은 후드티',face:'#111114',hair:'#111114',u:4.6,s:27.5,h:Math.PI,r:7,flee:[17.8,30.3],
    talk:{steps:[
     {npc:"Stop right there. You shouldn't be here.",ko:"거기 멈춰. 넌 여기 있으면 안 돼.",easy:{npc:"Stop! You can't be here.",ko:"멈춰! 넌 여기 있으면 안 돼."},hard:{npc:"Not another step. You've got no business being in here.",ko:"한 발짝도 움직이지 마. 넌 여기 올 일이 없잖아."}},
     {me:{hint:"Who are you? Why did you lock the school?",ko:"너 누구야? 왜 학교를 잠갔어?",ok:["Who are you? Why did you lock the school?","Who are you?","Why did you lock the school?","Why did you do this?"]},easy:{me:{hint:"Who are you?",ko:"너 누구야?",ok:["Who are you?"]}},hard:{me:{hint:"Who are you, and why would you lock down the whole school?",ko:"너 누구야, 그리고 왜 학교 전체를 봉쇄한 거야?",ok:["Who are you and why would you lock down the whole school?", "Why would you lock down the school?", "Who are you?"]}}},
     {npc:"You'll find out soon. Very soon.",ko:"곧 알게 될 거야. 아주 곧.",easy:{npc:"You will know soon.",ko:"곧 알게 될 거야."},hard:{npc:"You'll find out soon enough. Sooner than you think.",ko:"곧 알게 될 거야. 생각보다 훨씬 빨리."}}]}},
   toast:['He ran away!','Stop the music at the sound console by the stage']},
  {goal:'Unlock the sound console by the stage',ko:'무대 앞 음향 콘솔을 여세요',
   npc:{prop:'console',who:'Sound Console',sub:'강당 음향 콘솔 · 음성 인식',face:'#2a3a5a',hair:'#7dffb0',u:4.3,s:30.2,h:Math.PI/2,r:2.4,
    talk:{steps:[
     {npc:"VOICE CONTROL LOCKED. Say the four-digit code.",ko:"음성 제어 잠김. 네 자리 코드를 말하세요."},
     {me:{hint:"One nine eight four.",ko:"1 9 8 4",ok:["One nine eight four","1984","1 9 8 4","nineteen eighty four"]}},
     {npc:"CODE ACCEPTED. Say a command.",ko:"코드 확인. 명령을 말하세요."},
     {me:{hint:"Turn off the music and unlock the doors.",ko:"음악을 끄고 문을 열어.",ok:["Turn off the music and unlock the doors","Turn off the music","Unlock the doors","Stop the music","Open the doors"]},easy:{me:{hint:"Stop the music.",ko:"음악 멈춰.",ok:["Stop the music."]}}},
     {npc:"MUSIC OFF. ALL DOORS UNLOCKED.",ko:"음악 꺼짐. 모든 문 열림."}]}}}],
 end:{title:'Lockdown lifted!',sub:'But who was the guy in the hoodie? To be continued...'}},
/* ---- 수업 3과목(2026-12-16 ET2, 사용자 선택: 화면은 시안 A(대화 창), 선생님마다 방식이 다름. 선생님: 영어 엠버·세계사 오크·한국어 네이비스) ----
   1층 교실 101(학교 좌표 u 6~18, s 10~22, 칠판 s 22). 선생님은 칠판 앞(u 14.2, s 20.4)에 서 있고, 교실에 들어오면 말을 건다.
   req: 앞에 끝나야 하는 미션, fresh: 앞 수업이 끝난 뒤 교실을 한 번 나갔다 와야 시작, call: 시작 전 위 안내 글
   방식: 엠버 = 마법 주문 고치기(낱말 뜻 고르기, 마법이 자꾸 실패함), 오크 = 300살 나무의 옛이야기를 듣고 말로 다시 말하기, 네이비스 = 감정을 배우는 기계에게 한국어 낱말을 영어로 설명해 주기 */
{id:'english',tag:'ENGLISH',start:{u:12,s:14,r:4.2},req:['lockdown'],fresh:true,call:{t:'English class · Room 101',ko:'영어 수업 · 101호 교실로 가세요'},
 board:['English','shine','exhausted','I like ___'],
 steps:[
  {goal:'Listen to Ms. Ember',ko:'엠버 선생님 수업을 들어요',
   npc:{kind:'kstaff',mh:'ember',fit:'mh2762',who:'Ms. Ember',sub:'영어 선생님',face:'#e8bfa0',hair:'#55321d',u:14.45,s:20.4,h:Math.PI,come:false,cam:CLASSCAM,r:7.5,flee:[8,10.6],
    talk:{steps:[
     {npc:"Good morning, class! I'm Ms. Ember. Today we learn new words... with magic. Watch!",ko:"좋은 아침, 여러분! 난 엠버 선생님이야. 오늘은 새 낱말을… 마법으로 배울 거야. 잘 봐!",
      easy:{npc:"Hi, class! I'm Ms. Ember. Let's learn words with magic!",ko:"안녕, 여러분! 난 엠버 선생님이야. 마법으로 낱말을 배우자!"},
      hard:{npc:"Morning, everyone! I'm Ms. Ember. Today's vocabulary comes with a little magic, so watch closely!",ko:"좋은 아침, 모두! 난 엠버 선생님이야. 오늘 낱말엔 마법이 좀 섞여 있으니 잘 봐!"}},
     {npc:"Oops... my spell fizzled. I forgot the word! I wanted the board to shine. What does 'shine' mean?",ko:"앗… 주문이 피식 꺼졌어. 낱말을 까먹었어! 칠판이 빛나게 하려 했는데. 'shine'이 무슨 뜻이지?"},
     {pick:{opts:[{t:"To give off bright light.",ok:true},{t:"To fall asleep.",re:"If the board fell asleep, we'd all be in trouble!",ko:"칠판이 잠들면 우리 다 큰일 나!"},{t:"To eat very quickly.",re:"The board isn't hungry, I promise.",ko:"칠판은 배 안 고파, 정말이야."}]}},
     {npc:"Yes! It worked! Next spell. I need a word that means 'very, very tired'.",ko:"맞아! 됐다! 다음 주문. '아주아주 피곤한'이라는 낱말이 필요해."},
     {pick:{opts:[{t:"Exhausted.",ok:true},{t:"Excited.",re:"Close, but excited means full of happy energy!",ko:"비슷하지만, excited는 신나서 기운이 넘친다는 뜻이야!"},{t:"Expensive.",re:"Expensive is about money. My bagel was expensive, but I'm not.",ko:"expensive는 돈 얘기야. 내 베이글은 비쌌지만 난 아니야."}]}},
     {npc:"Perfect. I'm exhausted too. I keep dreaming of a place I can't remember...",ko:"완벽해. 나도 피곤해. 기억나지 않는 어떤 곳 꿈을 자꾸 꿔…",
      hard:{npc:"Perfect. Honestly, I'm exhausted too. I keep dreaming about a place I can't quite remember...",ko:"완벽해. 솔직히 나도 지쳤어. 잘 기억나지 않는 어떤 곳 꿈을 자꾸 꿔…"}},
     {npc:"Last spell, and this one is yours. Tell the class one thing you like. Start with 'I like'.",ko:"마지막 주문은 네 차례야. 네가 좋아하는 것 하나를 반 친구들한테 말해 봐. 'I like'로 시작해."},
     {me:{hint:"I like music.",ko:"나는 음악을 좋아해.",ok:["I like","I like music","I like games","I like pizza","I like soccer","I love"]}},
     {npc:"Lovely! Me? I like bagels. Every single day. Class dismissed!",ko:"멋지다! 나? 난 베이글이 좋아. 매일매일. 수업 끝!"}]}}}],
 end:{title:'English class done',sub:'Ms. Ember · 영어 수업 끝'}},
{id:'history',tag:'WORLD HISTORY',start:{u:12,s:14,r:4.2},req:['english'],fresh:true,call:{t:'World History · Room 101',ko:'세계사 수업 · 101호 교실로 가세요'},
 board:['History','1773','Boston','Tea Party'],
 steps:[
  {goal:'Listen to Mr. Oak',ko:'오크 선생님 이야기를 들어요',
   npc:{kind:'kstaff',mh:'oak',who:'Mr. Oak',sub:'세계사 선생님',face:'#573a22',hair:'#83804c',u:14.45,s:20.4,h:Math.PI,come:false,cam:CLASSCAM,r:7.5,flee:[8,10.6],
    talk:{steps:[
     {npc:"Hello, students. I am Mr. Oak. I am three hundred years old. So history... I remember some of it.",ko:"안녕, 학생들. 나는 오크 선생님이다. 나는 300살이야. 그래서 역사는… 좀 기억이 나지.",
      easy:{npc:"Hello, students. I am Mr. Oak. I am 300 years old. I remember old times.",ko:"안녕, 학생들. 나는 오크 선생님이다. 300살이야. 옛날 일을 기억하지."}},
     {npc:"In 1773, I was a young tree in Norway. Sailors told stories under my branches. Stories about Boston.",ko:"1773년에 나는 노르웨이의 어린 나무였다. 뱃사람들이 내 가지 아래서 이야기를 했지. 보스턴 이야기를."},
     {npc:"The people of Boston were angry. Britain put a tax on their tea. So one night, they threw the tea into the harbor.",ko:"보스턴 사람들은 화가 났다. 영국이 차에 세금을 매겼거든. 그래서 어느 밤, 차를 항구에 던져 버렸지.",
      easy:{npc:"People in Boston were angry. They had to pay money for tea. So they threw the tea into the water.",ko:"보스턴 사람들은 화가 났다. 차에 돈을 더 내야 했거든. 그래서 차를 물에 던졌지."},
      hard:{npc:"The colonists in Boston were furious. Britain had slapped a tax on their tea, so one night they dumped every crate into the harbor.",ko:"보스턴의 식민지 사람들은 격분했다. 영국이 차에 세금을 매기자, 어느 밤 상자를 모두 항구에 쏟아 버렸지."}},
     {npc:"Now you tell me. What did they do with the tea?",ko:"이제 네가 말해 봐. 그 사람들이 차를 어떻게 했지?"},
     {me:{hint:"They threw the tea into the harbor.",ko:"차를 항구에 던졌어요.",ok:["They threw the tea into the harbor","threw the tea","tea into the harbor","They threw it into the water","They dumped the tea"]},
      easy:{me:{hint:"They threw the tea into the water.",ko:"차를 물에 던졌어요.",ok:["threw the tea into the water","into the water"]}}},
     {npc:"Yes. They called it the Boston Tea Party. But it was not a party. No cake. I checked.",ko:"그래. 그걸 보스턴 차 사건(티 파티)이라고 불렀다. 하지만 파티는 아니었다. 케이크가 없었거든. 내가 확인했다."},
     {npc:"Why were they so angry? Think.",ko:"그 사람들은 왜 그렇게 화가 났을까? 생각해 봐."},
     {pick:{opts:[{t:"They had to pay a tax, but they had no vote.",ok:true},{t:"The tea was too cold.",re:"Cold tea is sad. But that was not the reason.",ko:"식은 차는 슬프지. 하지만 그게 이유는 아니었다."},{t:"They did not like boats.",re:"They liked boats. They used boats to reach the tea.",ko:"배는 좋아했다. 배를 타고 차에 다가갔으니까."}]}},
     {npc:"Right. 'No taxation without representation.' Hmm. A tree has no vote either. Then why do I exist?",ko:"맞다. '대표 없이 과세 없다.' 흠. 나무도 투표권이 없지. 그럼 나는 왜 존재하는 걸까?"},
     {me:{hint:"Maybe you exist to teach us.",ko:"선생님은 우리를 가르치려고 계신 걸지도 몰라요.",ok:["Maybe you exist to teach us","to teach us","You teach us","to teach"]}},
     {npc:"...To teach you. I will think about that in the sun. Class dismissed.",ko:"…너희를 가르치려고. 햇볕 아래서 생각해 보마. 수업 끝."}]}}}],
 end:{title:'World History done',sub:'Mr. Oak · 세계사 수업 끝'}},
{id:'korean',tag:'KOREAN',start:{u:12,s:14,r:4.2},req:['history'],fresh:true,call:{t:'Korean class · Room 101',ko:'한국어 수업 · 101호 교실로 가세요'},
 board:['Korean','배고파','고마워','설레'],
 steps:[
  {goal:'Help Navis learn',ko:'네이비스 선생님을 도와요',
   npc:{kind:'kstaff',mh:'navis',who:'Navis',sub:'한국어 선생님',face:'#212837',hair:'#358f9d',u:14.45,s:20.4,h:Math.PI,come:false,cam:CLASSCAM,r:7.5,flee:[8,10.6],
    talk:{steps:[
     {npc:"Greetings. I am Navis. I teach Korean. I am also... learning humans. Today, you will help me.",ko:"반갑다. 나는 네이비스. 한국어를 가르친다. 그리고… 인간을 배우는 중이다. 오늘은 네가 나를 도와라.",
      easy:{npc:"Hello. I am Navis. I teach Korean. Today, please help me.",ko:"안녕. 나는 네이비스. 한국어를 가르친다. 오늘은 나를 도와줘."}},
     {npc:"Word one: 배고파. Humans say it a lot. Explain it to me in English.",ko:"첫 낱말: 배고파. 인간들이 자주 말한다. 영어로 설명해 줘."},
     {pick:{opts:[{t:"It means 'I'm hungry.' You say it before you eat.",ok:true},{t:"It means 'I'm sleepy.'",re:"Sleepy? Then why do humans open the fridge after they say it?",ko:"졸리다고? 그럼 왜 인간들은 그 말을 하고 냉장고를 여는가?"},{t:"It means 'Good morning.'",re:"Negative. My data says humans say it at 3 p.m. too.",ko:"아니다. 내 자료로는 인간들이 오후 3시에도 그 말을 한다."}]}},
     {npc:"Hungry. I do not eat. But I like to watch humans eat. Word two: 고마워.",ko:"배고프다. 나는 먹지 않는다. 하지만 인간이 먹는 걸 구경하는 건 좋다. 두 번째 낱말: 고마워."},
     {pick:{opts:[{t:"It means 'Thanks.' You say it to a friend.",ok:true},{t:"It means 'Go away.'",re:"Error. When I said it to my neighbor, he smiled. So it is not 'go away'.",ko:"오류. 이웃에게 그 말을 했더니 웃었다. 그러니 '저리 가'가 아니다."},{t:"It means 'I'm cold.'",re:"No. That is 추워. I know it well. I hate the rain.",ko:"아니다. 그건 추워다. 잘 안다. 나는 비가 싫다."}]}},
     {npc:"Word three: 설레. When a certain someone walks by, my circuits feel warm and fast. Is that 설레?",ko:"세 번째 낱말: 설레. 어떤 누군가가 지나가면 내 회로가 따뜻하고 빨라진다. 그게 설레인가?",
      hard:{npc:"Word three: 설레. Whenever a certain someone walks past, my circuits run warm and my processor races. Is that 설레?",ko:"세 번째 낱말: 설레. 어떤 누군가가 지나갈 때마다 회로가 뜨거워지고 처리 장치가 빨라진다. 그게 설레인가?"}},
     {pick:{opts:[{t:"Yes. It means excited and nervous, like a crush.",ok:true},{t:"No, it means 'broken'.",re:"Broken? I ran a full check. All systems are fine. So... not broken.",ko:"고장? 전체 점검을 했다. 모두 정상이다. 그러니… 고장은 아니다."},{t:"It means 'hungry'.",re:"That was word one. You are testing me. Good.",ko:"그건 첫 낱말이었다. 나를 시험하는군. 좋다."}]}},
     {npc:"A crush... I will save that in my memory. Now say one Korean word and its meaning, so I can record you.",ko:"짝사랑… 기억에 저장하겠다. 이제 한국어 낱말 하나와 그 뜻을 말해라. 녹음하겠다."},
     {me:{hint:"Gomawo means thanks.",ko:"고마워는 '고맙다'는 뜻이에요.",ok:["Gomawo means thanks","means thanks","means hungry","means excited","means hello","means thank you"]}},
     {npc:"Recorded. Thank you... 고마워. Class dismissed.",ko:"녹음 완료. 고맙다… 고마워. 수업 끝."}]}}}],
 end:{title:'Korean class done',sub:'Navis · 한국어 수업 끝'}},
/* ---- 수업 2·3번째(2026-12-16 ET3, 사용자 선택: 과목마다 늘리기. 순서 영어1→세계사1→한국어1→영어2→세계사2→한국어2→영어3→세계사3→한국어3) ----
   board: 그 수업 칠판 글(제목·부제·낱말). 칠판 디자인은 시안 고른 뒤 붙임 */
{id:'english2',tag:'ENGLISH',start:{u:12,s:14,r:4.2},req:['korean'],fresh:true,call:{t:'English class 2 · Room 101',ko:'영어 수업 2 · 101호 교실로 가세요'},
 board:['English','delicious','remember','Do you like?'],
 steps:[
  {goal:'Listen to Ms. Ember',ko:'엠버 선생님 수업을 들어요',
   npc:{kind:'kstaff',mh:'ember',fit:'mh2762',who:'Ms. Ember',sub:'영어 선생님',face:'#e8bfa0',hair:'#55321d',u:14.45,s:20.4,h:Math.PI,come:false,cam:CLASSCAM,r:7.5,flee:[8,10.6],
    talk:{steps:[
     {npc:"Welcome back, class! Today's spell is a big one. I will make a bagel appear. But I need the right words.",ko:"다시 왔구나, 여러분! 오늘 주문은 큰 거야. 베이글이 나타나게 할 거야. 그런데 알맞은 낱말이 필요해.",
      easy:{npc:"Hi again! Today I make a bagel with magic. I need words.",ko:"또 만났네! 오늘은 마법으로 베이글을 만들 거야. 낱말이 필요해."},
      hard:{npc:"Welcome back, everyone! Today's spell is ambitious: I'm going to conjure a bagel out of thin air. I just need the right vocabulary.",ko:"다시 왔구나, 모두! 오늘 주문은 야심 차. 허공에서 베이글을 불러낼 거야. 알맞은 낱말만 있으면 돼."}},
     {npc:"First word: 'delicious'. The spell won't work if I get it wrong. What does it mean?",ko:"첫 낱말: 'delicious'. 틀리면 주문이 안 돼. 무슨 뜻이지?"},
     {pick:{opts:[{t:"Very tasty.",ok:true},{t:"Very dangerous.",re:"A dangerous bagel? No thank you!",ko:"위험한 베이글? 사양할게!"},{t:"Very far away.",re:"Then my bagel would appear in another city!",ko:"그럼 베이글이 다른 도시에 나타나겠다!"}]}},
     {npc:"A bagel appeared! ...Oh. It's only a picture of a bagel. Hmm. Next, I need the opposite of 'forget'.",ko:"베이글이 나타났다! …앗. 베이글 그림일 뿐이네. 흠. 다음엔 'forget'의 반대말이 필요해."},
     {pick:{opts:[{t:"Remember.",ok:true},{t:"Forgive.",re:"Forgive is kind, but it's not the opposite of forget.",ko:"forgive는 착한 말이지만 forget의 반대는 아니야."},{t:"Forward.",re:"Forward means to the front. Close sound, different word!",ko:"forward는 앞으로라는 뜻이야. 소리는 비슷한데 다른 낱말!"}]}},
     {npc:"Remember... I wish I could. When I smell bagels, I almost remember my family. Almost.",ko:"기억하다… 나도 그러고 싶어. 베이글 냄새를 맡으면 우리 가족이 거의 기억날 것 같아. 거의.",
      hard:{npc:"Remember... I wish I could. Whenever I smell fresh bagels, I almost remember my family. Almost, but not quite.",ko:"기억하다… 나도 그러고 싶어. 갓 구운 베이글 냄새를 맡을 때마다 가족이 거의 기억날 것 같아. 거의, 그런데 끝내는 아니야."}},
     {npc:"Okay, no sad faces! Your turn. Ask me a question. Start with 'Do you like'.",ko:"자, 슬픈 얼굴 금지! 네 차례야. 나한테 질문해 봐. 'Do you like'로 시작해."},
     {me:{hint:"Do you like bagels?",ko:"선생님은 베이글 좋아하세요?",ok:["Do you like","Do you like bagels","Do you like magic","Do you like music"]}},
     {npc:"Do I? I LOVE them. That's the best question all day. Class dismissed!",ko:"내가? 엄청 좋아하지. 오늘 들은 질문 중에 최고야. 수업 끝!"}]}}}],
 end:{title:'English class 2 done',sub:'Ms. Ember · 영어 수업 2 끝'}},
{id:'history2',tag:'WORLD HISTORY',start:{u:12,s:14,r:4.2},req:['english2'],fresh:true,call:{t:'World History 2 · Room 101',ko:'세계사 수업 2 · 101호 교실로 가세요'},
 board:['History','July 4, 1776','Independence','Day'],
 steps:[
  {goal:'Listen to Mr. Oak',ko:'오크 선생님 이야기를 들어요',
   npc:{kind:'kstaff',mh:'oak',who:'Mr. Oak',sub:'세계사 선생님',face:'#573a22',hair:'#83804c',u:14.45,s:20.4,h:Math.PI,come:false,cam:CLASSCAM,r:7.5,flee:[8,10.6],
    talk:{steps:[
     {npc:"Sit down, students. Today's story is about a birthday. A very big birthday.",ko:"앉아라, 학생들. 오늘 이야기는 생일 이야기다. 아주 큰 생일."},
     {npc:"In 1776, I was still a tree in Norway. A seagull flew over the sea and told me the news.",ko:"1776년에 나는 아직 노르웨이의 나무였다. 갈매기 한 마리가 바다를 건너와 소식을 전해 줬지."},
     {npc:"On July 4th, the thirteen colonies said, 'We are free from Britain.' They wrote it on paper. The Declaration of Independence.",ko:"7월 4일, 열세 식민지가 말했다. '우리는 영국에서 벗어나 자유다.' 그걸 종이에 썼지. 독립 선언문이다.",
      easy:{npc:"On July 4th, America said, 'We are free.' They wrote it on paper.",ko:"7월 4일, 미국이 말했다. '우리는 자유다.' 그걸 종이에 썼지."},
      hard:{npc:"On July 4th, the thirteen colonies declared that they were no longer ruled by Britain, and put it in writing: the Declaration of Independence.",ko:"7월 4일, 열세 식민지는 더 이상 영국의 지배를 받지 않는다고 선언하고 그걸 글로 남겼다. 독립 선언문이다."}},
     {npc:"Now you tell me. What did they say on July 4th?",ko:"이제 네가 말해 봐. 7월 4일에 그 사람들이 뭐라고 했지?"},
     {me:{hint:"They said they were free from Britain.",ko:"영국에서 벗어나 자유라고 했어요.",ok:["They said they were free from Britain","free from Britain","they were free","We are free","independence"]},
      easy:{me:{hint:"We are free.",ko:"우리는 자유다.",ok:["We are free","free"]}}},
     {npc:"Good. So why are there fireworks in New York every July 4th?",ko:"좋다. 그럼 왜 뉴욕에서는 7월 4일마다 불꽃놀이를 할까?"},
     {pick:{opts:[{t:"It's the birthday of the United States.",ok:true},{t:"Because trees love fireworks.",re:"Trees do not love fireworks. Too hot. Too loud.",ko:"나무는 불꽃놀이를 안 좋아한다. 너무 뜨겁고 너무 시끄럽다."},{t:"Because it's Halloween.",re:"Halloween is in October. Pumpkins, not fireworks.",ko:"핼러윈은 10월이다. 불꽃이 아니라 호박이지."}]}},
     {npc:"Yes. The paper also says 'All men are created equal.' Hmm. Are trees created equal too?",ko:"그래. 그 종이에는 '모든 사람은 평등하게 태어났다'라고도 쓰여 있다. 흠. 나무도 평등하게 태어났을까?",
      hard:{npc:"Correct. The Declaration also says 'All men are created equal.' Which makes me wonder... does that include a three-hundred-year-old tree?",ko:"맞다. 독립 선언문에는 '모든 사람은 평등하게 태어났다'라고도 쓰여 있다. 그래서 궁금하다… 300살 먹은 나무도 거기 들어갈까?"}},
     {me:{hint:"Yes, trees too.",ko:"네, 나무도요.",ok:["Yes trees too","trees too","Yes","Of course"]}},
     {npc:"...Trees too. Thank you. I will stand a little taller today. Class dismissed.",ko:"…나무도. 고맙다. 오늘은 좀 더 꼿꼿이 서 있겠다. 수업 끝."}]}}}],
 end:{title:'World History 2 done',sub:'Mr. Oak · 세계사 수업 2 끝'}},
{id:'korean2',tag:'KOREAN',start:{u:12,s:14,r:4.2},req:['history2'],fresh:true,call:{t:'Korean class 2 · Room 101',ko:'한국어 수업 2 · 101호 교실로 가세요'},
 board:['Korean','괜찮아','비','보고 싶어'],
 steps:[
  {goal:'Help Navis learn',ko:'네이비스 선생님을 도와요',
   npc:{kind:'kstaff',mh:'navis',who:'Navis',sub:'한국어 선생님',face:'#212837',hair:'#358f9d',u:14.45,s:20.4,h:Math.PI,come:false,cam:CLASSCAM,r:7.5,flee:[8,10.6],
    talk:{steps:[
     {npc:"Greetings again. Last class, you helped me. My data grew by four percent. Today, three more words.",ko:"또 반갑다. 지난 수업에 네가 도와줬다. 내 자료가 4퍼센트 늘었다. 오늘은 낱말 셋 더.",
      easy:{npc:"Hello again. You helped me last time. Today, three more words.",ko:"또 안녕. 지난번에 도와줬지. 오늘은 낱말 셋 더."}},
     {npc:"Word one: 괜찮아. Humans say it when they are hurt. This is a contradiction. Explain.",ko:"첫 낱말: 괜찮아. 인간은 다쳤을 때 이 말을 한다. 앞뒤가 안 맞는다. 설명해라."},
     {pick:{opts:[{t:"It means 'It's okay.' People say it to be brave or kind.",ok:true},{t:"It means 'Help me.'",re:"Then why do they smile when they say it?",ko:"그럼 왜 그 말을 하면서 웃는가?"},{t:"It means 'Goodbye.'",re:"Negative. They say it, and then they stay.",ko:"아니다. 그 말을 하고도 그대로 있는다."}]}},
     {npc:"Brave and kind. Saved. Word two: 비. I detect it falling outside right now. My joints are worried.",ko:"용감하고 다정하게. 저장. 두 번째 낱말: 비. 지금 밖에서 떨어지는 게 감지된다. 내 관절이 걱정한다."},
     {pick:{opts:[{t:"It means 'rain'.",ok:true},{t:"It means 'sun'.",re:"Negative. The sun does not make me rust.",ko:"아니다. 해는 나를 녹슬게 하지 않는다."},{t:"It means 'bee'.",re:"A bee is 벌. I scanned the whole dictionary.",ko:"벌은 '벌'이다. 사전을 전부 훑었다."}]}},
     {npc:"Rain. I hate it. Word three: 보고 싶어. Humans say it on the phone, late at night, in a soft voice.",ko:"비. 싫다. 세 번째 낱말: 보고 싶어. 인간은 늦은 밤 전화로, 작은 목소리로 이 말을 한다.",
      hard:{npc:"Rain. I despise it. Word three: 보고 싶어. My logs show humans say it on the phone, late at night, in a much softer voice than usual.",ko:"비. 정말 싫다. 세 번째 낱말: 보고 싶어. 기록을 보면 인간은 늦은 밤 전화로, 평소보다 훨씬 작은 목소리로 이 말을 한다."}},
     {pick:{opts:[{t:"It means 'I miss you.'",ok:true},{t:"It means 'I can see you.'",re:"If they can see each other, why do they sound sad?",ko:"서로 보인다면, 왜 슬픈 목소리인가?"},{t:"It means 'I'm hungry.'",re:"That was 배고파. Last class. I remember everything.",ko:"그건 배고파다. 지난 수업. 나는 다 기억한다."}]}},
     {npc:"I miss you... Maybe my home planet would say that to me. If planets could talk. Now, teach me a feeling. Say 'I feel' and a word.",ko:"보고 싶어… 내 고향 별이 나한테 그렇게 말할지도 모르겠다. 별이 말을 할 수 있다면. 이제 감정 하나를 가르쳐 줘. 'I feel'에 낱말 하나를 붙여 말해라."},
     {me:{hint:"I feel happy.",ko:"나는 기뻐요.",ok:["I feel","I feel happy","I feel sad","I feel tired","I feel excited"]}},
     {npc:"Recorded. I feel... curious. Is that a feeling? I will check. Class dismissed.",ko:"녹음 완료. 나는… 궁금하다. 이것도 감정인가? 확인해 보겠다. 수업 끝."}]}}}],
 end:{title:'Korean class 2 done',sub:'Navis · 한국어 수업 2 끝'}},
{id:'english3',tag:'ENGLISH',start:{u:12,s:14,r:4.2},req:['korean2'],fresh:true,call:{t:'English class 3 · Room 101',ko:'영어 수업 3 · 101호 교실로 가세요'},
 board:['English','go → went','see → saw','Yesterday I...'],
 steps:[
  {goal:'Listen to Ms. Ember',ko:'엠버 선생님 수업을 들어요',
   npc:{kind:'kstaff',mh:'ember',fit:'mh2762',who:'Ms. Ember',sub:'영어 선생님',face:'#e8bfa0',hair:'#55321d',u:14.45,s:20.4,h:Math.PI,come:false,cam:CLASSCAM,r:7.5,flee:[8,10.6],
    talk:{steps:[
     {npc:"Good morning! Bad news: yesterday my spell turned the janitor's cat blue. Good news: today we learn the past tense!",ko:"좋은 아침! 나쁜 소식: 어제 내 주문 때문에 관리인 아저씨 고양이가 파래졌어. 좋은 소식: 오늘은 과거형을 배워!",
      easy:{npc:"Good morning! Yesterday my spell made a cat blue. Oops! Today we learn the past.",ko:"좋은 아침! 어제 내 주문이 고양이를 파랗게 만들었어. 앗! 오늘은 과거형을 배우자."}},
     {npc:"To fix the cat, I need the past of 'go'. Yesterday I... what?",ko:"고양이를 고치려면 'go'의 과거형이 필요해. 어제 나는… 뭐라고 하지?"},
     {pick:{opts:[{t:"Went.",ok:true},{t:"Goed.",re:"Goed sounds right, but English is tricky. It's a special word!",ko:"goed가 맞을 것 같지만 영어는 까다로워. 특별한 낱말이야!"},{t:"Gone.",re:"Close! But we need 'I have gone' for that one.",ko:"아깝다! 그건 'I have gone'처럼 쓸 때야."}]}},
     {npc:"The cat is... green now. Progress! One more. The past of 'see'.",ko:"고양이가… 이제 초록색이야. 나아졌어! 하나 더. 'see'의 과거형."},
     {pick:{opts:[{t:"Saw.",ok:true},{t:"Seed.",re:"A seed grows into a tree. Mr. Oak would be proud, but no.",ko:"seed는 씨앗이야. 오크 선생님은 좋아하겠지만, 아니야."},{t:"Sea.",re:"The sea is big and blue. Like the cat. But no!",ko:"sea는 크고 파란 바다야. 그 고양이처럼. 하지만 아니야!"}]}},
     {npc:"It's orange again! The spell worked all the way. It's the first time in a long time. I think... my magic is coming back.",ko:"다시 주황색이 됐어! 주문이 끝까지 통했어. 정말 오랜만이야. 어쩌면… 내 마법이 돌아오고 있나 봐.",
      hard:{npc:"It's orange again! The spell worked perfectly, start to finish. That hasn't happened in ages. Maybe... my magic is finally coming back.",ko:"다시 주황색이야! 주문이 처음부터 끝까지 완벽하게 통했어. 이런 건 정말 오랜만이야. 어쩌면… 내 마법이 드디어 돌아오고 있나 봐."}},
     {npc:"Your turn. Tell me about yesterday. Start with 'Yesterday I'.",ko:"네 차례야. 어제 일을 말해 봐. 'Yesterday I'로 시작해."},
     {me:{hint:"Yesterday I went to the park.",ko:"어제 나는 공원에 갔어요.",ok:["Yesterday I","Yesterday I went","Yesterday I saw","Yesterday I ate","Yesterday I played"]}},
     {npc:"Wonderful! Yesterday I turned a cat blue. Today I turned it back. Class dismissed!",ko:"멋져! 어제 난 고양이를 파랗게 만들었고, 오늘은 되돌렸어. 수업 끝!"}]}}}],
 end:{title:'English class 3 done',sub:'Ms. Ember · 영어 수업 3 끝'}},
{id:'history3',tag:'WORLD HISTORY',start:{u:12,s:14,r:4.2},req:['english3'],fresh:true,call:{t:'World History 3 · Room 101',ko:'세계사 수업 3 · 101호 교실로 가세요'},
 board:['History','1892','Ellis Island','Lady Liberty'],
 steps:[
  {goal:'Listen to Mr. Oak',ko:'오크 선생님 이야기를 들어요',
   npc:{kind:'kstaff',mh:'oak',who:'Mr. Oak',sub:'세계사 선생님',face:'#573a22',hair:'#83804c',u:14.45,s:20.4,h:Math.PI,come:false,cam:CLASSCAM,r:7.5,flee:[8,10.6],
    talk:{steps:[
     {npc:"Students. Today's story is about coming to New York. I know this story. A little too well.",ko:"학생들. 오늘 이야기는 뉴욕에 오는 이야기다. 나는 이 이야기를 안다. 좀 지나치게 잘."},
     {npc:"Long ago, millions of people came to New York by ship. First, they saw the Statue of Liberty. Then they stopped at Ellis Island.",ko:"오래전, 수백만 명이 배를 타고 뉴욕에 왔다. 먼저 자유의 여신상을 봤지. 그다음 엘리스섬에 들렀다.",
      easy:{npc:"Long ago, many people came to New York by ship. They saw the Statue of Liberty. Then they stopped at an island.",ko:"오래전, 많은 사람들이 배를 타고 뉴욕에 왔다. 자유의 여신상을 봤지. 그리고 섬에 들렀다."},
      hard:{npc:"Starting in 1892, millions of immigrants crossed the ocean by ship. Their first sight was the Statue of Liberty, and their first stop was Ellis Island.",ko:"1892년부터 수백만 명의 이민자가 배를 타고 바다를 건넜다. 처음 본 것은 자유의 여신상, 처음 들른 곳은 엘리스섬이었다."}},
     {npc:"Now you tell me. How did they come to New York?",ko:"이제 네가 말해 봐. 그 사람들은 어떻게 뉴욕에 왔지?"},
     {me:{hint:"They came by ship.",ko:"배를 타고 왔어요.",ok:["They came by ship","by ship","by boat","They came by boat"]}},
     {npc:"Yes. I came by ship too. As a log. Then a storm threw me into the sea. A whale carried me the rest of the way.",ko:"그래. 나도 배로 왔다. 통나무인 척하고. 그런데 폭풍이 나를 바다에 던졌다. 나머지 길은 고래가 날라 줬지."},
     {npc:"So. What did the people see first?",ko:"그래서. 사람들이 처음 본 건 뭐였지?"},
     {pick:{opts:[{t:"The Statue of Liberty.",ok:true},{t:"A whale.",re:"That was me. Not them. They had a better trip.",ko:"그건 나다. 그 사람들 아니고. 그 사람들은 더 편하게 왔다."},{t:"Times Square.",re:"Times Square is far from the water. And it was not bright yet.",ko:"타임스스퀘어는 물가에서 멀다. 그리고 그땐 아직 환하지도 않았다."}]}},
     {npc:"Right. Everyone here came from somewhere. Where are you from? Say 'I am from' and the place.",ko:"맞다. 여기 있는 모두가 어딘가에서 왔다. 너는 어디서 왔지? 'I am from'에 그곳을 붙여 말해라."},
     {me:{hint:"I am from Korea.",ko:"저는 한국에서 왔어요.",ok:["I am from","I'm from","from Korea","I am from Korea"]}},
     {npc:"From far away, like me. Maybe that is why I woke up. To travel. To arrive. ...I will think about it on the bench. Class dismissed.",ko:"나처럼 먼 데서 왔구나. 어쩌면 그래서 내가 깨어났는지도 모른다. 떠나고, 닿으려고. …벤치에서 생각해 보마. 수업 끝.",
      hard:{npc:"From far away, just like me. Perhaps that's why I woke up: to make the journey, to arrive somewhere new. ...I'll ponder that on my bench. Class dismissed.",ko:"나처럼 먼 데서 왔구나. 어쩌면 그래서 내가 깨어났는지도 모른다. 먼 길을 떠나 새로운 곳에 닿으려고. …벤치에서 곰곰이 생각해 보마. 수업 끝."}}]}}}],
 end:{title:'World History 3 done',sub:'Mr. Oak · 세계사 수업 3 끝'}},
{id:'korean3',tag:'KOREAN',start:{u:12,s:14,r:4.2},req:['history3'],fresh:true,call:{t:'Korean class 3 · Room 101',ko:'한국어 수업 3 · 101호 교실로 가세요'},
 board:['Korean','안녕하세요','맛있어','좋아해'],
 steps:[
  {goal:'Help Navis learn',ko:'네이비스 선생님을 도와요',
   npc:{kind:'kstaff',mh:'navis',who:'Navis',sub:'한국어 선생님',face:'#212837',hair:'#358f9d',u:14.45,s:20.4,h:Math.PI,come:false,cam:CLASSCAM,r:7.5,flee:[8,10.6],
    talk:{steps:[
     {npc:"Greetings. Today's problem: Korean has two hellos. 안녕하세요 and 안녕. This is not efficient. Why two?",ko:"반갑다. 오늘의 문제: 한국어에는 인사가 둘이다. 안녕하세요와 안녕. 효율적이지 않다. 왜 둘인가?",
      easy:{npc:"Hello. Korean has two hellos: 안녕하세요 and 안녕. Why two?",ko:"안녕. 한국어에는 인사가 둘이다. 안녕하세요와 안녕. 왜 둘인가?"}},
     {pick:{opts:[{t:"안녕하세요 is polite, for teachers. 안녕 is for friends.",ok:true},{t:"One is for morning, one is for night.",re:"Negative. I said 안녕 to a grandmother at noon. She frowned.",ko:"아니다. 정오에 할머니께 안녕이라고 했더니 얼굴을 찌푸리셨다."},{t:"They are exactly the same.",re:"Same? Then why did the grandmother frown at me?",ko:"같다고? 그럼 할머니는 왜 나를 보고 얼굴을 찌푸리셨나?"}]}},
     {npc:"Polite for elders. Saved. I will apologize to the grandmother. Word two: 맛있어. I cannot taste. Describe it.",ko:"어른께는 공손하게. 저장. 할머니께 사과드리겠다. 두 번째 낱말: 맛있어. 나는 맛을 못 본다. 설명해라."},
     {pick:{opts:[{t:"It means 'It's delicious.'",ok:true},{t:"It means 'It's expensive.'",re:"Humans say it about free food too. So, no.",ko:"인간은 공짜 음식에도 그 말을 한다. 그러니 아니다."},{t:"It means 'It's hot.'",re:"They say it about ice cream. Ice cream is not hot. I checked.",ko:"아이스크림에도 그 말을 한다. 아이스크림은 뜨겁지 않다. 확인했다."}]}},
     {npc:"Word three: 좋아해. This word is... not for me. A friend asked me. A friend who is not me.",ko:"세 번째 낱말: 좋아해. 이 낱말은… 내가 궁금한 게 아니다. 친구가 물어봤다. 내가 아닌 친구가.",
      hard:{npc:"Word three: 좋아해. To be clear, this question is... not for me. A friend asked. A friend who is definitely not me.",ko:"세 번째 낱말: 좋아해. 분명히 해 두자면, 이 질문은… 내 것이 아니다. 친구가 물어봤다. 확실히 내가 아닌 친구가."}},
     {pick:{opts:[{t:"It means 'I like you.'",ok:true},{t:"It means 'I hate you.'",re:"Hate? Then my friend's circuits would be cold. They are not cold. ...Their circuits.",ko:"싫어한다고? 그럼 그 친구 회로가 차가울 거다. 차갑지 않다. …그 친구 회로가."},{t:"It means 'See you later.'",re:"No. That is 또 봐. I know that one. I say it to the river every night.",ko:"아니다. 그건 또 봐다. 그건 안다. 매일 밤 강에게 그 말을 한다."}]}},
     {npc:"I like you... My friend will probably never say it. Probably. Topic change. Say 안녕하세요 and its meaning, in English.",ko:"좋아해… 그 친구는 아마 절대 말 안 할 거다. 아마. 주제 바꾸자. 안녕하세요와 그 뜻을 영어로 말해라."},
     {me:{hint:"Annyeonghaseyo means hello.",ko:"안녕하세요는 '안녕하세요(hello)'라는 뜻이에요.",ok:["means hello","Annyeonghaseyo means hello","hello","means hi"]}},
     {npc:"안녕하세요, student. See? Polite. My data grew by nine percent this week. Class dismissed.",ko:"안녕하세요, 학생. 봤지? 공손하다. 이번 주 내 자료가 9퍼센트 늘었다. 수업 끝."}]}}}],
 end:{title:'Korean class 3 done',sub:'Navis · 한국어 수업 3 끝'}}

];
