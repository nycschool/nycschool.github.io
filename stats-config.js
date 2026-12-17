// 플레이어 데이터를 보낼 곳(구글 시트 Apps Script 웹 앱 주소). 비어 있으면 아무것도 보내지 않는다.
// 파이어베이스로 옮길 때는 이 파일과 index.html의 STATS 부분만 바꾼다. 자세한 건 docs/STATS.md
window.STATS_URL = 'https://script.google.com/macros/s/AKfycbzpgCETGxCBYEEiHrZiO_h2wId3xqB57wjS6u_eSIcLN9EYS7C6AkCdkR6Vhb68bMh1GA/exec';

// 회원 로그인 서버(구글 시트 Apps Script 웹 앱 주소, tools/account/README.md). 비어 있으면 로그인 기능이 꺼진다.
window.ACCOUNT_URL = 'https://script.google.com/macros/s/AKfycbzpgCETGxCBYEEiHrZiO_h2wId3xqB57wjS6u_eSIcLN9EYS7C6AkCdkR6Vhb68bMh1GA/exec';
