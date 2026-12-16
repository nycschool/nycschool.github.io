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
 end:{title:'Lockdown lifted!',sub:'But who was the guy in the hoodie? To be continued...'}},
/* ---- 수업 3과목(2026-12-16 ET2, 사용자 선택: 화면은 시안 A(대화 창), 선생님마다 방식이 다름. 선생님: 영어 엠버·세계사 오크·한국어 네이비스) ----
   1층 교실 101(학교 좌표 u 6~18, s 10~22, 칠판 s 22). 선생님은 칠판 앞(u 14.2, s 20.4)에 서 있고, 교실에 들어오면 말을 건다.
   req: 앞에 끝나야 하는 미션, fresh: 앞 수업이 끝난 뒤 교실을 한 번 나갔다 와야 시작, call: 시작 전 위 안내 글
   방식: 엠버 = 마법 주문 고치기(낱말 뜻 고르기, 마법이 자꾸 실패함), 오크 = 300살 나무의 옛이야기를 듣고 말로 다시 말하기, 네이비스 = 감정을 배우는 기계에게 한국어 낱말을 영어로 설명해 주기 */
{id:'english',tag:'ENGLISH',start:{u:12,s:14,r:4.2},req:['lockdown'],fresh:true,call:{t:'English class · Room 101',ko:'영어 수업 · 101호 교실로 가세요'},
 steps:[
  {goal:'Listen to Ms. Ember',ko:'엠버 선생님 수업을 들어요',
   npc:{kind:'kstaff',mh:'ember',who:'Ms. Ember',sub:'영어 선생님',face:'#e8bfa0',hair:'#55321d',u:14.2,s:20.4,h:Math.PI,come:false,r:7.5,flee:[8,10.6],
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
 steps:[
  {goal:'Listen to Mr. Oak',ko:'오크 선생님 이야기를 들어요',
   npc:{kind:'kstaff',mh:'oak',who:'Mr. Oak',sub:'세계사 선생님',face:'#573a22',hair:'#83804c',u:14.2,s:20.4,h:Math.PI,come:false,r:7.5,flee:[8,10.6],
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
 steps:[
  {goal:'Help Navis learn',ko:'네이비스 선생님을 도와요',
   npc:{kind:'kstaff',mh:'navis',who:'Navis',sub:'한국어 선생님',face:'#212837',hair:'#358f9d',u:14.2,s:20.4,h:Math.PI,come:false,r:7.5,flee:[8,10.6],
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
 end:{title:'Korean class done',sub:'Navis · 한국어 수업 끝'}}
];
