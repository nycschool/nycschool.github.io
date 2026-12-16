/* 학교 대화 미션 내용(2026-12-15 학교PO3). 엔진은 index.html '학교 대화 미션', 대화 창은 school/talk.js
   게임 주목적: 비영어권 학생의 영어 학습. 학생이 다가와 말을 걸고, 마이크로 영어 대답해서 미션을 푼다. 미션은 흥미진진하게(사용자 요청)
   좌표 u·s: 학교 좌표(cities/manhattan/extras.js 학교 블록). 복도 s≈8, 카페테리아 u≈-13.8 s 10~28, 옆 통로 u≈3.5 s 10~22, 강당 u 1.5~18.5 s 22~36(무대 s 31~, 의자 s 22.6~29.4, 왼쪽 통로 u<5.4·가운데 통로 u≈11.5)
   인물: 주인공은 제이미(docs/WORLD.md). 크리스(제이미 절친·문제아)·레이첼·케이트. 넷 다 10학년이고 서로 반말 */
/* 레벨별 대사(2026-12-15 ET2): 단계에 easy:{…}(레벨 1~3)·hard:{…}(레벨 8~10)를 붙이면 그 레벨대에서 바꿔 씀(4~7은 원래 문장). me의 ok는 원래 ok에 더해짐. school/talk.js band() */
window.SCHOOL_MISSIONS=[
{id:'office',tag:'FIRST DAY',start:{u:-10,s:8,r:7},skip:()=>!!(window.LEVEL&&LEVEL.has()),   // 등교 첫날 교무실(2026-12-15 ET2, 사용자 선택: 시안 A·직원 K). 대답 고르기로 처음 영어 레벨을 정한다(lv 낮은 질문→높은 질문). 레벨이 이미 있으면 건너뜀
 steps:[
  {goal:'Check in with K at the front office',ko:'교무실 직원 K에게 등록하세요',
   npc:{kind:'kstaff',mh:'kay',who:'K',sub:'교무실 직원',face:'#e8bfa0',hair:'#c9a46a',u:-11,s:1.9,h:0,come:false,r:2.6,stay:true,again:{steps:[{npc:"Hi again! Do you need anything? Room 305 is on the third floor.",ko:"또 왔네! 필요한 거 있니? 305호는 3층이야.",easy:{npc:"Hi again! Room 305 is on the third floor.",ko:"또 왔네! 305호는 3층이야."},hard:{npc:"Back again? If you get turned around, Room 305 is up on the third floor.",ko:"또 왔어? 길 헤매면, 305호는 3층에 있어."}}]},
    talk:{after:r=>{window.LEVEL&&LEVEL.place(r);window.LOGIN&&setTimeout(()=>LOGIN.offer(),600)},steps:[   /* 레벨 테스트 뒤 비로그인자에게 로그인 권하기(2026-12-16 FD3) */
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
     {npc:"Dude! Every door in the school just locked. Nobody can get out.",ko:"야! 학교 문이 전부 방금 잠겼어. 아무도 못 나가.",easy:{npc:"Hey! All the doors are locked. We can't go out.",ko:"야! 문이 다 잠겼어. 나갈 수가 없어."},hard:{npc:"Dude, the whole building just went into lockdown. Every single exit is sealed shut.",ko:"야, 건물 전체가 방금 봉쇄됐어. 출구가 하나도 빠짐없이 꽉 막혔어."}},
     {me:{hint:"What? Who did it?",ko:"뭐? 누가 그랬어?",ok:["What? Who did it?","Who did it?","What happened?","Who did that?","Who locked the doors?"]},easy:{me:{hint:"Who did it?",ko:"누가 그랬어?",ok:["Who did it?"]}},hard:{me:{hint:"Wait, seriously? Who's behind this?",ko:"잠깐, 진짜? 누가 이런 거야?",ok:["Who's behind this?", "Who is behind this?"]}}},
     {npc:"No idea. And listen... that creepy music on the speakers? Someone hacked the sound system.",ko:"몰라. 그리고 들어 봐… 스피커에서 나오는 저 소름 끼치는 음악? 누가 음향 시스템을 해킹했어.",easy:{npc:"I don't know. And listen. Someone is playing scary music on the speakers.",ko:"몰라. 그리고 들어 봐. 누가 스피커로 무서운 음악을 틀고 있어."},hard:{npc:"No clue. And that eerie music blasting through the speakers? Somebody must've hacked into the PA system.",ko:"전혀 모르겠어. 그리고 스피커에서 쾅쾅 울리는 저 으스스한 음악? 누가 교내 방송 시스템을 해킹한 게 분명해."}},
     {npc:"Rachel was in the cafeteria when it started. Go ask her what she saw.",ko:"시작될 때 레이첼이 카페테리아에 있었어. 가서 뭘 봤는지 물어봐.",easy:{npc:"Rachel was in the cafeteria. Go and ask her.",ko:"레이첼이 카페테리아에 있었어. 가서 물어봐."},hard:{npc:"Rachel was in the cafeteria when it all went down. Go find out what she witnessed.",ko:"이 일이 터졌을 때 레이첼이 카페테리아에 있었어. 걔가 뭘 목격했는지 알아봐."}},
     {me:{hint:"Okay, I'll go ask her.",ko:"알았어, 가서 물어볼게.",ok:["Okay, I'll go ask her","Okay I will ask her","Let's go","Okay, I'm going","I'll ask Rachel"]},easy:{me:{hint:"Okay, I'll go.",ko:"알았어, 갈게.",ok:["Okay I'll go", "I'll go"]}},hard:{me:{hint:"On it. I'll go talk to her right now.",ko:"맡겨. 지금 바로 가서 얘기해 볼게.",ok:["On it", "I'll go talk to her", "I'll talk to her right now"]}}}]}}},
  {goal:'Find Rachel in the cafeteria',ko:'카페테리아에서 레이첼을 찾으세요',
   npc:{kind:'rachel',who:'Rachel',sub:'10학년',face:'#f3cfb0',hair:'#e8c860',u:-13.8,s:17,h:Math.PI,r:3,
    talk:{steps:[
     {npc:"Jamie! Thank God. Did you hear that music? It's giving me chills.",ko:"제이미! 다행이다. 저 음악 들었어? 소름 돋아.",easy:{npc:"Jamie! I'm so happy to see you. That music is scary.",ko:"제이미! 너 보니까 정말 좋다. 저 음악 무서워."},hard:{npc:"Jamie! Thank goodness you're here. That music is seriously creeping me out.",ko:"제이미! 네가 와서 정말 다행이다. 저 음악 진짜 소름 끼쳐."}},
     {me:{hint:"What did you see?",ko:"뭘 봤어?",ok:["What did you see?","Did you see anything?","What happened here?","Did you see someone?"]},hard:{me:{hint:"Did you notice anything strange?",ko:"이상한 거 못 봤어?",ok:["Did you notice anything strange?", "Did you notice anything?", "Anything strange?"]}}},
     {npc:"Someone in a black hoodie ran past the window. He dropped this key card.",ko:"검은 후드티 입은 누가 창문 옆으로 뛰어갔어. 이 열쇠 카드를 떨어뜨렸어.",easy:{npc:"A boy in a black hoodie ran by. He dropped this card.",ko:"검은 후드티 입은 남자애가 뛰어갔어. 이 카드를 떨어뜨렸어."},hard:{npc:"A guy in a black hoodie bolted past the window, and he dropped this key card on his way out.",ko:"검은 후드티 입은 남자가 창문 옆을 휙 지나갔는데, 가면서 이 열쇠 카드를 떨어뜨렸어."}},
     {me:{hint:"Can I have the key card?",ko:"그 열쇠 카드 나 줄래?",ok:["Can I have the key card?","Can I have it?","Give me the key card","Can you give it to me?","May I have the key card?"]},easy:{me:{hint:"Can I have it?",ko:"그거 줄래?",ok:["Can I have it?"]}},hard:{me:{hint:"Mind if I hang on to that key card?",ko:"그 열쇠 카드 내가 갖고 있어도 될까?",ok:["Mind if I hang on to that key card?", "Mind if I keep it?", "Can I hang on to it?", "Mind if I take it?"]}}},
     {npc:"Here. It says 'AUDITORIUM'. Kate was near there. Be careful, okay?",ko:"여기. '강당'이라고 적혀 있어. 케이트가 그 근처에 있었어. 조심해, 알았지?",easy:{npc:"Here. It says 'AUDITORIUM'. Kate was there. Be careful!",ko:"여기. '강당'이라고 적혀 있어. 케이트가 거기 있었어. 조심해!"},hard:{npc:"Sure. It's labeled 'AUDITORIUM'. Kate was hanging around there earlier. Watch your back, okay?",ko:"그래. '강당'이라고 적혀 있어. 케이트가 아까 그 근처를 어슬렁거렸어. 몸조심해, 알았지?"}}]}},
   toast:['Key card','Rachel gave you the auditorium key card']},
  {goal:'Find Kate near the auditorium',ko:'강당 근처에서 케이트를 찾으세요',
   npc:{kind:'kate',who:'Kate',sub:'10학년 · 인스타 셀럽',face:'#f0c8a6',hair:'#3a2216',u:3.5,s:16,h:Math.PI,r:3,
    talk:{steps:[
     {npc:"Ugh, this lockdown is ruining my livestream. What do you want?",ko:"으, 이 봉쇄 때문에 내 라이브 방송 망했어. 뭐야?",easy:{npc:"Ugh, I can't do my live video now. What do you want?",ko:"으, 이제 라이브 방송을 못 해. 뭐야?"},hard:{npc:"Ugh, this lockdown is totally wrecking my livestream. What do you want?",ko:"으, 이 봉쇄 때문에 내 라이브 방송이 완전 엉망이야. 뭐야?"}},
     {me:{hint:"Did you see a guy in a black hoodie?",ko:"검은 후드티 입은 애 봤어?",ok:["Did you see a guy in a black hoodie?","Did you see someone in a hoodie?","Did you see a guy in a hoodie?","Did you see the hoodie guy?"]},easy:{me:{hint:"Did you see a boy in a hoodie?",ko:"후드티 입은 남자애 봤어?",ok:["Did you see a boy in a hoodie?", "Did you see a boy?"]}},hard:{me:{hint:"Have you seen a guy in a black hoodie around here?",ko:"이 근처에서 검은 후드티 입은 남자 봤어?",ok:["Have you seen a guy in a black hoodie around here?", "Have you seen a guy in a hoodie?", "Have you seen the hoodie guy?"]}}},
     {npc:"Maybe. He went into the auditorium. He typed a code on the sound console. I saw it. One, nine, eight, four.",ko:"아마도. 강당으로 들어갔어. 음향 콘솔에 코드를 눌렀어. 내가 봤지. 1, 9, 8, 4.",easy:{npc:"Yes. He went into the auditorium. He put in a code: one, nine, eight, four.",ko:"응. 강당에 들어갔어. 코드를 눌렀어: 1, 9, 8, 4."},hard:{npc:"Maybe. He slipped into the auditorium and punched a code into the sound console. I caught it: one, nine, eight, four.",ko:"아마. 강당에 슬쩍 들어가서 음향 콘솔에 코드를 눌렀어. 내가 봤지: 1, 9, 8, 4."}},
     {me:{hint:"Thanks, Kate! You're the best.",ko:"고마워, 케이트! 최고야.",ok:["Thanks, Kate! You're the best","Thank you Kate","Thanks Kate","Thank you so much","You're the best"]},easy:{me:{hint:"Thank you, Kate!",ko:"고마워, 케이트!",ok:["Thank you, Kate!"]}},hard:{me:{hint:"Thanks, Kate. I owe you one.",ko:"고마워, 케이트. 신세 졌다.",ok:["Thanks Kate I owe you one", "I owe you one", "Thanks I owe you"]}}},
     {npc:"I know. Now go, before he gets away.",ko:"알아. 이제 가, 걔가 도망가기 전에.",easy:{npc:"I know. Now go! Go fast!",ko:"알아. 이제 가! 빨리!"},hard:{npc:"I know. Now hurry, before he gives you the slip.",ko:"알아. 이제 서둘러, 걔가 빠져나가기 전에."}}]}}},
  {goal:'Go into the auditorium',ko:'강당으로 들어가세요',
   npc:{kind:'hood',who:'???',sub:'검은 후드티',face:'#111114',hair:'#111114',u:4.6,s:27.5,h:Math.PI,r:7,flee:[17.8,30.3],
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
 end:{title:'Lockdown lifted!',sub:'But who was the guy in the hoodie? To be continued...'}}
];
