/* A CAR EVENING 인트로: 스타트 버튼 → 모니터 속 유튜브 → 본문.
   아임웹 코드 위젯에는 intro-data.js와 이 파일을 불러오면 돼요.
   시동 소리는 파일 없이 브라우저에서 직접 만들어요(셀모터·엔진). */
(function () {
  const D = window.ACAR_INTRO; if (!D) return;
  const KEY = 'acar-intro-done-' + D.issue.month;
  const force = /[?&]intro=1/.test(location.search);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const css = `
#acar-ov{position:fixed;top:0;right:0;bottom:0;left:0;z-index:2147483000;background:#050505;color:#f1eee9;font-family:Pretendard,'Noto Sans KR',sans-serif;overflow:hidden;opacity:1;transition:opacity .9s}
#acar-ov.out{opacity:0;pointer-events:none}
#acar-ov *{box-sizing:border-box}
#acar-ov .skip{position:absolute;top:16px;right:16px;z-index:5;background:rgba(0,0,0,.35);color:#c9c4bc;border:1px solid #4a4640;border-radius:999px;padding:8px 14px;font:inherit;font-size:13px;cursor:pointer}
#acar-ov .skip:hover{color:#fff;border-color:#888}
#acar-ov .stage{position:absolute;top:0;right:0;bottom:0;left:0;transition:opacity .9s}
#acar-ov .stage.hide{opacity:0;pointer-events:none}
#acar-ov .s-start img,#acar-ov .s-start svg{position:absolute;top:0;left:0;width:100%;height:100%}
#acar-ov .s-start img{object-fit:cover;filter:brightness(.3) saturate(.6);transition:filter .6s}
#acar-ov.ign .s-start img{filter:brightness(.7) saturate(.9)}
#acar-ov.run .s-start img{filter:brightness(1.05) saturate(1);transition:filter 1.2s}
#acar-ov .press{cursor:pointer;transition:transform .12s}
#acar-ov .press:focus{outline:none}
#acar-ov .press:focus-visible .ring{stroke:#d42a1f;stroke-width:4}
#acar-ov .press.down{transform:scale(.95)}
#acar-ov .ring{fill:none;stroke:#f1eee9;stroke-width:2.5;animation:acarPulse 1.6s infinite}
#acar-ov.ign .ring{display:none}
#acar-ov .led{fill:none;stroke:#ff9a3c;stroke-width:3;opacity:0;transition:opacity .3s;filter:drop-shadow(0 0 6px #ff9a3c)}
#acar-ov.ign .led{opacity:1}
@keyframes acarPulse{0%{opacity:.9}70%{opacity:0}100%{opacity:0}}
#acar-ov .hint{position:absolute;left:0;right:0;bottom:7%;text-align:center;font-size:15px;color:#c9c4bc;text-shadow:0 1px 8px #000;margin:0}
#acar-ov.ign .hint{display:none}
#acar-ov .s-mon{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;padding:56px 16px 24px}
#acar-ov .mon{position:relative;width:min(96vw,calc((100vh - 220px) * var(--ar)));flex:none}
#acar-ov .mon img{display:block;width:100%;height:auto;border-radius:6px}
#acar-ov .scr{position:absolute;display:flex;align-items:center;justify-content:center;text-align:center;padding:0 8px;font-size:13px;color:#141312;font-weight:700}
#acar-ov .scr.empty{background:rgba(220,228,235,.92)}
#acar-ov .hot{position:absolute;background:transparent;border:0;cursor:pointer;border-radius:6px}
#acar-ov .hot:focus-visible{outline:3px solid #d42a1f}
#acar-ov .info{text-align:center;max-width:640px}
#acar-ov .info b{font-family:'Courier New',monospace;color:#9df29a;font-size:15px;margin-right:8px}
#acar-ov .info span{font-weight:700}
#acar-ov .info p{margin:6px 0 0;font-size:13px;color:#a9a39a}
#acar-ov .go{display:flex;gap:10px;flex-wrap:wrap;justify-content:center}
#acar-ov .btn{display:inline-flex;align-items:center;justify-content:center;min-height:48px;padding:0 24px;border-radius:999px;border:1.5px solid #f1eee9;background:#f1eee9;color:#141312;font:inherit;font-weight:800;font-size:15px;cursor:pointer}
#acar-ov .btn.ghost{background:transparent;color:#d8d2c9;border-color:#5a5650}
#acar-ov .btn.startbtn{display:none;position:absolute;left:50%;bottom:14%;transform:translateX(-50%)}
@media (pointer:coarse),(max-aspect-ratio:1/1){#acar-ov .btn.startbtn{display:inline-flex}#acar-ov .hint{bottom:8%}}
#acar-fm{position:fixed;right:16px;bottom:16px;z-index:2147482000;width:320px;background:#141312;color:#f1eee9;border-radius:12px;box-shadow:0 12px 40px rgba(0,0,0,.35);font-family:Pretendard,'Noto Sans KR',sans-serif;overflow:hidden}
#acar-fm .bar{display:flex;align-items:center;gap:10px;padding:10px 12px}
#acar-fm .bar b{font-family:'Courier New',monospace;color:#9df29a;font-size:15px}
#acar-fm .bar span{flex:1;min-width:0;font-size:13px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#acar-fm .bar button{flex:none;background:transparent;border:1px solid #4a4640;color:#d8d2c9;border-radius:999px;min-height:32px;padding:0 10px;font:inherit;font-size:12px;cursor:pointer;white-space:nowrap}
#acar-fm .vid{padding:0 12px 12px}
#acar-fm iframe{display:block;width:296px;height:200px;border:0;border-radius:6px;background:#000}
#acar-fm .none{font-size:13px;color:#a9a39a;padding:4px 0 2px;margin:0}
#acar-fm.min .vid{position:absolute;left:-9999px}
#acar-fm.docked{z-index:2147483001;box-shadow:none;background:#000;border-radius:2px}
#acar-fm.docked .bar,#acar-fm.docked .none{display:none}
#acar-fm.docked .vid{padding:0;height:100%}
#acar-fm.docked iframe{width:100%;height:100%;border-radius:0}
@media(max-width:600px){#acar-fm{left:12px;right:12px;width:auto}#acar-fm:not(.docked) iframe{width:100%}}
`;

  /* ---------- 소리 (Web Audio로 합성) ---------- */
  let ac = null, master = null, idle = null;
  const audio = () => {
    if (!ac) { const A = window.AudioContext || window.webkitAudioContext; if (!A) return null; ac = new A(); master = ac.createGain(); master.gain.value = .9; master.connect(ac.destination) }
    if (ac.state === 'suspended') ac.resume();
    return ac;
  };
  const noiseBuf = sec => { const b = ac.createBuffer(1, ac.sampleRate * sec, ac.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; return b };
  function crank(t0, dur) {
    const n = ac.createBufferSource(); n.buffer = noiseBuf(dur + .2);
    const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 700;
    const g = ac.createGain(); g.gain.value = 0;
    const m = ac.createOscillator(); m.type = 'sine'; m.frequency.setValueAtTime(7, t0); m.frequency.linearRampToValueAtTime(10, t0 + dur);
    const mg = ac.createGain(); mg.gain.value = .32; m.connect(mg); mg.connect(g.gain);
    const hum = ac.createOscillator(); hum.type = 'sawtooth'; hum.frequency.value = 95; const hg = ac.createGain(); hg.gain.value = 0;
    const hlp = ac.createBiquadFilter(); hlp.type = 'lowpass'; hlp.frequency.value = 320;
    hum.connect(hlp); hlp.connect(hg); hg.connect(master); n.connect(lp); lp.connect(g); g.connect(master);
    g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(.38, t0 + .08); g.gain.setValueAtTime(.38, t0 + dur - .1); g.gain.linearRampToValueAtTime(0, t0 + dur);
    hg.gain.setValueAtTime(0, t0); hg.gain.linearRampToValueAtTime(.12, t0 + .1); hg.gain.setValueAtTime(.12, t0 + dur - .1); hg.gain.linearRampToValueAtTime(0, t0 + dur);
    [n, m, hum].forEach(s => { s.start(t0); s.stop(t0 + dur + .1) });
  }
  function engine(t0) {
    const out = ac.createGain(); out.gain.value = 0; out.connect(master);
    const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 380; lp.Q.value = 2; lp.connect(out);
    const o1 = ac.createOscillator(), o2 = ac.createOscillator(); o1.type = 'sawtooth'; o2.type = 'square';
    o1.frequency.setValueAtTime(26, t0); o1.frequency.exponentialRampToValueAtTime(78, t0 + .45); o1.frequency.exponentialRampToValueAtTime(30, t0 + 1.6);
    o2.frequency.setValueAtTime(13, t0); o2.frequency.exponentialRampToValueAtTime(39, t0 + .45); o2.frequency.exponentialRampToValueAtTime(15, t0 + 1.6);
    const g2 = ac.createGain(); g2.gain.value = .35; o1.connect(lp); o2.connect(g2); g2.connect(lp);
    const n = ac.createBufferSource(); n.buffer = noiseBuf(2); n.loop = true; const nb = ac.createBiquadFilter(); nb.type = 'bandpass'; nb.frequency.value = 180; const ng = ac.createGain(); ng.gain.value = .25; n.connect(nb); nb.connect(ng); ng.connect(lp);
    const wob = ac.createOscillator(); wob.frequency.value = 6; const wg = ac.createGain(); wg.gain.value = 1.2; wob.connect(wg); wg.connect(o1.frequency);
    out.gain.setValueAtTime(0, t0); out.gain.linearRampToValueAtTime(.55, t0 + .12); out.gain.linearRampToValueAtTime(.3, t0 + 1.4); out.gain.linearRampToValueAtTime(.18, t0 + 3);
    [o1, o2, n, wob].forEach(s => s.start(t0));
    idle = { out, srcs: [o1, o2, n, wob] };
  }
  function engineFade(sec) { if (!idle) return; const t = ac.currentTime; idle.out.gain.cancelScheduledValues(t); idle.out.gain.setValueAtTime(idle.out.gain.value, t); idle.out.gain.linearRampToValueAtTime(0, t + sec); idle.srcs.forEach(s => s.stop(t + sec + .1)); idle = null }

  /* 유튜브 주소 아무 모양이나(영상 하나, 재생목록, youtu.be 짧은 주소, ID만) → 재생 주소 */
  function ytSrc(v) {
    if (!v) return '';
    v = String(v).trim(); let list = '', id = '';
    try { const u = new URL(v); list = u.searchParams.get('list') || '';
      id = u.hostname.includes('youtu.be') ? u.pathname.slice(1) : (u.searchParams.get('v') || (u.pathname.match(/\/(?:embed|shorts|live)\/([\w-]{11})/) || [])[1] || '');
    } catch (e) { if (/^[\w-]{11}$/.test(v)) id = v; else list = v }
    const base = 'https://www.youtube-nocookie.com/embed/';
    if (id && /^[\w-]{11}$/.test(id)) return base + id + (list ? '?list=' + encodeURIComponent(list) : '?loop=1&playlist=' + id);
    if (/^[\w-]+$/.test(list)) return base + 'videoseries?list=' + encodeURIComponent(list);
    return '';
  }

  /* ---------- 화면 ---------- */
  let ov, ch = 0, started = false;
  const S = D.start, M = D.monitor, CH = D.channels;
  const pc = (v, t) => (v / t * 100) + '%';

  function startSVG() {
    const b = S.btn;
    return `<svg viewBox="0 0 ${S.w} ${S.h}" preserveAspectRatio="xMidYMid slice" role="img" aria-label="엔진 스타트 버튼">
      <defs><pattern id="acar-bp" patternUnits="userSpaceOnUse" x="0" y="0" width="${S.w}" height="${S.h}"><image href="${esc(S.photo)}" x="0" y="0" width="${S.w}" height="${S.h}"/></pattern></defs>
      <circle class="ring" cx="${b.x}" cy="${b.y}" r="${b.r * 1.18}"/>
      <circle class="led" cx="${b.x}" cy="${b.y}" r="${b.r * 1.04}"/>
      <g class="press" id="acar-start" tabindex="0" role="button" aria-label="시동 걸기" style="transform-origin:${b.x}px ${b.y}px">
        <circle cx="${b.x}" cy="${b.y}" r="${b.r}" fill="url(#acar-bp)"/></g></svg>`;
  }
  function build() {
    if (!document.getElementById('acar-css')) { const st = document.createElement('style'); st.id = 'acar-css'; st.textContent = css; document.head.appendChild(st) }
    ov = document.createElement('div'); ov.id = 'acar-ov'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-label', 'A CAR EVENING 시동');
    const sc = M.screen, hot = (r, cls, label) => `<button type="button" class="hot ${cls}" aria-label="${label}" style="left:${pc(r.x, M.w)};top:${pc(r.y, M.h)};width:${pc(r.w, M.w)};height:${pc(r.h, M.h)}"></button>`;
    ov.innerHTML = `<button class="skip" type="button">${esc(D.skipText)}</button>
      <div class="stage s-start"><img src="${esc(S.photo)}" alt="">${startSVG()}<p class="hint">버튼을 눌러 시동을 걸어 보세요</p><button class="btn startbtn" type="button">시동 걸기</button></div>
      <div class="stage s-mon hide">
        <div class="mon" style="--ar:${M.w / M.h}"><img src="${esc(M.photo)}" alt="">
          <div class="scr" style="left:${pc(sc.x, M.w)};top:${pc(sc.y, M.h)};width:${pc(sc.w, M.w)};height:${pc(sc.h, M.h)}"></div>
          ${M.prev ? hot(M.prev, 'prev', '이전 채널') : ''}${M.next ? hot(M.next, 'next', '다음 채널') : ''}</div>
        <div class="info" aria-live="polite"><b class="f"></b><span class="nm"></span><p class="ds"></p></div>
        <div class="go"><button class="btn play" type="button">이 음악 들으며 둘러보기</button><button class="btn ghost quiet" type="button">음악 없이 둘러보기</button></div>
      </div>`;
    document.body.appendChild(ov);
    document.documentElement.style.overflow = 'hidden';
    const sb = ov.querySelector('#acar-start');
    sb.addEventListener('click', start); sb.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); start() } });
    ov.querySelector('.startbtn').addEventListener('click', start);
    ov.querySelector('.skip').addEventListener('click', () => finish(false));
    ov.querySelector('.play').addEventListener('click', () => finish(true));
    ov.querySelector('.quiet').addEventListener('click', () => finish(false));
    const pv = ov.querySelector('.prev'), nx = ov.querySelector('.next');
    if (pv) pv.addEventListener('click', () => setCh(ch - 1));
    if (nx) nx.addEventListener('click', () => setCh(ch + 1));
  }
  function start() {
    if (started) return; started = true;
    const a = audio(), sb = ov.querySelector('#acar-start');
    sb.classList.add('down'); setTimeout(() => sb.classList.remove('down'), 220);
    ov.classList.add('ign');
    if (a) crank(a.currentTime + .15, 1.3);
    setTimeout(() => { if (a) engine(a.currentTime); ov.classList.add('run') }, 1500);
    setTimeout(toMonitor, 3200);
  }
  function toMonitor() {
    ov.querySelector('.s-start').classList.add('hide'); ov.querySelector('.s-mon').classList.remove('hide');
    engineFade(2.5);
    const first = CH.findIndex(c => ytSrc(c.youtube)); setCh(first < 0 ? 0 : first);
    addEventListener('resize', dock);
    setTimeout(dock, 950);   // 화면이 다 나타난 뒤 자리를 한 번 더 맞춘다
  }
  function setCh(i) {
    ch = (i + CH.length) % CH.length; const c = CH[ch];
    ov.querySelector('.f').textContent = c.freq.toFixed(1); ov.querySelector('.nm').textContent = c.name; ov.querySelector('.ds').textContent = c.desc;
    const yt = ytSrc(c.youtube), scr = ov.querySelector('.scr'), play = ov.querySelector('.play');
    let fm = document.getElementById('acar-fm');
    if (!yt) { if (fm) fm.remove(); scr.classList.add('empty'); scr.textContent = '이 채널은 준비하고 있어요.'; play.disabled = true; play.style.opacity = .45; return }
    scr.classList.remove('empty'); scr.textContent = ''; play.disabled = false; play.style.opacity = 1;
    if (fm && fm.dataset.ch === String(c.freq)) { dock(); return }
    if (fm) fm.remove();
    player(c); fm = document.getElementById('acar-fm'); fm.classList.add('docked'); dock();
  }
  /* 모니터 화면 자리 위에 플레이어를 겹쳐 둔다. 같은 플레이어를 그대로 구석으로 옮기므로 음악이 끊기지 않는다 */
  function dock() {
    const fm = document.getElementById('acar-fm'), sl = ov && ov.querySelector('.scr'); if (!fm || !sl || !fm.classList.contains('docked')) return;
    const r = sl.getBoundingClientRect(); fm.style.cssText = `left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;right:auto;bottom:auto`;
  }
  function finish(withMusic) {
    engineFade(.6); removeEventListener('resize', dock);
    try { sessionStorage.setItem(KEY, '1') } catch (e) { }
    ov.classList.add('out'); document.documentElement.style.overflow = '';
    const o = ov; setTimeout(() => o.remove(), 1000);
    const fm = document.getElementById('acar-fm');
    if (withMusic && fm) { fm.classList.remove('docked'); fm.style.cssText = '' }
    else player(null);
  }
  function player(c) {
    let fm = document.getElementById('acar-fm'); if (fm) fm.remove();
    fm = document.createElement('div'); fm.id = 'acar-fm'; fm.dataset.ch = c ? String(c.freq) : '';
    const yt = ytSrc(c && c.youtube);
    const vid = yt ? `<iframe src="${esc(yt)}" title="${esc(c.name)} 재생목록" allow="autoplay; encrypted-media" allowfullscreen></iframe>` : `<p class="none">음악 없이 둘러보는 중이에요.</p>`;
    fm.innerHTML = `<div class="bar"><b>${c ? c.freq.toFixed(1) : 'FM'}</b><span>${c ? esc(c.name) : 'A CAR EVENING'}</span><button type="button" class="mn">접기</button><button type="button" class="ag">${esc(D.againText)}</button></div><div class="vid">${vid}</div>`;
    document.body.appendChild(fm);
    fm.querySelector('.mn').addEventListener('click', e => { fm.classList.toggle('min'); e.target.textContent = fm.classList.contains('min') ? '펼치기' : '접기' });
    fm.querySelector('.ag').addEventListener('click', () => { fm.remove(); started = false; build() });
  }
  function init() {
    let seen = false; try { seen = sessionStorage.getItem(KEY) === '1' } catch (e) { }
    if (seen && !force) { player(null); return }
    build();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
