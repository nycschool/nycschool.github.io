/* 학교 대화 미션 내용(2026-12-15 학교PO3). 엔진은 index.html '학교 대화 미션', 대화 창은 school/talk.js
   게임 주목적: 비영어권 학생의 영어 학습. 학생이 다가와 말을 걸고, 마이크로 영어 대답해서 미션을 푼다. 미션은 흥미진진하게(사용자 요청)
   좌표 u·s: 학교 좌표(cities/manhattan/extras.js 학교 블록). 복도 s≈8, 카페테리아 u≈-13.8 s 10~28, 옆 통로 u≈3.5 s 10~22, 강당 u 1.5~18.5 s 22~36(무대 s 31~, 의자 s 22.6~29.4, 왼쪽 통로 u<5.4·가운데 통로 u≈11.5)
   인물: 주인공은 제이미(docs/WORLD.md). 크리스(제이미 절친·문제아)·레이첼·케이트. 넷 다 10학년이고 서로 반말 */
window.SCHOOL_MISSIONS=[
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
