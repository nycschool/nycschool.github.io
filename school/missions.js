/* 학교 대화 미션 내용(2026-12-15 학교PO3). 엔진은 index.html '학교 대화 미션', 대화 창은 school/talk.js
   게임 주목적: 비영어권 학생의 영어 학습. 학생이 다가와 말을 걸고, 마이크로 영어 대답해서 미션을 푼다. 미션은 흥미진진하게(사용자 요청)
   좌표 u·s: 학교 좌표(cities/manhattan/extras.js 학교 블록). 복도 s≈8, 카페테리아 u≈-13.8 s 10~28, 옆 통로 u≈3.5 s 10~22, 강당 u 1.5~18.5 s 22~36(무대 s 31~, 의자 s 22.6~29.4, 왼쪽 통로 u<5.4·가운데 통로 u≈11.5)
   인물: 주인공은 제이미(docs/WORLD.md). 크리스(제이미 절친·문제아)·레이첼·케이트. 넷 다 10학년이고 서로 반말 */
window.SCHOOL_MISSIONS=[
{id:'office',tag:'FIRST DAY',start:{u:-10,s:8,r:7},skip:()=>!!(window.LEVEL&&LEVEL.has()),   // 등교 첫날 교무실(2026-12-15 ET2, 사용자 선택: 시안 A·직원 K). 대답 고르기로 처음 영어 레벨을 정한다(lv 낮은 질문→높은 질문). 레벨이 이미 있으면 건너뜀
 steps:[
  {goal:'Someone from the front office is coming',ko:'교무실에서 누가 다가와요',
   npc:{kind:'kstaff',who:'K',sub:'교무실 직원',face:'#f0c3a1',hair:'#2b1a14',u:-5,s:8,h:Math.PI/2,come:true,r:9,flee:[-17,8],
    talk:{after:r=>window.LEVEL&&LEVEL.place(r),steps:[
     {npc:"Good morning! You look a little lost. Are you the new student?",ko:"좋은 아침! 좀 헤매는 것 같네. 새로 온 학생이니?"},
     {pick:{lv:1,opts:[{t:"Yes, I am.",ok:true},{t:"Good night!",re:"Good night? It's eight in the morning!",ko:"잘 자라고? 지금 아침 8시야!"},{t:"I am a teacher.",re:"Oh? You look a little young for that!",ko:"어머? 선생님이라기엔 좀 어려 보이는데!"}]}},
     {npc:"Welcome! I'm K from the front office. Do you have your transfer papers?",ko:"환영해! 난 교무실의 K야. 전학 서류 가져왔니?"},
     {pick:{lv:2,opts:[{t:"Yes, here they are.",ok:true},{t:"I'm fifteen years old.",re:"Good to know... but I asked about your papers.",ko:"알아 둘게… 근데 난 서류를 물어봤어."},{t:"No, thank you. I'm full.",re:"Full? I didn't offer you any food, sweetie!",ko:"배부르다고? 먹을 걸 준 적 없는데!"}]}},
     {npc:"Thanks. Which grade are you in?",ko:"고마워. 몇 학년이니?"},
     {pick:{lv:4,opts:[{t:"I'm in tenth grade.",ok:true},{t:"I'm in the gym.",re:"Ha, no, you're in the hallway. I mean, what year are you?",ko:"하하, 여긴 복도야. 몇 학년이냐는 거야."},{t:"My grade was an A.",re:"Impressive! But I meant your school year.",ko:"대단한데! 근데 학년을 물어본 거야."}]}},
     {npc:"Your homeroom is Room 305, with Mr. Harris. Do you know where that is?",ko:"담임 교실은 305호, 해리스 선생님 반이야. 어딘지 아니?"},
     {pick:{lv:6,opts:[{t:"No. Could you show me the way?",ok:true},{t:"Yes, I'm Mr. Harris.",re:"You are? Then who's teaching your class?",ko:"네가? 그럼 너희 반은 누가 가르치니?"},{t:"Room 305 is my favorite.",re:"Your favorite? You haven't even seen it yet!",ko:"제일 좋아한다고? 아직 가 보지도 않았잖아!"}]}},
     {npc:"Sure, it's on the third floor. And here's your locker combination. Please don't share it with anyone.",ko:"그래, 3층이야. 그리고 이건 사물함 비밀번호야. 아무한테도 알려 주지 마."},
     {pick:{lv:8,opts:[{t:"Got it. I'll keep it to myself.",ok:true},{t:"Sure, I'll tell everyone.",re:"Everyone?! That's exactly what I asked you not to do.",ko:"모두한테?! 그게 바로 하지 말라는 거야."},{t:"Can I share my lunch with you?",re:"That's sweet, but I was talking about your locker code.",ko:"고맙지만, 사물함 번호 얘기였어."}]}},
     {npc:"One more thing. If you're ever late, you have to sign in here first and get a tardy slip.",ko:"하나 더. 지각하면 먼저 여기서 이름 적고 지각 확인증을 받아야 해."},
     {pick:{lv:10,opts:[{t:"So if I'm late, I should stop by this office first?",ok:true},{t:"So I can skip class if I'm late?",re:"Nice try. Nobody skips class here.",ko:"좋은 시도였어. 여기선 아무도 수업 안 빠져."},{t:"So the office opens late?",re:"No, the office opens early. You should come on time!",ko:"아니, 교무실은 일찍 열어. 너는 제시간에 와야지!"}]}},
     {npc:"Perfect. Welcome to our school! Oh, and stay close to your friends today. Something feels... off.",ko:"좋아. 우리 학교에 온 걸 환영해! 아, 그리고 오늘은 친구들 곁에 있어. 뭔가… 이상해."}]}}}],
 end:{title:'Checked in',sub:'First day · 교무실 등록 끝'}},
{id:'lockdown',tag:'LOCKDOWN',start:{u:-10,s:8,r:7},
 steps:[
  {goal:'Someone is running toward you',ko:'누가 이쪽으로 뛰어와요',
   npc:{kind:'chris',who:'Chris',sub:'10학년 · 제이미 절친',face:'#e6b48e',hair:'#2a1a10',u:-1,s:8,h:Math.PI/2,come:true,r:10,
    talk:{steps:[
     {npc:"Dude! Every door in the school just locked. Nobody can get out.",ko:"야! 학교 문이 전부 방금 잠겼어. 아무도 못 나가."},
     {me:{hint:"What? Who did it?",ko:"뭐? 누가 그랬어?",ok:["What? Who did it?","Who did it?","What happened?","Who did that?","Who locked the doors?"]}},
     {npc:"No idea. And listen... that creepy music on the speakers? Someone hacked the sound system.",ko:"몰라. 그리고 들어 봐… 스피커에서 나오는 저 소름 끼치는 음악? 누가 음향 시스템을 해킹했어."},
     {npc:"Rachel was in the cafeteria when it started. Go ask her what she saw.",ko:"시작될 때 레이첼이 카페테리아에 있었어. 가서 뭘 봤는지 물어봐."},
     {me:{hint:"Okay, I'll go ask her.",ko:"알았어, 가서 물어볼게.",ok:["Okay, I'll go ask her","Okay I will ask her","Let's go","Okay, I'm going","I'll ask Rachel"]}}]}}},
  {goal:'Find Rachel in the cafeteria',ko:'카페테리아에서 레이첼을 찾으세요',
   npc:{kind:'rachel',who:'Rachel',sub:'10학년',face:'#f3cfb0',hair:'#e8c860',u:-13.8,s:17,h:Math.PI,r:3,
    talk:{steps:[
     {npc:"Jamie! Thank God. Did you hear that music? It's giving me chills.",ko:"제이미! 다행이다. 저 음악 들었어? 소름 돋아."},
     {me:{hint:"What did you see?",ko:"뭘 봤어?",ok:["What did you see?","Did you see anything?","What happened here?","Did you see someone?"]}},
     {npc:"Someone in a black hoodie ran past the window. He dropped this key card.",ko:"검은 후드티 입은 누가 창문 옆으로 뛰어갔어. 이 열쇠 카드를 떨어뜨렸어."},
     {me:{hint:"Can I have the key card?",ko:"그 열쇠 카드 나 줄래?",ok:["Can I have the key card?","Can I have it?","Give me the key card","Can you give it to me?","May I have the key card?"]}},
     {npc:"Here. It says 'AUDITORIUM'. Kate was near there. Be careful, okay?",ko:"여기. '강당'이라고 적혀 있어. 케이트가 그 근처에 있었어. 조심해, 알았지?"}]}},
   toast:['Key card','Rachel gave you the auditorium key card']},
  {goal:'Find Kate near the auditorium',ko:'강당 근처에서 케이트를 찾으세요',
   npc:{kind:'kate',who:'Kate',sub:'10학년 · 인스타 셀럽',face:'#f0c8a6',hair:'#3a2216',u:3.5,s:16,h:Math.PI,r:3,
    talk:{steps:[
     {npc:"Ugh, this lockdown is ruining my livestream. What do you want?",ko:"으, 이 봉쇄 때문에 내 라이브 방송 망했어. 뭐야?"},
     {me:{hint:"Did you see a guy in a black hoodie?",ko:"검은 후드티 입은 애 봤어?",ok:["Did you see a guy in a black hoodie?","Did you see someone in a hoodie?","Did you see a guy in a hoodie?","Did you see the hoodie guy?"]}},
     {npc:"Maybe. He went into the auditorium. He typed a code on the sound console. I saw it. One, nine, eight, four.",ko:"아마도. 강당으로 들어갔어. 음향 콘솔에 코드를 눌렀어. 내가 봤지. 1, 9, 8, 4."},
     {me:{hint:"Thanks, Kate! You're the best.",ko:"고마워, 케이트! 최고야.",ok:["Thanks, Kate! You're the best","Thank you Kate","Thanks Kate","Thank you so much","You're the best"]}},
     {npc:"I know. Now go, before he gets away.",ko:"알아. 이제 가, 걔가 도망가기 전에."}]}}},
  {goal:'Go into the auditorium',ko:'강당으로 들어가세요',
   npc:{kind:'hood',who:'???',sub:'검은 후드티',face:'#111114',hair:'#111114',u:4.6,s:27.5,h:Math.PI,r:7,flee:[17.8,30.3],
    talk:{steps:[
     {npc:"Stop right there. You shouldn't be here.",ko:"거기 멈춰. 넌 여기 있으면 안 돼."},
     {me:{hint:"Who are you? Why did you lock the school?",ko:"너 누구야? 왜 학교를 잠갔어?",ok:["Who are you? Why did you lock the school?","Who are you?","Why did you lock the school?","Why did you do this?"]}},
     {npc:"You'll find out soon. Very soon.",ko:"곧 알게 될 거야. 아주 곧."}]}},
   toast:['He ran away!','Stop the music at the sound console by the stage']},
  {goal:'Unlock the sound console by the stage',ko:'무대 앞 음향 콘솔을 여세요',
   npc:{prop:'console',who:'Sound Console',sub:'강당 음향 콘솔 · 음성 인식',face:'#2a3a5a',hair:'#7dffb0',u:4.3,s:30.2,h:Math.PI/2,r:2.4,
    talk:{steps:[
     {npc:"VOICE CONTROL LOCKED. Say the four-digit code.",ko:"음성 제어 잠김. 네 자리 코드를 말하세요."},
     {me:{hint:"One nine eight four.",ko:"1 9 8 4",ok:["One nine eight four","1984","1 9 8 4","nineteen eighty four"]}},
     {npc:"CODE ACCEPTED. Say a command.",ko:"코드 확인. 명령을 말하세요."},
     {me:{hint:"Turn off the music and unlock the doors.",ko:"음악을 끄고 문을 열어.",ok:["Turn off the music and unlock the doors","Turn off the music","Unlock the doors","Stop the music","Open the doors"]}},
     {npc:"MUSIC OFF. ALL DOORS UNLOCKED.",ko:"음악 꺼짐. 모든 문 열림."}]}}}],
 end:{title:'Lockdown lifted!',sub:'But who was the guy in the hoodie? To be continued...'}}
];
