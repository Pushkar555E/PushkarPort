/* home.js — Home page logic + Hero Agent Terminal stream */
import { injectNav, injectFooter, injectScrollProgress, initReveal, initAgenticBuilder } from './shared.js';

injectScrollProgress();
injectNav('home');
injectFooter();
initReveal();
initAgenticBuilder();

/* ── Hero Live Agent Terminal ───────────────────────────────────── */
(function initHeroTerminal() {
  const body = document.getElementById('heroAgentTermBody');
  const statusEl = document.getElementById('heroAgentStatus');
  if (!body) return;

  const bootLines = [
    { tag: 'cmd',  prefix: '$', text: 'agent init --target pushkar-biswas.dev' },
    { tag: 'add',  prefix: '+', text: 'loaded profile: Pushkar Biswas (CSE · West Bengal)' },
    { tag: 'add',  prefix: '+', text: 'palette locked: [#4285F4, #EA4335, #FBBC05, #34A853]' },
    { tag: 'warn', prefix: '▶', text: 'streaming scroll-build pipeline for 5 sections...' },
  ];

  const appendTermLine = (tag, prefix, text) => {
    const line = document.createElement('div');
    line.className = 'agent-term-line';
    line.innerHTML = `<span class="agent-tag-${tag}">${prefix}</span><span>${text}</span>`;
    body.appendChild(line);
    while (body.children.length > 8) {
      body.removeChild(body.firstElementChild);
    }
  };

  bootLines.forEach((item, i) => {
    setTimeout(() => appendTermLine(item.tag, item.prefix, item.text), i * 180);
  });

  window.addEventListener('agent:step', e => {
    const { label, status, elapsedMs, builtCount, total } = e.detail || {};
    if (status === 'building') {
      appendTermLine('warn', '▶', `compiling ${label}...`);
      if (statusEl) statusEl.textContent = `building ${builtCount}/${total}`;
    } else if (status === 'verified') {
      appendTermLine('add', '✓', `verified ${label} (${elapsedMs}ms)`);
      if (statusEl) {
        statusEl.textContent = builtCount >= total
          ? `all ${total} sections verified`
          : `${builtCount}/${total} verified · scroll for next`;
      }
    }
  });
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

/* ── Smooth scroll ──────────────────────────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const id = a.getAttribute('href').slice(1);
    const target = document.getElementById(id);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});
