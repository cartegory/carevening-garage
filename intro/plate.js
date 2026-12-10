/* 내 번호판 만들기: 이름을 넣으면 아카이브닝 두 줄 흰색 번호판 이미지를 만들어요.
   실제 번호판·등록증을 흉내 내지 않도록 윗줄은 'ACAR evening'과 호수, 아랫줄은 방문자 이름만 넣어요.
   <div id="acar-plate"></div> 다음에 이 파일을 불러오면 그 자리에 만들어져요. */
(function () {
  const C = Object.assign({
    month: '2027.01', car: 'W202',
    logo: 'https://cartegory.github.io/carevening-garage/assets/logo-white.png',
    title: '내 번호판 만들기',
    lead: '이름을 넣으면 아카이브닝 번호판이 나와요. 저장해서 스토리에 올려 보세요.',
    placeholder: '이름 또는 닉네임 (최대 6자)'
  }, window.ACAR_PLATE || {});
  const root = document.getElementById('acar-plate'); if (!root) return;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const st = document.createElement('style');
  st.textContent = `
#acar-plate{font-family:Pretendard,'Noto Sans KR',sans-serif;color:#141312;max-width:1240px;margin:0 auto;padding:64px 32px;box-sizing:border-box}
#acar-plate *{box-sizing:border-box}
#acar-plate .k{font-family:Archivo,sans-serif;font-stretch:72%;font-weight:800;font-size:14px;letter-spacing:.04em;color:#d42a1f}
#acar-plate h2{margin:8px 0 8px;font-size:32px;letter-spacing:-.02em}
#acar-plate .ld{margin:0 0 20px;color:#6b665f;font-size:16px}
#acar-plate .wrap{display:flex;flex-wrap:wrap;gap:28px;align-items:flex-start}
#acar-plate form{flex:1 1 320px;min-width:0;display:flex;flex-direction:column;gap:10px}
#acar-plate label{font-size:14px;font-weight:700}
#acar-plate input{min-height:52px;padding:0 16px;border:1.5px solid #d6d2cb;border-radius:8px;font:inherit;font-size:17px}
#acar-plate input:focus-visible{outline:3px solid #d42a1f;outline-offset:1px;border-color:#141312}
#acar-plate .btn{display:inline-flex;align-items:center;justify-content:center;min-height:50px;padding:0 24px;border-radius:999px;border:1.5px solid #141312;background:#141312;color:#fff;font:inherit;font-weight:800;cursor:pointer;text-decoration:none}
#acar-plate .btn.ghost{background:transparent;color:#141312}
#acar-plate .out{flex:1 1 460px;min-width:0}
#acar-plate .out img{display:block;width:100%;height:auto;border-radius:6px}
#acar-plate .acts{display:flex;flex-wrap:wrap;gap:10px;margin-top:14px}
#acar-plate .tip{margin:8px 0 0;font-size:13px;color:#6b665f}
@media(max-width:600px){#acar-plate{padding:48px 20px}}`;
  document.head.appendChild(st);
  root.innerHTML = `<span class="k">MY PLATE</span><h2>${esc(C.title)}</h2><p class="ld">${esc(C.lead)}</p>
    <div class="wrap"><form novalidate><label for="acar-pl-in">번호판에 넣을 이름</label>
      <input id="acar-pl-in" maxlength="10" autocomplete="off" placeholder="${esc(C.placeholder)}">
      <button class="btn" type="submit">번호판 만들기</button></form>
      <div class="out"><img alt="아카이브닝 번호판 미리보기"><div class="acts">
        <a class="btn dl1" download="acarevening-plate.png">번호판 저장</a>
        <a class="btn ghost dl2" download="acarevening-plate-story.png">스토리용 이미지 저장</a></div>
        <p class="tip">휴대폰에서는 이미지를 길게 눌러 저장할 수도 있어요.</p></div></div>`;
  const inp = root.querySelector('input'), img = root.querySelector('img');

  const W = 1040, H = 520;
  function rr(x, c, y, w, h, r) { x.beginPath(); x.moveTo(c + r, y); x.arcTo(c + w, y, c + w, y + h, r); x.arcTo(c + w, y + h, c, y + h, r); x.arcTo(c, y + h, c, y, r); x.arcTo(c, y, c + w, y, r); x.closePath() }
  function fit(x, text, maxW, size, weight, fam) { let s = size; do { x.font = `${weight} ${s}px ${fam}`; s -= 4 } while (x.measureText(text).width > maxW && s > 40); return s + 4 }
  function plate(name) {
    const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d');
    x.fillStyle = '#fbfbf8'; rr(x, 0, 0, W, H, 34); x.fill();
    x.lineWidth = 12; x.strokeStyle = '#141312'; rr(x, 14, 14, W - 28, H - 28, 26); x.stroke();
    x.fillStyle = '#8f897f'; [[150, 58], [W - 150, 58]].forEach(([a, b]) => { x.beginPath(); x.arc(a, b, 12, 0, 7); x.fill() });
    x.fillStyle = '#141312'; x.textAlign = 'center'; x.textBaseline = 'alphabetic';
    x.font = `800 92px Archivo, Pretendard, sans-serif`; const top = `ACAR evening  ${C.month.replace('.', ' ')}`;
    const ts = fit(x, top, W - 380, 92, 800, 'Archivo, Pretendard, sans-serif'); x.font = `800 ${ts}px Archivo, Pretendard, sans-serif`;
    x.fillText(top, W / 2, 150);
    const nm = name || '아카이브닝';
    const ns = fit(x, nm, W - 120, 250, 800, 'Pretendard, "Noto Sans KR", sans-serif'); x.font = `800 ${ns}px Pretendard, "Noto Sans KR", sans-serif`;
    x.fillText(nm, W / 2, 400 + Math.max(0, (250 - ns) * .35));
    return c;
  }
  let logoImg = null;
  const loadLogo = () => new Promise(r => { if (logoImg) return r(logoImg); const i = new Image(); i.crossOrigin = 'anonymous'; i.onload = () => { logoImg = i; r(i) }; i.onerror = () => r(null); i.src = C.logo });
  async function story(pc) {
    const c = document.createElement('canvas'); c.width = 1080; c.height = 1920; const x = c.getContext('2d');
    x.fillStyle = '#141312'; x.fillRect(0, 0, 1080, 1920);
    const g = x.createRadialGradient(540, 980, 60, 540, 980, 760); g.addColorStop(0, 'rgba(255,240,205,.22)'); g.addColorStop(1, 'rgba(255,240,205,0)'); x.fillStyle = g; x.fillRect(0, 0, 1080, 1920);
    const lg = await loadLogo(); if (lg) { const lw = 520, lh = lw * lg.height / lg.width; x.drawImage(lg, (1080 - lw) / 2, 300, lw, lh) }
    x.save(); x.shadowColor = 'rgba(0,0,0,.5)'; x.shadowBlur = 50; x.shadowOffsetY = 20; x.drawImage(pc, 60, 720, 960, 480); x.restore();
    x.fillStyle = '#d9d5cf'; x.textAlign = 'center'; x.font = `700 40px Pretendard, "Noto Sans KR", sans-serif`;
    x.fillText(`${C.month} 이달의 차 ${C.car}`, 540, 1420);
    x.fillStyle = '#8f897f'; x.font = `600 34px Pretendard, "Noto Sans KR", sans-serif`; x.fillText('@acarevening', 540, 1490);
    return c;
  }
  async function make() {
    const name = inp.value.trim().slice(0, 10);
    try { await Promise.all([document.fonts.load('800 100px Pretendard'), document.fonts.load('800 100px Archivo')]) } catch (e) { }
    const pc = plate(name); const u1 = pc.toDataURL('image/png');
    img.src = u1; root.querySelector('.dl1').href = u1;
    try { const sc = await story(pc); root.querySelector('.dl2').href = sc.toDataURL('image/png') } catch (e) { root.querySelector('.dl2').removeAttribute('href') }
  }
  root.querySelector('form').addEventListener('submit', e => { e.preventDefault(); make() });
  make();
})();
