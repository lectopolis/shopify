/* Lectópolis · Temporada navideña: nieve en canvas y control de fechas en el navegador. */
(() => {
  'use strict';
  // Fecha de hoy en Colombia como número AAAAMMDD (igual que la comprobación de Liquid).
  const today = (() => {
    try {
      const p = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Bogota', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
      return Number(p.replace(/-/g, ''));
    } catch (e) {
      const d = new Date();
      return d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate();
    }
  })();
  const inSeason = el => {
    if (window.Shopify && window.Shopify.designMode) return true;
    const start = Number(el.dataset.start) || 0;
    const end = Number(el.dataset.end) || 0;
    return today >= start && (!end || today < end);
  };
  // Si una página en caché se sirve fuera de temporada, se retira el efecto.
  document.querySelectorAll('[data-lp-season]').forEach(el => { if (!inSeason(el)) el.remove(); });

  const canvas = document.querySelector('[data-lp-snow]');
  if (!canvas) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  if (reduced.matches) { canvas.remove(); return; }

  const ctx = canvas.getContext('2d');
  const colors = ['rgba(34,178,219,.55)', 'rgba(140,170,195,.55)', 'rgba(11,110,153,.35)', 'rgba(255,255,255,.95)'];
  let flakes = [], w = 0, h = 0, dpr = 1, frame = 0, last = 0, running = false;

  const density = canvas.dataset.density === 'more' ? 1.7 : 1;
  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    w = innerWidth; h = innerHeight;
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const target = Math.round(Math.min(70, Math.max(18, w / 28)) * density);
    while (flakes.length < target) flakes.push(make(true));
    flakes.length = target;
  };
  function make(anywhere) {
    const r = Math.random() * 2.2 + 1;
    return {
      x: Math.random() * w,
      y: anywhere ? Math.random() * h : -10,
      r,
      vy: 18 + r * 14 + Math.random() * 10,      // px por segundo
      sway: Math.random() * 18 + 6,
      phase: Math.random() * Math.PI * 2,
      speed: Math.random() * 0.8 + 0.4,
      c: colors[(Math.random() * colors.length) | 0]
    };
  }
  const draw = now => {
    frame = 0;
    if (!running) return;
    const dt = Math.min(0.05, (now - (last || now)) / 1000);
    last = now;
    ctx.clearRect(0, 0, w, h);
    for (const f of flakes) {
      f.y += f.vy * dt;
      f.phase += f.speed * dt;
      const x = f.x + Math.sin(f.phase) * f.sway;
      if (f.y > h + 10) Object.assign(f, make(false));
      ctx.beginPath();
      ctx.fillStyle = f.c;
      ctx.arc(x, f.y, f.r, 0, Math.PI * 2);
      ctx.fill();
    }
    frame = requestAnimationFrame(draw);
  };
  const start = () => { if (running) return; running = true; last = 0; canvas.classList.add('is-on'); frame = requestAnimationFrame(draw); };
  const stop = () => { running = false; cancelAnimationFrame(frame); frame = 0; };

  const boot = () => {
    resize();
    addEventListener('resize', resize, { passive: true });
    document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));
    reduced.addEventListener('change', () => { if (reduced.matches) { stop(); canvas.remove(); } });
    start();
  };
  // Arranca cuando la página ya cargó y el navegador está libre: no afecta la velocidad de carga.
  const idle = cb => ('requestIdleCallback' in window ? requestIdleCallback(cb, { timeout: 3000 }) : setTimeout(cb, 1200));
  if (document.readyState === 'complete') idle(boot);
  else addEventListener('load', () => idle(boot), { once: true });
})();
