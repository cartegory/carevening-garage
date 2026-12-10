/* 시동 → 모니터(유튜브) 인트로 설정. 문구·사진·채널은 여기서만 고치면 돼요. */
window.ACAR_INTRO = {
  issue: { month: '2027.01' },   // 호가 바뀌면 다시 시동 화면이 보여요

  /* 스타트 버튼 사진: btn = 버튼 중심과 반지름(사진 픽셀 기준) */
  start: { photo: 'assets/start.jpg', w: 563, h: 374, btn: { x: 286, y: 178, r: 48 } },

  /* 모니터 사진: screen = 화면 자리, prev/next = 사진 속 ⏮ ⏭ 버튼 자리 (채널 넘기기) */
  monitor: { photo: 'assets/monitor.jpg', w: 710, h: 465,
             screen: { x: 213, y: 173, w: 311, h: 173 },
             prev: { x: 92, y: 276, w: 38, h: 34 }, next: { x: 138, y: 276, w: 40, h: 34 } },

  /* 채널: youtube = 유튜브 주소를 그대로(영상 하나든 재생목록이든). 비우면 '준비 중' */
  channels: [
    { freq: 88.1,  name: 'EVENING DRIVE', desc: '해 질 무렵 국도를 달릴 때', youtube: 'https://youtube.com/playlist?list=PLN6uzZZQSivIBjd9AlQrP9_nKvnUNAt-E' },
    { freq: 91.7,  name: 'CITY POP 1981', desc: '시티와 모토콤포가 달리던 도쿄', youtube: '' },
    { freq: 96.5,  name: 'MADNESS & SKA', desc: '아카이브닝이 다룬 음악 이야기', youtube: '' },
    { freq: 101.3, name: 'HIP-HOP GARAGE', desc: '랩 가사 속 그 차들', youtube: '' },
    { freq: 105.9, name: 'LATE NIGHT JAZZ', desc: '남산 순환로, 자정 이후', youtube: '' }
  ],

  skipText: '건너뛰기',
  againText: '다시 시동'
};
