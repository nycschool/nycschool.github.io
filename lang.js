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
    // 알림
    '영어가 한 단계 더 잘 들려요':['Your English listening just leveled up','英語が一段とよく聞こえるようになりました','Tu oído para el inglés subió un nivel'],
    // 학교 방 이름
    '로비':['Lobby','ロビー','Vestíbulo'],
    '사물함 복도':['Locker hallway','ロッカー廊下','Pasillo de casilleros'],
    '교실 101':['Room 101','101教室','Aula 101'],
    '교실 201':['Room 201','201教室','Aula 201'],
    '교실 202':['Room 202','202教室','Aula 202'],
    '카페테리아':['Cafeteria','カフェテリア','Cafetería'],
    '옆 통로':['Side corridor','横の通路','Pasillo lateral'],
    '강당':['Auditorium','講堂','Auditorio'],
    '계단':['Stairs','階段','Escaleras'],
    '교무실':['Front office','職員室','Oficina'],
    '도서관':['Library','図書館','Biblioteca'],
    '2층 복도':['2nd floor hallway','2階の廊下','Pasillo del 2.º piso'],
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
    // 학생 이름
    '제이미':['Jamie','ジェイミー','Jamie'],
    '크리스':['Chris','クリス','Chris'],
    '레이첼':['Rachel','レイチェル','Rachel'],
    '케이트':['Kate','ケイト','Kate'],
    // 미션 대화 창 이름 밑 글·끝 알림(school/missions.js)
    '교무실 직원':['Front office staff','職員室のスタッフ','Personal de la oficina'],
    '10학년':['10th grade','10年生','10.º grado'],
    '10학년 · 제이미 절친':["10th grade · Jamie's best friend",'10年生 · ジェイミーの親友','10.º grado · mejor amigo de Jamie'],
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
