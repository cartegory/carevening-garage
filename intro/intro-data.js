/* 시동 → FM 인트로 설정. 문구와 채널은 여기서만 고치면 돼요. */
window.ACAR_INTRO = {
  issue: { month: '2027.01', label: '이달의 차', car: 'Mercedes-Benz W202', line: '각벤츠의 막내로만 기억하기엔 아까운 차' },

  /* 대시보드: photo를 넣으면 사진 위에 키·바늘·불빛을 얹어요. 비우면 임시 그림.
     좌표는 사진 크기 기준(px). key = 키 구멍 중심, gauges = 바늘 중심과 길이, 각도(도) */
  dash: { photo: 'assets/dash.jpg', w: 864, h: 1152,
          key: { x: 611, y: 662, r: 26 },
          gauges: [ { x: 421, y: 509, len: 44, from: -133, to: 128, idle: -133, w: 1.9 },     // 속도계 (사진 속 바늘은 지워 둠)
                    { x: 539, y: 518, len: 40, from: -125, to: 135, idle: -96, w: 1.8 } ] }, // 회전계, idle = 공회전 바늘 각도

  /* FM 채널: youtube = 유튜브 주소를 그대로 붙여 넣어요(영상 하나든 플레이리스트든). 비우면 '준비 중' */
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
