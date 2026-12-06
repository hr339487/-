/* 짝플 공통 스크립트: 별 배경, 현재 메뉴 표시, 푸터 정보, 시트 전송 */
(function(){
  const C = window.CONFIG || {};

  // 별 배경
  const sv = document.getElementById('sky');
  if (sv) {
    const draw = () => {
      let r = 7; const rnd = () => (r = r * 16807 % 2147483647) / 2147483647;
      const W = innerWidth, H = innerHeight; sv.setAttribute('viewBox', `0 0 ${W} ${H}`);
      let o = ''; const n = Math.round(W * H / 5000);
      for (let i = 0; i < n; i++) {
        const big = rnd() < .06;
        o += `<circle cx="${(rnd()*W).toFixed(1)}" cy="${(rnd()*H).toFixed(1)}" r="${big?1.6:(.4+rnd()*.8).toFixed(2)}" fill="${big&&rnd()<.4?'#ffc2dc':'#fff'}" opacity="${(.3+rnd()*.7).toFixed(2)}"/>`;
      }
      sv.innerHTML = o;
    };
    draw(); addEventListener('resize', draw);
  }

  // 지금 보고 있는 메뉴 표시
  const here = (location.pathname.split('/').pop() || 'index.html');
  document.querySelectorAll('.menu a').forEach(a => { if (a.getAttribute('href') === here) a.setAttribute('aria-current', 'page'); });

  // 푸터 운영자 정보
  document.querySelectorAll('[data-op]').forEach(el => el.textContent = C.OPERATOR || '');
  document.querySelectorAll('[data-contact]').forEach(el => el.textContent = C.CONTACT || '');
  document.querySelectorAll('[data-insta]').forEach(el => {
    if (C.INSTAGRAM && C.INSTAGRAM.startsWith('https://')) { el.href = C.INSTAGRAM; el.hidden = false; } else el.hidden = true;
  });
  document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());

  // 움직임 줄이기 설정이면 SVG 애니메이션 멈춤
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) document.querySelectorAll('svg').forEach(s => s.pauseAnimations && s.pauseAnimations());

  // 구글 시트로 보내기: 성공하면 true
  window.sendToSheet = async function(obj){
    if (!C.SCRIPT_URL || !C.SCRIPT_URL.startsWith('https://')) return { ok:false, reason:'nourl' };
    const body = JSON.stringify(obj);
    try {
      const r = await fetch(C.SCRIPT_URL, { method:'POST', headers:{'Content-Type':'text/plain;charset=utf-8'}, body });
      const j = await r.json(); return { ok: !!j.ok };
    } catch (e) {
      try { await fetch(C.SCRIPT_URL, { method:'POST', mode:'no-cors', headers:{'Content-Type':'text/plain;charset=utf-8'}, body }); return { ok:true }; }
      catch (e2) { return { ok:false, reason:'network' }; }
    }
  };
})();
