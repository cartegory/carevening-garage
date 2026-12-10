/* A CAR EVENING 인트로: 시동 걸기 → FM 고르기 → 본문.
   아임웹 코드 위젯에는 <div id="acar-intro"></div> + intro-data.js + 이 파일을 불러오면 돼요.
   소리는 파일 없이 브라우저에서 직접 만들어요(셀모터·엔진·라디오 잡음). */
(function () {
  const D = window.ACAR_INTRO; if (!D) return;
  const KEY = 'acar-intro-done-' + D.issue.month;
  const force = /[?&]intro=1/.test(location.search);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const css = `
#acar-ov{position:fixed;top:0;right:0;bottom:0;left:0;z-index:2147483000;background:#050505;color:#f1eee9;font-family:Pretendard,'Noto Sans KR',sans-serif;overflow:hidden;opacity:1;transition:opacity .9s}
#acar-ov.out{opacity:0;pointer-events:none}
#acar-ov *{box-sizing:border-box}
#acar-ov .lat{font-family:Archivo,sans-serif;font-stretch:72%}
#acar-ov .skip{position:absolute;top:16px;right:16px;z-index:5;background:transparent;color:#a9a39a;border:1px solid #3a3733;border-radius:999px;padding:8px 14px;font:inherit;font-size:13px;cursor:pointer}
#acar-ov .skip:hover{color:#fff;border-color:#888}
#acar-ov .stage{position:absolute;top:0;right:0;bottom:0;left:0;display:flex;align-items:center;justify-content:center;transition:opacity .8s}
#acar-ov .stage.hide{opacity:0;pointer-events:none}
#acar-ov .dash{position:relative;width:min(100vw,177.78vh);aspect-ratio:16/9}
#acar-ov .dash svg,#acar-ov .dash img{position:absolute;top:0;left:0;width:100%;height:100%}
#acar-ov .dash.photo{position:absolute;top:0;right:0;bottom:0;left:0;width:auto;max-width:none;aspect-ratio:auto}
#acar-ov .dash.photo img{object-fit:cover;filter:brightness(.22) saturate(.5);transition:filter .5s}
#acar-ov.ign .dash.photo img{filter:brightness(.62) saturate(.85)}
#acar-ov.run .dash.photo img{filter:brightness(1) saturate(1);transition:filter 1.2s}
#acar-ov .kring{fill:none;stroke:#f1eee9;stroke-width:2;opacity:.8;animation:acarPulse 1.6s infinite}
#acar-ov.ign .kring{display:none}
@keyframes acarPulse{0%{opacity:.85}70%{opacity:0}100%{opacity:0}}
#acar-ov .needle{transition:transform 1.1s cubic-bezier(.3,.0,.2,1)}
#acar-ov .keyg{transition:transform .45s cubic-bezier(.4,1.6,.5,1);cursor:pointer}
#acar-ov .keyg:focus{outline:none}
#acar-ov .keyg:focus-visible .keyring{stroke:#d42a1f;stroke-width:4}
#acar-ov .warn{opacity:.12;transition:opacity .15s}
#acar-ov.ign .warn{opacity:1}
#acar-ov.run .warn{opacity:.12;transition:opacity .6s}
#acar-ov .glow{opacity:0;transition:opacity .8s}
#acar-ov.ign .glow{opacity:1}
#acar-ov .hint{position:absolute;left:0;right:0;bottom:6%;text-align:center;font-size:15px;color:#a9a39a;letter-spacing:.02em;animation:acarBlink 2.2s infinite}
#acar-ov.ign .hint,#acar-ov.ign .startbtn{display:none}
#acar-ov .btn.startbtn{display:none;position:absolute;left:50%;bottom:14%;transform:translateX(-50%);background:#f1eee9;color:#141312;border:0}
@media (pointer:coarse),(max-aspect-ratio:1/1){#acar-ov .btn.startbtn{display:inline-flex}#acar-ov .hint{bottom:8%}#acar-ov .dash{width:135vw;max-width:none}}
@keyframes acarBlink{50%{opacity:.35}}
#acar-ov .beam{position:absolute;top:0;right:0;bottom:0;left:0;opacity:0;transition:opacity 1.4s;background:
 radial-gradient(ellipse 34% 46% at 36% 54%,rgba(255,246,220,.97),rgba(255,240,205,.5) 50%,transparent 76%),
 radial-gradient(ellipse 34% 46% at 64% 54%,rgba(255,246,220,.97),rgba(255,240,205,.5) 50%,transparent 76%),#050505}
#acar-ov .beam.on{opacity:1}
#acar-ov .cover{position:relative;text-align:center;color:#141312;padding:0 24px;opacity:0;transform:translateY(12px);transition:opacity 1s .6s,transform 1s .6s}
#acar-ov .beam.on~.cover,#acar-ov .cover.on{opacity:1;transform:none}
#acar-ov .cover small{display:block;font-weight:800;font-size:15px;letter-spacing:.06em;color:#d42a1f}
#acar-ov .cover h1{margin:10px 0 8px;font-size:clamp(28px,8vw,96px);line-height:.95;font-weight:800;letter-spacing:-.01em}
#acar-ov .cover p{margin:0 0 26px;font-size:clamp(15px,2vw,19px)}
#acar-ov .btn{display:inline-flex;align-items:center;justify-content:center;min-height:50px;padding:0 26px;border-radius:999px;border:1.5px solid #141312;background:#141312;color:#fff;font:inherit;font-weight:800;font-size:16px;cursor:pointer}
#acar-ov .btn.ghost{background:transparent;color:inherit;border-color:currentColor}
#acar-ov .radio{width:min(94vw,900px);background:linear-gradient(#232120,#141312);border:1px solid #3a3733;border-radius:14px;padding:22px;box-shadow:0 30px 80px rgba(0,0,0,.6)}
#acar-ov .lcd{display:flex;align-items:baseline;gap:18px;flex-wrap:wrap;background:#0f1a10;border:1px solid #2c3a2c;border-radius:8px;padding:14px 18px;color:#9df29a;text-shadow:0 0 8px rgba(120,255,120,.45);font-family:'Courier New',monospace}
#acar-ov .lcd b{font-size:clamp(30px,6vw,46px);letter-spacing:.04em}
#acar-ov .lcd span{font-size:15px;opacity:.85}
#acar-ov .lcd em{font-style:normal;font-size:14px;width:100%;opacity:.7}
#acar-ov .scale{position:relative;height:64px;margin:18px 4px 6px;border-top:1px solid #3a3733;border-bottom:1px solid #3a3733;background:repeating-linear-gradient(90deg,#57524c 0 1px,transparent 1px 2.5%);cursor:pointer;touch-action:none}
#acar-ov .scale .nums{position:absolute;left:0;right:0;bottom:4px;display:flex;justify-content:space-between;font-size:12px;color:#a9a39a;padding:0 2px}
#acar-ov .scale .st{position:absolute;top:6px;width:6px;height:6px;margin-left:-3px;border-radius:50%;background:#f2c318}
#acar-ov .scale .nd{position:absolute;top:-6px;bottom:-6px;width:3px;margin-left:-1.5px;background:#d42a1f;box-shadow:0 0 10px rgba(212,42,31,.8)}
#acar-ov .row{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:14px;margin-top:14px}
#acar-ov .presets{display:flex;gap:8px;flex-wrap:wrap}
#acar-ov .presets button{min-width:46px;min-height:44px;border-radius:6px;border:1px solid #4a4640;background:#2a2826;color:#e8e3dc;font:inherit;font-weight:800;cursor:pointer}
#acar-ov .presets button[aria-pressed=true]{background:#f2c318;color:#141312;border-color:#f2c318}
#acar-ov .knob{width:64px;height:64px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#5a5650,#1d1b19 70%);border:2px solid #4a4640;position:relative;cursor:grab;touch-action:none}
#acar-ov .knob i{position:absolute;left:50%;top:6px;width:3px;height:16px;margin-left:-1.5px;background:#f1eee9;border-radius:2px}
#acar-ov .go{display:flex;gap:10px;flex-wrap:wrap}
#acar-ov .go .btn{background:#f1eee9;color:#141312;border-color:#f1eee9}
#acar-ov .go .btn.ghost{background:transparent;color:#d8d2c9;border-color:#5a5650}
#acar-ov .tip{margin:12px 0 0;font-size:13px;color:#8f897f}
#acar-fm{position:fixed;right:16px;bottom:16px;z-index:2147482000;width:320px;background:#141312;color:#f1eee9;border-radius:12px;box-shadow:0 12px 40px rgba(0,0,0,.35);font-family:Pretendard,'Noto Sans KR',sans-serif;overflow:hidden}
#acar-fm .bar{display:flex;align-items:center;gap:10px;padding:10px 12px}
#acar-fm .bar b{font-family:'Courier New',monospace;color:#9df29a;font-size:15px}
#acar-fm .bar span{flex:1;min-width:0;font-size:13px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#acar-fm .bar button{flex:none;background:transparent;border:1px solid #4a4640;color:#d8d2c9;border-radius:999px;min-height:32px;padding:0 10px;font:inherit;font-size:12px;cursor:pointer;white-space:nowrap}
#acar-fm .vid{padding:0 12px 12px}
#acar-fm iframe{display:block;width:296px;height:200px;border:0;border-radius:6px;background:#000}
#acar-fm .none{font-size:13px;color:#a9a39a;padding:4px 0 2px}
#acar-fm.min .vid{position:absolute;left:-9999px}
#acar-ov .vslot{height:200px;margin-top:14px;border-radius:8px;background:#0b0b0b;border:1px dashed #3a3733;display:flex;align-items:center;justify-content:center;color:#8f897f;font-size:13px;text-align:center;padding:0 12px}
#acar-fm.docked{z-index:2147483001;box-shadow:none;background:transparent;transition:none}
#acar-fm.docked .bar{display:none}
#acar-fm.docked .vid{padding:0}
#acar-fm.docked iframe{width:100%;height:200px}
#acar-fm.docked .none{display:none}
@media(max-width:600px){#acar-fm{left:12px;right:12px;width:auto}#acar-fm iframe{width:100%}#acar-ov .radio{padding:16px}}
`;

  /* ---------- 소리 (Web Audio로 합성) ---------- */
  let ac = null, master = null, idle = null, stat = null;
  const audio = () => {
    if (!ac) { const A = window.AudioContext || window.webkitAudioContext; if (!A) return null; ac = new A(); master = ac.createGain(); master.gain.value = .9; master.connect(ac.destination) }
    if (ac.state === 'suspended') ac.resume();
    return ac;
  };
  const noiseBuf = sec => { const b = ac.createBuffer(1, ac.sampleRate * sec, ac.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; return b };
  function crank(t0, dur) {          // 셀모터: 낮은 웅웅거림 + 압축 박자
    const n = ac.createBufferSource(); n.buffer = noiseBuf(dur + .2);
    const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 700;
    const g = ac.createGain(); g.gain.value = 0;
    const m = ac.createOscillator(); m.type = 'sine'; m.frequency.setValueAtTime(7, t0); m.frequency.linearRampToValueAtTime(10, t0 + dur);
    const mg = ac.createGain(); mg.gain.value = .32; m.connect(mg); mg.connect(g.gain);
    const hum = ac.createOscillator(); hum.type = 'sawtooth'; hum.frequency.value = 95; const hg = ac.createGain(); hg.gain.value = 0;
    const hlp = ac.createBiquadFilter(); hlp.type = 'lowpass'; hlp.frequency.value = 320;
    hum.connect(hlp); hlp.connect(hg); hg.connect(master);
    n.connect(lp); lp.connect(g); g.connect(master);
    g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(.38, t0 + .08); g.gain.setValueAtTime(.38, t0 + dur - .1); g.gain.linearRampToValueAtTime(0, t0 + dur);
    hg.gain.setValueAtTime(0, t0); hg.gain.linearRampToValueAtTime(.12, t0 + .1); hg.gain.setValueAtTime(.12, t0 + dur - .1); hg.gain.linearRampToValueAtTime(0, t0 + dur);
    [n, m, hum].forEach(s => { s.start(t0); s.stop(t0 + dur + .1) });
  }
  function engine(t0) {              // 엔진: 붕 하고 올라갔다 공회전으로
    const out = ac.createGain(); out.gain.value = 0; out.connect(master);
    const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 380; lp.Q.value = 2; lp.connect(out);
    const o1 = ac.createOscillator(), o2 = ac.createOscillator(); o1.type = 'sawtooth'; o2.type = 'square';
    const f = [o1.frequency, o2.frequency];
    f[0].setValueAtTime(26, t0); f[0].exponentialRampToValueAtTime(78, t0 + .45); f[0].exponentialRampToValueAtTime(30, t0 + 1.6);
    f[1].setValueAtTime(13, t0); f[1].exponentialRampToValueAtTime(39, t0 + .45); f[1].exponentialRampToValueAtTime(15, t0 + 1.6);
    const g2 = ac.createGain(); g2.gain.value = .35; o1.connect(lp); o2.connect(g2); g2.connect(lp);
    const n = ac.createBufferSource(); n.buffer = noiseBuf(2); n.loop = true; const nb = ac.createBiquadFilter(); nb.type = 'bandpass'; nb.frequency.value = 180; const ng = ac.createGain(); ng.gain.value = .25; n.connect(nb); nb.connect(ng); ng.connect(lp);
    const wob = ac.createOscillator(); wob.frequency.value = 6; const wg = ac.createGain(); wg.gain.value = 1.2; wob.connect(wg); wg.connect(o1.frequency);
    out.gain.setValueAtTime(0, t0); out.gain.linearRampToValueAtTime(.55, t0 + .12); out.gain.linearRampToValueAtTime(.3, t0 + 1.4); out.gain.linearRampToValueAtTime(.2, t0 + 3);
    [o1, o2, n, wob].forEach(s => s.start(t0));
    idle = { out, srcs: [o1, o2, n, wob] };
  }
  function engineFade(sec) { if (!idle) return; const t = ac.currentTime; idle.out.gain.cancelScheduledValues(t); idle.out.gain.setValueAtTime(idle.out.gain.value, t); idle.out.gain.linearRampToValueAtTime(0, t + sec); idle.srcs.forEach(s => s.stop(t + sec + .1)); idle = null }
  function staticOn() { if (!ac || stat) return; const n = ac.createBufferSource(); n.buffer = noiseBuf(2); n.loop = true; const bp = ac.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 2400; bp.Q.value = .6; const g = ac.createGain(); g.gain.value = 0; n.connect(bp); bp.connect(g); g.connect(master); n.start(); stat = { n, g } }
  function staticLevel(v) { if (stat) stat.g.gain.setTargetAtTime(v, ac.currentTime, .05) }
  function staticOff() { if (!stat) return; staticLevel(0); const s = stat; stat = null; setTimeout(() => s.n.stop(), 400) }

  /* ---------- 임시 대시보드 그림 (사진을 받으면 사진 + 같은 좌표의 바늘·키) ---------- */
  function gaugeSVG(g, i) {
    const ticks = []; const n = i === 0 ? 13 : 8, lab = i === 0 ? k => k * 20 : k => k;
    for (let k = 0; k <= (i === 0 ? 12 : 7); k++) {
      const showLab = i === 1 || k % 2 === 0;   // 속도계는 40 단위로만 숫자
      const a = (g.from + (g.to - g.from) * k / (n - 1)) * Math.PI / 180, r1 = g.len * 1.08, r2 = g.len * .92, r3 = g.len * .74;
      const sx = Math.sin(a), cy = -Math.cos(a);
      ticks.push(`<line x1="${g.x + sx * r1}" y1="${g.y + cy * r1}" x2="${g.x + sx * (showLab ? r2 : r2 + 6)}" y2="${g.y + cy * (showLab ? r2 : r2 + 6)}" stroke="#e8e3dc" stroke-width="${showLab ? 5 : 3}"/>`);
      if (showLab) ticks.push(`<text x="${g.x + sx * r3}" y="${g.y + cy * r3 + 9}" text-anchor="middle" fill="#e8e3dc" font-size="26" font-family="Archivo,sans-serif" font-weight="700">${lab(k)}</text>`);
    }
    if (i === 1) ticks.push(`<path d="M${g.x + Math.sin(105 * Math.PI / 180) * g.len * 1.02} ${g.y - Math.cos(105 * Math.PI / 180) * g.len * 1.02} A ${g.len * 1.02} ${g.len * 1.02} 0 0 1 ${g.x + Math.sin(135 * Math.PI / 180) * g.len * 1.02} ${g.y - Math.cos(135 * Math.PI / 180) * g.len * 1.02}" stroke="#d42a1f" stroke-width="10" fill="none"/>`);
    const cap = i === 0 ? 'km/h' : '1/min ×1000';
    return `<g><circle cx="${g.x}" cy="${g.y}" r="${g.len * 1.22}" fill="#0c0c0c" stroke="#2b2927" stroke-width="10"/>
      <circle class="glow" cx="${g.x}" cy="${g.y}" r="${g.len * 1.15}" fill="url(#glw)"/>${ticks.join('')}
      <text x="${g.x}" y="${g.y + g.len * .5}" text-anchor="middle" fill="#8f897f" font-size="20" font-family="Archivo,sans-serif">${cap}</text></g>`;
  }
  function needleSVG(g, i) {
    return `<g class="needle" id="acar-nd${i}" style="transform-origin:${g.x}px ${g.y}px;transform:rotate(${g.from}deg)">
      <path d="M${g.x - (g.w || 5)} ${g.y + g.len * .16} L${g.x} ${g.y - g.len} L${g.x + (g.w || 5)} ${g.y + g.len * .16}Z" fill="#ff8a2a" filter="url(#ndglow)"/></g>${D.dash.photo ? '' : `<circle cx="${g.x}" cy="${g.y}" r="16" fill="#1a1918" stroke="#444" stroke-width="2"/>`}`;
  }
  function dashSVG() {
    const d = D.dash, [g0, g1] = d.gauges, k = d.key;
    const bg = d.photo ? '' : `
      <rect width="1600" height="900" fill="#0a0a0a"/>
      <path d="M0 900 L0 250 Q800 120 1600 250 L1600 900Z" fill="#141312"/>
      <rect x="300" y="150" width="1000" height="430" rx="70" fill="#0e0e0e" stroke="#2b2927" stroke-width="6"/>
      <g fill="#1d1b19"><rect x="760" y="230" width="80" height="34" rx="6"/><rect x="760" y="280" width="80" height="34" rx="6"/></g>
      <g class="warn"><circle cx="782" cy="247" r="9" fill="#d42a1f"/><circle cx="818" cy="247" r="9" fill="#f2c318"/><circle cx="782" cy="297" r="9" fill="#f2c318"/><circle cx="818" cy="297" r="9" fill="#d42a1f"/></g>
      <path d="M420 900 Q800 600 1180 900" stroke="#1d1b19" stroke-width="70" fill="none"/>
      ${gaugeSVG(g0, 0)}${gaugeSVG(g1, 1)}`;
    const defs = `<defs><radialGradient id="glw"><stop offset="0" stop-color="#ffb066" stop-opacity=".22"/><stop offset="1" stop-color="#ffb066" stop-opacity="0"/></radialGradient>
      <filter id="ndglow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
      ${d.photo ? `<pattern id="kpat" patternUnits="userSpaceOnUse" x="0" y="0" width="${d.w}" height="${d.h}"><image href="${esc(d.photo)}" x="0" y="0" width="${d.w}" height="${d.h}"/></pattern>` : ''}</defs>`;
    if (d.photo) return `<svg viewBox="0 0 ${d.w} ${d.h}" preserveAspectRatio="xMidYMid slice" role="img" aria-label="계기판과 키">${defs}
      ${needleSVG(g0, 0)}${needleSVG(g1, 1)}
      <circle class="kring" cx="${k.x}" cy="${k.y}" r="${k.r * 1.25}"/>
      <g class="keyg" id="acar-key" tabindex="0" role="button" aria-label="키를 돌려 시동 걸기" style="transform-origin:${k.x}px ${k.y}px">
        <circle cx="${k.x}" cy="${k.y}" r="${k.r}" fill="url(#kpat)"/>
        <circle cx="${k.x}" cy="${k.y + k.r * 1.5}" r="${k.r * 3}" fill="transparent"/>
      </g></svg>`;
    return `<svg viewBox="0 0 ${d.w} ${d.h}" aria-hidden="false" role="img" aria-label="계기판">
      ${defs}
      ${bg}${needleSVG(g0, 0)}${needleSVG(g1, 1)}
      <circle cx="${k.x}" cy="${k.y}" r="${k.r * 1.9}" fill="#1a1918" stroke="#3a3733" stroke-width="4"/>
      <circle cx="${k.x}" cy="${k.y}" r="${k.r * 1.5}" fill="none" stroke="#57524c" stroke-width="2" stroke-dasharray="4 8"/>
      <text x="${k.x - k.r * 2.4}" y="${k.y - k.r * 1.2}" fill="#8f897f" font-size="20" font-family="Archivo,sans-serif">0</text>
      <text x="${k.x + k.r * 2.1}" y="${k.y - k.r * 1.2}" fill="#8f897f" font-size="20" font-family="Archivo,sans-serif">START</text>
      <g class="keyg" id="acar-key" tabindex="0" role="button" aria-label="키를 돌려 시동 걸기" style="transform-origin:${k.x}px ${k.y}px">
        <rect class="keyring" x="${k.x - k.r * .5}" y="${k.y - k.r * 2.6}" width="${k.r}" height="${k.r * 4.2}" rx="${k.r * .5}" fill="#c9c4bc" stroke="#8f897f" stroke-width="3"/>
        <circle cx="${k.x}" cy="${k.y - k.r * 2.2}" r="${k.r * .26}" fill="#3a3733"/>
        <circle cx="${k.x}" cy="${k.y}" r="${k.r * 1.6}" fill="transparent"/>
      </g></svg>`;
  }

  /* ---------- 흐름 ---------- */
  let ov, chIdx = 0, freq = D.channels[0].freq;
  const FMIN = 87.5, FMAX = 108;
  const pct = f => (f - FMIN) / (FMAX - FMIN) * 100;

  function build() {
    const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    ov = document.createElement('div'); ov.id = 'acar-ov'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-label', 'A CAR EVENING 시동');
    ov.innerHTML = `<button class="skip" type="button">${esc(D.skipText)}</button>
      <div class="stage s-dash"><div class="dash${D.dash.photo ? ' photo' : ''}">${D.dash.photo ? `<img src="${esc(D.dash.photo)}" alt="">` : ''}${dashSVG()}</div><p class="hint">키를 눌러 시동을 걸어 보세요</p><button class="btn startbtn" type="button">시동 걸기</button></div>
      <div class="stage s-beam hide"><div class="beam"></div><div class="cover"><small class="lat">${esc(D.issue.month)} · ${esc(D.issue.label)}</small><h1 class="lat">${esc(D.issue.car)}</h1><p>${esc(D.issue.line)}</p></div></div>
      <div class="stage s-fm hide"><div class="radio">
        <div class="lcd" aria-live="polite"><b class="f">${freq.toFixed(1)}</b><span>FM · A CAR EVENING</span><em class="nm"></em></div>
        <div class="scale" role="slider" tabindex="0" aria-label="주파수" aria-valuemin="${FMIN}" aria-valuemax="${FMAX}"><div class="nums"><span>88</span><span>92</span><span>96</span><span>100</span><span>104</span><span>108</span></div>
          ${D.channels.map(c => `<i class="st" style="left:${pct(c.freq)}%"></i>`).join('')}<i class="nd"></i></div>
        <div class="row"><div class="presets">${D.channels.map((c, i) => `<button type="button" data-i="${i}" aria-label="${esc(c.freq + ' ' + c.name)}">${i + 1}</button>`).join('')}</div>
          <div class="knob" role="slider" tabindex="0" aria-label="다이얼"><i></i></div></div>
        <div class="vslot">이 채널의 플레이리스트를 준비하고 있어요.</div>
        <p class="tip vtip">화면 속 재생 버튼을 누르면 음악이 나와요. 음악은 둘러보는 동안 계속 흘러요.</p>
        <div class="row"><div class="go"><button class="btn play" type="button">이 채널 들으며 둘러보기</button><button class="btn ghost quiet" type="button">음악 없이 둘러보기</button></div></div>
        <p class="tip">다이얼을 돌리거나 1~${D.channels.length} 버튼을 눌러 채널을 고르세요.</p>
      </div></div>`;
    document.body.appendChild(ov);
    document.documentElement.style.overflow = 'hidden';
    const keyEl = ov.querySelector('#acar-key');
    keyEl.addEventListener('click', start); keyEl.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); start() } });
    ov.querySelector('.startbtn').addEventListener('click', start);
    ov.querySelector('.skip').addEventListener('click', () => finish(null));
    ov.querySelector('.play').addEventListener('click', () => finish(D.channels[chIdx]));
    ov.querySelector('.quiet').addEventListener('click', () => finish(null));
    setupTuner();
  }

  let started = false;
  function start() {
    if (started) return; started = true;
    const a = audio(); const t = a ? a.currentTime + .05 : 0;
    const key = ov.querySelector('#acar-key'), k = D.dash.key;
    key.style.transform = 'rotate(40deg)'; ov.classList.add('ign');
    if (a) crank(t + .35, 1.3);
    setTimeout(() => { key.style.transform = 'rotate(70deg)'; D.dash.gauges.forEach((g, i) => { ov.querySelector('#acar-nd' + i).style.transform = `rotate(${g.to}deg)` }) }, 350);
    setTimeout(() => { if (a) engine(a.currentTime); ov.classList.add('run'); key.style.transform = 'rotate(40deg)';
      D.dash.gauges.forEach((g, i) => { const idleA = g.idle != null ? g.idle : (i === 1 ? g.from + (g.to - g.from) * .12 : g.from); ov.querySelector('#acar-nd' + i).style.transform = `rotate(${idleA}deg)` }) }, 1700);
    setTimeout(() => { swap('s-dash', 's-beam'); setTimeout(() => ov.querySelector('.beam').classList.add('on'), 50); setTimeout(() => ov.querySelector('.cover').classList.add('on'), 700); setTimeout(toFM, 3600) }, 3300);
  }
  function swap(a, b) { ov.querySelector('.' + a).classList.add('hide'); ov.querySelector('.' + b).classList.remove('hide') }
  function toFM() { audio(); engineFade(1.2); swap('s-beam', 's-fm'); staticOn(); tune(freq, true); setTimeout(() => ov.querySelector('.presets button').focus(), 600) }

  function setupTuner() {
    const sc = ov.querySelector('.scale'), kn = ov.querySelector('.knob');
    const fromX = x => { const r = sc.getBoundingClientRect(); return FMIN + Math.min(1, Math.max(0, (x - r.left) / r.width)) * (FMAX - FMIN) };
    let drag = false;
    sc.addEventListener('pointerdown', e => { drag = true; sc.setPointerCapture(e.pointerId); tune(fromX(e.clientX)) });
    sc.addEventListener('pointermove', e => { if (drag) tune(fromX(e.clientX)) });
    sc.addEventListener('pointerup', () => { drag = false; snap() });
    sc.addEventListener('keydown', e => { if (e.key === 'ArrowRight') { tune(freq + .2) } if (e.key === 'ArrowLeft') { tune(freq - .2) } });
    sc.addEventListener('keyup', snap);
    let kd = false, ky = 0;
    kn.addEventListener('pointerdown', e => { kd = true; ky = e.clientY + e.clientX; kn.setPointerCapture(e.pointerId) });
    kn.addEventListener('pointermove', e => { if (!kd) return; const v = e.clientY + e.clientX; tune(freq + (v - ky) * .04); ky = v });
    kn.addEventListener('pointerup', () => { kd = false; snap() });
    kn.addEventListener('wheel', e => { e.preventDefault(); tune(freq + (e.deltaY > 0 ? .2 : -.2)); clearTimeout(kn.t); kn.t = setTimeout(snap, 300) }, { passive: false });
    kn.addEventListener('keydown', e => { if (e.key === 'ArrowUp' || e.key === 'ArrowRight') tune(freq + .2); if (e.key === 'ArrowDown' || e.key === 'ArrowLeft') tune(freq - .2) });
    kn.addEventListener('keyup', snap);
    ov.querySelectorAll('.presets button').forEach(b => b.addEventListener('click', () => { audio(); staticOn(); tune(D.channels[+b.dataset.i].freq) }));
  }
  function nearest(f) { let bi = 0, bd = 99; D.channels.forEach((c, i) => { const d = Math.abs(c.freq - f); if (d < bd) { bd = d; bi = i } }); return [bi, bd] }
  function tune(f, quiet) {
    freq = Math.min(FMAX, Math.max(FMIN, f));
    const [i, d] = nearest(freq); const on = d < .35;
    ov.querySelector('.nd').style.left = pct(freq) + '%';
    ov.querySelector('.f').textContent = freq.toFixed(1);
    ov.querySelector('.knob').style.transform = `rotate(${(freq - FMIN) * 34}deg)`;
    ov.querySelector('.nm').textContent = on ? `${D.channels[i].name} — ${D.channels[i].desc}` : '……';
    ov.querySelectorAll('.presets button').forEach((b, j) => b.setAttribute('aria-pressed', String(on && j === i)));
    if (on) { chIdx = i; clearTimeout(tune.t); tune.t = setTimeout(() => loadCh(D.channels[i]), 350) }
    ov.querySelector('.play').disabled = !on; ov.querySelector('.play').style.opacity = on ? 1 : .45;
    if (!quiet) staticLevel(on ? .015 : .14);
  }
  function snap() { const [i, d] = nearest(freq); if (d < 1.2) tune(D.channels[i].freq) }

  function finish(ch) {
    staticOff(); engineFade(.6);
    try { sessionStorage.setItem(KEY, '1') } catch (e) { }
    ov.classList.add('out'); document.documentElement.style.overflow = '';
    setTimeout(() => ov.remove(), 1000);
    removeEventListener('resize', dock);
    const fm = document.getElementById('acar-fm');
    if (ch && fm && fm.dataset.ch === String(ch.freq)) { fm.classList.remove('docked'); fm.style.cssText = ''; fm.querySelector('.bar b').textContent = ch.freq.toFixed(1); fm.querySelector('.bar span').textContent = ch.name }
    else player(ch);
  }
  /* FM 화면 안의 자리(.vslot) 위에 플레이어를 겹쳐 둔다. 같은 플레이어를 그대로 구석으로 옮기므로 음악이 끊기지 않는다 */
  function dock() {
    const fm = document.getElementById('acar-fm'), sl = ov && ov.querySelector('.vslot'); if (!fm || !sl || !fm.classList.contains('docked')) return;
    const r = sl.getBoundingClientRect(); fm.style.cssText = `left:${r.left}px;top:${r.top}px;width:${r.width}px;right:auto;bottom:auto`;
  }
  function loadCh(ch) {
    const yt = ytSrc(ch.youtube), sl = ov.querySelector('.vslot');
    let fm = document.getElementById('acar-fm');
    if (!yt) { if (fm) fm.remove(); sl.textContent = '이 채널의 플레이리스트를 준비하고 있어요.'; return }
    if (fm && fm.dataset.ch === String(ch.freq)) return;
    if (fm) fm.remove();
    player(ch); fm = document.getElementById('acar-fm'); fm.classList.add('docked'); sl.textContent = '';
    dock(); addEventListener('resize', dock);
  }

  /* 유튜브 주소 아무 모양이나(영상 하나, 플레이리스트, youtu.be 짧은 주소, ID만) → 재생 주소 */
  function ytSrc(v) {
    if (!v) return '';
    v = String(v).trim(); let list = '', id = '';
    try { const u = new URL(v); list = u.searchParams.get('list') || '';
      id = u.hostname.includes('youtu.be') ? u.pathname.slice(1) : (u.searchParams.get('v') || (u.pathname.match(/\/(?:embed|shorts|live)\/([\w-]{11})/) || [])[1] || '');
    } catch (e) { if (/^[\w-]{11}$/.test(v)) id = v; else list = v }
    const base = 'https://www.youtube-nocookie.com/embed/';
    if (id && /^[\w-]{11}$/.test(id)) return base + id + '?autoplay=1' + (list ? '&list=' + encodeURIComponent(list) : '&loop=1&playlist=' + id);
    if (/^[\w-]+$/.test(list)) return base + 'videoseries?list=' + encodeURIComponent(list) + '&autoplay=1';
    return '';
  }
  function player(ch) {
    let fm = document.getElementById('acar-fm'); if (fm) fm.remove();
    fm = document.createElement('div'); fm.id = 'acar-fm'; fm.dataset.ch = ch ? String(ch.freq) : '';
    const yt = ytSrc(ch && ch.youtube);
    const vid = yt ? `<iframe src="${esc(yt)}" title="${esc(ch.name)} 플레이리스트" allow="autoplay; encrypted-media" allowfullscreen></iframe>`
      : `<p class="none">${ch ? '이 채널의 플레이리스트를 준비하고 있어요.' : '음악 없이 둘러보는 중이에요.'}</p>`;
    fm.innerHTML = `<div class="bar"><b>${ch ? ch.freq.toFixed(1) : 'FM'}</b><span>${ch ? esc(ch.name) : 'A CAR EVENING'}</span><button type="button" class="mn">접기</button><button type="button" class="ag">${esc(D.againText)}</button></div><div class="vid">${vid}</div>`;
    document.body.appendChild(fm);
    fm.querySelector('.mn').addEventListener('click', e => { fm.classList.toggle('min'); e.target.textContent = fm.classList.contains('min') ? '펼치기' : '접기' });
    fm.querySelector('.ag').addEventListener('click', () => { fm.remove(); started = false; chIdx = 0; freq = D.channels[0].freq; build() });
  }

  function init() {
    let seen = false; try { seen = sessionStorage.getItem(KEY) === '1' } catch (e) { }
    if (seen && !force) { player(null); return }
    build();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
