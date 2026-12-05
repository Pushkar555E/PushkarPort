/* home.js — Home page logic + Cursor Constellation Sphere */
import { injectNav, injectFooter, injectScrollProgress, initReveal, initAgenticBuilder } from './shared.js';

injectScrollProgress();
injectNav('home');
injectFooter();
initReveal();
initAgenticBuilder();

/* ── Cursor Constellation Sphere ("THE WHOLE TEAM IS ALREADY HERE") ── */
(function initCursorConstellation() {
  const ring = document.getElementById('cursorConstellation');
  if (!ring) return;

  const colors = ['#4285F4', '#EA4335', '#FBBC05', '#34A853'];
  const nodes = [];

  // Two concentric rings of Google-colored cursor arrows forming a sphere (-10% speed)
  const rings = [
    { count: 14, rx: 108, ry: 108, speed: 0.000405 },
    { count: 8,  rx: 56,  ry: 56,  speed: -0.000585 },
  ];

  rings.forEach((cfg, rIdx) => {
    for (let i = 0; i < cfg.count; i++) {
      const color = colors[(i + rIdx) % colors.length];
      const el = document.createElement('div');
      el.className = 'constellation-cursor';
      el.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M4.5 2.5L20 11.2L12.6 13.4L9.8 20.5L4.5 2.5Z" fill="${color}" stroke="#ffffff" stroke-width="1.4" stroke-linejoin="round"/></svg>`;
      ring.appendChild(el);
      nodes.push({
        el,
        baseAngle: (i / cfg.count) * Math.PI * 2,
        rx: cfg.rx,
        ry: cfg.ry,
        speed: cfg.speed,
      });
    }
  });

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    nodes.forEach(n => {
      const x = Math.cos(n.baseAngle) * n.rx - 8;
      const y = Math.sin(n.baseAngle) * n.ry - 8;
      const deg = (n.baseAngle * 180) / Math.PI + 135;
      n.el.style.transform = `translate(${x}px, ${y}px) rotate(${deg}deg)`;
    });
    return;
  }

  let start = performance.now();
  const animate = now => {
    const dt = now - start;
    nodes.forEach(n => {
      const a = n.baseAngle + dt * n.speed;
      const x = Math.cos(a) * n.rx - 8;
      const y = Math.sin(a) * n.ry - 8;
      const deg = (a * 180) / Math.PI + 135;
      n.el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${deg.toFixed(1)}deg)`;
    });
    requestAnimationFrame(animate);
  };
  requestAnimationFrame(animate);
})();

/* ── Counter animation ──────────────────────────────────────────── */
(function initCounters() {
  const els = document.querySelectorAll('[data-count]');
  const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.dataset.count, 10);
      const start = performance.now();
      const step = now => {
        const p = Math.min((now - start) / 700, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(eased * target) + '+';
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
      obs.unobserve(el);
    });
  }, { threshold: 0.35 });
  els.forEach(el => obs.observe(el));
})();
