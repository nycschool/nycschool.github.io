/* 화면 글 언어(2026-12-16 TR1, 사용자 선택): 한국어로만 나오던 화면 글을 기기 언어에 맞춰 영어·일본어·스페인어로 보여 준다.
   언어 고르기: 게임하는법 창에서 고른 언어(localStorage cx-howlang) → 없으면 기기 언어 → ko·en·ja·es가 아니면 영어.
   쓰는 법: TX('로비') → 지금 언어 글. TX('{0}층 · {1}', 2, '도서관')처럼 {0}{1} 자리를 채울 수 있다(채울 값도 사전에 있으면 번역).
   HTML의 고정 글은 data-tx="한국어 원문"을 붙이면 언어가 바뀔 때 innerHTML을 바꾼다. 사전에 없는 글은 한국어 그대로 나온다.
   대사(영어 + 번역보기)는 school/talk.js가 따로 맡는다. 게임하는법 창 글은 index.html HOWTO 안에 4개 언어로 있다 */
(function(){
  const SUP=['ko','en','ja','es'],IX={en:0,ja:1,es:2};
  const pick=()=>{try{const s=localStorage.getItem('cx-howlang');if(SUP.includes(s))return s}catch(e){}const n=String(navigator.language||'').slice(0,2).toLowerCase();return SUP.includes(n)?n:'en'};
  let lang=pick();
  const D={   // 한국어 원문: [영어, 일본어, 스페인어]
    // 제목(2026-12-16 사용자 선택, docs/decisions.md)
    '갑자기 미국고등학생이 되었다':["Suddenly, I'm a New York High Schooler",'突然、ニューヨークの高校生になった','De repente, estudiante de secundaria en Nueva York'],
    '갑자기<br>미국고등학생이<br>되었다':["Suddenly,<br>I'm a New York<br>High Schooler",'突然、<br>ニューヨークの<br>高校生になった','De repente,<br>estudiante de secundaria<br>en Nueva York'],
    // 첫 화면 버튼
    '눌러서 시작':['Tap to start','タップしてスタート','Toca para empezar'],
    '게임하는법':['How to play','遊び方','Cómo jugar'],
    // 일시정지 메뉴·관리자
    '옷 변경하기 (관리자)':['(admin)','着替え(管理者)','Cambiar ropa (admin)'],
    'Random / 무작위':['Random','Random / ランダム','Random / Aleatorio'],
    // 일시정지 메뉴(영어 큰 글씨 + 밑에 작은 번역, 영어일 때는 작은 글 숨김 — 빈 글)
    '일시정지':['','一時停止','Pausa'],
    '계속하기':['','続ける','Continuar'],
    '소리: 켬':['','サウンド: オン','Sonido: sí'],
    '소리: 끔':['','サウンド: オフ','Sonido: no'],
    '게임 끄기':['','ゲームをやめる','Apagar el juego'],
    '게임을 끌까요?':['Turn off the game?','ゲームをやめますか?','¿Apagar el juego?'],
    '네, 끌게요':['','はい、やめます','Sí, apagar'],
    '아니요, 계속할게요':['','いいえ、続けます','No, seguir jugando'],
    '눌러서 켜기':['Tap to turn on','タップしてオン','Toca para encender'],
    '옷 바꾸기':['Change outfit','着替える','Cambiar ropa'],
    '적용':['Apply','決定','Aplicar'],
    '뒤로':['Back','戻る','Atrás'],
    // 인물 고르기(STEP 1)·플레이어 정보(STEP 2)
    '‹ 뒤로':['‹ Back','‹ 戻る','‹ Atrás'],
    '단계 1 / 2':['STEP 1 / 2','ステップ 1 / 2','PASO 1 / 2'],
    '단계 2 / 2':['STEP 2 / 2','ステップ 2 / 2','PASO 2 / 2'],
    '학생증':['Student ID','学生証','Credencial de estudiante'],
    '입학 ▶':['Enroll ▶','入学 ▶','Inscribirme ▶'],
    '완료 ✓':['Done ✓','完了 ✓','Listo ✓'],
    '대대로 부자, 새 출발':['Old money, new start','名家の御曹司、新しいスタート','Familia rica, nuevo comienzo'],
    '비밀을 품은 햇살':['Sunshine with a secret','秘密を抱えたひだまり','Puro sol, con un secreto'],
    '내가 Chris Hartman이야.':["I'm Chris Hartman.",'オレがChris Hartmanだ。','Soy Chris Hartman.'],
    '스포트라이트를 위해 태어났다':['Born for the spotlight','スポットライトのために生まれた','Nacida para brillar'],
    '다른 인물도<br>곧 나와요':['More players<br>coming soon','新しいキャラ<br>近日登場','Más personajes<br>muy pronto'],
    '플레이어 정보':['Player info','プレイヤー情報','Datos del jugador'],
    '나에 대해 알려 주세요':['Tell us about you','あなたについて教えてください','Cuéntanos de ti'],
    '이름':['NAME','名前','NOMBRE'],
    '닉네임':['Nickname','ニックネーム','Apodo'],
    '나라 <small>선택</small>':['COUNTRY <small>Optional</small>','国 <small>任意</small>','PAÍS <small>Opcional</small>'],
    '나이 <small>선택</small>':['AGE <small>Optional</small>','年齢 <small>任意</small>','EDAD <small>Opcional</small>'],
    '고르지 않음':['Not selected','選択しない','Sin elegir'],
    '14세 미만':['Under 14','14歳未満','Menos de 14'],
    '20대':['20s','20代','20-29'],
    '30대':['30s','30代','30-39'],
    '40대':['40s','40代','40-49'],
    '50대 이상':['50+','50歳以上','50+'],
    '닉네임을 넣어 주세요':['Enter a nickname','ニックネームを入力してください','Escribe un apodo'],
    '시작하기':["Let's go",'はじめる','¡Vamos!'],
    '플레이 통계에만 쓰고 공유하지 않아요.':['Used only for play statistics. Not shared.','プレイ統計にだけ使い、共有しません。','Solo para estadísticas de juego. No se comparte.'],
    '로비 정문으로 나가면 46번가예요':['Go out the lobby front doors to reach W 46th St','ロビーの正面玄関を出ると46番街です','Sal por la puerta del vestíbulo a la calle W 46th'],
    // 로딩 화면 팁
    '팁: ':['Tip: ','ヒント: ','Consejo: '],
    '학교 로비 정문으로 나가요':['Walk out the front doors in the school lobby','学校のロビーの正面玄関から外に出よう','Sal por la puerta principal del vestíbulo'],
    'W 46th St로 나가면 미드타운 어디든 걸어갈 수 있어요':['Out on W 46th St you can walk anywhere in Midtown','W 46th Stに出れば、ミッドタウンのどこへでも歩いて行けます','En la calle W 46th puedes caminar por todo Midtown'],
    '횡단보도에서는 차가 멈춰 줘요. 대개는요':['Cars stop for you at crosswalks. Mostly','横断歩道では車が止まってくれます。たいていは','En los cruces los coches se detienen. Casi siempre'],
    // 알림
    '영어가 한 단계 더 잘 들려요':['Your English listening just leveled up','英語が一段とよく聞こえるようになりました','Tu oído para el inglés subió un nivel'],
    // 학교 방 이름
    '로비':['Lobby','ロビー','Vestíbulo'],
    '사물함 복도':['Locker hallway','ロッカー廊下','Pasillo de casilleros'],
    '교실 101':['Room 101','101教室','Aula 101'],
    '교실 201':['Room 201','201教室','Aula 201'],
    '교실 202':['Room 202','202教室','Aula 202'],
    '교실 301':['Room 301','301教室','Aula 301'],
    '교실 302':['Room 302','302教室','Aula 302'],
    '교실 303':['Room 303','303教室','Aula 303'],
    '교실 305':['Room 305','305教室','Aula 305'],
    '카페테리아':['Cafeteria','カフェテリア','Cafetería'],
    '옆 통로':['Side corridor','横の通路','Pasillo lateral'],
    '강당':['Auditorium','講堂','Auditorio'],
    '계단':['Stairs','階段','Escaleras'],
    '교무실':['Front office','職員室','Oficina'],
    '도서관':['Library','図書館','Biblioteca'],
    '2층 복도':['2nd floor hallway','2階の廊下','Pasillo del 2.º piso'],
    '3층 복도':['3rd floor hallway','3階の廊下','Pasillo del 3.er piso'],
    '과학실':['Science lab','理科室','Laboratorio de ciencias'],
    '미술실':['Art room','美術室','Aula de arte'],
    '{0}층 · {1}':['Floor {0} · {1}','{0}階 · {1}','Piso {0} · {1}'],
    // 사물함
    '🔓 사물함 열기':['🔓 Open locker','🔓 ロッカーを開ける','🔓 Abrir casillero'],
    '🔐 사물함 #{0}':['🔐 Locker #{0}','🔐 ロッカー #{0}','🔐 Casillero #{0}'],
    '닫기':['Close','閉じる','Cerrar'],
    '📕 미국 역사 교과서':['📕 US history textbook','📕 アメリカ史の教科書','📕 Libro de historia de EE. UU.'],
    '📗 대수 II 문제집':['📗 Algebra II workbook','📗 代数IIの問題集','📗 Cuaderno de Álgebra II'],
    '📓 공책 세 권':['📓 Three notebooks','📓 ノート3冊','📓 Tres cuadernos'],
    '🗓️ 시간표':['🗓️ Class schedule','🗓️ 時間割','🗓️ Horario de clases'],
    '🖼️ 문에 붙인 사진':['🖼️ Photos on the door','🖼️ 扉に貼った写真','🖼️ Fotos pegadas en la puerta'],
    '👟 체육복과 운동화':['👟 Gym clothes and sneakers','👟 体操服とスニーカー','👟 Ropa de deporte y tenis'],
    '🍎 사과 하나':['🍎 An apple','🍎 りんご1個','🍎 Una manzana'],
    '🎧 이어폰':['🎧 Earbuds','🎧 イヤホン','🎧 Audífonos'],
    '✏️ 필통':['✏️ Pencil case','✏️ 筆箱','✏️ Estuche'],
    '🔑 자물쇠 번호 쪽지':['🔑 Note with the lock combination','🔑 ダイヤル番号のメモ','🔑 Nota con la combinación'],
    '🧥 후드티':['🧥 Hoodie','🧥 パーカー','🧥 Sudadera'],
    '🏀 농구공':['🏀 Basketball','🏀 バスケットボール','🏀 Balón de básquetbol'],
    // 수업 시간 안내(화면 위 표시창)
    '{0}시간 {1}분':['{0}h {1}m','{0}時間{1}分','{0} h {1} min'],
    '{0}교시 시작까지 {1}':['Period {0} starts in {1}','{0}時間目まで {1}','El periodo {0} empieza en {1}'],
    '{0}교시 수업 중 · 끝까지 {1}':['Period {0} · ends in {1}','{0}時間目 授業中 · 残り {1}','Periodo {0} · termina en {1}'],
    '방과 후 · 내일 1교시는 08:00':['After school · Period 1 tomorrow at 08:00','放課後 · 明日の1時間目は08:00','Después de clases · Mañana el periodo 1 es a las 08:00'],
    // 미션 대화 창 이름 밑 글·끝 알림(school/missions.js)
    '교무실 직원':['Front office staff','職員室のスタッフ','Personal de la oficina'],
    '10학년':['10th grade','10年生','10.º grado'],
    '10학년 · Jamie 절친':["10th grade · Jamie's best friend",'10年生 · Jamieの親友','10.º grado · mejor amigo de Jamie'],
    '10학년 · 인스타 셀럽':['10th grade · Insta celeb','10年生 · インスタの人気者','10.º grado · celebridad de Insta'],
    '검은 후드티':['Black hoodie','黒いパーカー','Sudadera negra'],
    '강당 음향 콘솔 · 음성 인식':['Auditorium sound console · Voice control','講堂の音響卓 · 音声認識','Consola de sonido del auditorio · Control por voz'],
    'First day · 교무실 등록 끝':['First day · Checked in at the front office','First day · 職員室で登録完了','First day · Registro en la oficina listo'],
    // 미니맵 학교 이름표(cities/manhattan/city.js)
    '엘리스 하트먼 고등학교':['Ellis Hartman High School','エリス・ハートマン高校','Escuela Ellis Hartman']
  };
  const one=k=>{if(lang==='ko'||k==null)return k;const r=D[k];return r?r[IX[lang]]:k};
  const TX=(k,...a)=>{let s=one(k);if(a.length&&s!=null)s=String(s).replace(/\{(\d)\}/g,(m,i)=>a[i]==null?'':one(String(a[i])));return s};
  const apply=()=>{try{document.documentElement.lang=lang;document.querySelectorAll('[data-tx]').forEach(e=>{e.innerHTML=TX(e.dataset.tx)})}catch(e){}};
  window.TX=TX;
  window.UIL={get lang(){return lang},set(l){if(!SUP.includes(l)||l===lang)return;lang=l;apply();try{window.dispatchEvent(new Event('ns-lang'))}catch(e){}},apply,has:k=>k in D};
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',apply);else apply();
})();
