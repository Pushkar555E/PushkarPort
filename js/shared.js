/* =====================================================================
   SHARED NAV + FOOTER + AGENTIC SCROLL BUILDER
   ===================================================================== */

export function injectNav(activePage = '') {
  const nav = document.createElement('nav');
  nav.className = 'nav';
  nav.id = 'nav';

  const pages = [
    { key: 'home',     label: 'Home' },
    { key: 'about',    label: 'About' },
    { key: 'skills',   label: 'Skills' },
    { key: 'projects', label: 'Projects' },
    { key: 'blog',     label: 'Blog' },
    { key: 'journey',  label: 'Journey' },
    { key: 'contact',  label: 'Contact', cta: true },
  ];

  const isRoot = !window.location.pathname.includes('/pages/');
  const rootPrefix = isRoot ? './' : '../';

  const linksHTML = pages.map(p => {
    const href = isRoot
      ? (p.key === 'home' ? './' : `./pages/${p.key}.html`)
      : (p.key === 'home' ? '../index.html' : `./${p.key}.html`);
    const activeClass = activePage === p.key ? ' active' : '';
    const ctaClass = p.cta ? ' nav-cta' : '';
    return `<li><a href="${href}" class="${(activeClass + ctaClass).trim()}">${p.label}</a></li>`;
  }).join('');

  nav.innerHTML = `
    <div class="nav-inner">
      <a href="${isRoot ? './' : '../index.html'}" class="nav-logo">
        <img src="${rootPrefix}brand-logo.svg" alt="Pushkar Biswas logo" class="brand-mark" />
        <span>Pushkar Biswas</span>
      </a>
      <ul class="nav-links" id="navLinks">
        ${linksHTML}
      </ul>
      <button class="hamburger" id="hamburger" aria-label="Toggle navigation menu">
        <span></span><span></span><span></span>
      </button>
    </div>
    <div class="mobile-menu" id="mobileMenu">
      <ul>
        ${linksHTML}
      </ul>
    </div>
  `;

  document.body.prepend(nav);

  const updateScroll = () => nav.classList.toggle('scrolled', scrollY > 24);
  window.addEventListener('scroll', updateScroll, { passive: true });
  updateScroll();

  const ham = document.getElementById('hamburger');
  const mob = document.getElementById('mobileMenu');
  ham?.addEventListener('click', () => { ham.classList.toggle('open'); mob.classList.toggle('open'); });
  mob?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { ham.classList.remove('open'); mob.classList.remove('open'); }));
}

export function injectFooter() {
  const isRoot = !window.location.pathname.includes('/pages/');
  const rootPrefix = isRoot ? './' : '../';
  const contactHref = isRoot ? './pages/contact.html' : './contact.html';

  const footer = document.createElement('footer');
  footer.innerHTML = `
    <div class="footer-inner">
      <div class="footer-logo">
        <img src="${rootPrefix}brand-logo.svg" alt="Pushkar Biswas logo" class="footer-brand-mark" />
        <span>Pushkar Biswas</span>
      </div>
      <div class="google-dots" aria-hidden="true">
        <span></span><span></span><span></span><span></span>
      </div>
      <p class="footer-tagline">Code. Build. Solve. Repeat.</p>
      <p class="footer-meta">© 2026 Pushkar Biswas · Software Engineering Portfolio</p>
      <div class="footer-links">
        <a href="https://github.com/Pushkar555E" target="_blank" rel="noopener noreferrer">GitHub</a>
        <a href="https://www.linkedin.com/in/pushkar-biswas-4246b42b2" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <a href="https://leetcode.com/u/Pushkar555E/" target="_blank" rel="noopener noreferrer">LeetCode</a>
        <a href="${contactHref}">Contact</a>
      </div>
      <div class="footer-google-bar" aria-hidden="true">
        <span></span><span></span><span></span><span></span>
      </div>
    </div>
  `;
  document.body.appendChild(footer);
}

export function injectScrollProgress() {
  const bar = document.createElement('div');
  bar.id = 'scroll-progress';
  document.body.prepend(bar);
  window.addEventListener('scroll', () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.width = max > 0 ? (scrollY / max * 100) + '%' : '0%';
  }, { passive: true });
}

export function initReveal() {
  const els = document.querySelectorAll('.reveal, .reveal-left');
  if (!els.length) return;
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.05, rootMargin: '0px 0px -30px 0px' });
  els.forEach(el => obs.observe(el));
}

export function initAgenticBuilder() {
  const steps = [...document.querySelectorAll('[data-agent-step]')];
  if (!steps.length) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const total = steps.length;
  let builtCount = 0;

  // Inject floating Agent Runtime HUD
  const hud = document.createElement('aside');
  hud.className = window.innerWidth < 768 ? 'agent-hud collapsed' : 'agent-hud';
  hud.id = 'agentHud';
  hud.setAttribute('aria-label', 'Live portfolio build agent status');
  hud.innerHTML = `
    <div class="agent-hud-head" id="agentHudHead">
      <div class="agent-hud-title">
        <div class="google-dots" aria-hidden="true"><span></span><span></span><span></span><span></span></div>
        <span>AGENT RUNTIME</span>
      </div>
      <div class="agent-hud-meta">
        <span id="agentHudPct">0/${total}</span>
        <button class="agent-hud-toggle" id="agentHudToggle" type="button" aria-label="Toggle agent console">${window.innerWidth < 768 ? '+' : '−'}</button>
      </div>
    </div>
    <div class="agent-hud-progress"><div class="agent-hud-progress-fill" id="agentHudBar"></div></div>
    <div class="agent-hud-body" id="agentHudLog">
      <div class="agent-hud-log-item"><span>[init]</span><span>scroll watcher active — ${total} sections queued</span></div>
    </div>
  `;
  document.body.appendChild(hud);

  const hudHead = document.getElementById('agentHudHead');
  const hudToggle = document.getElementById('agentHudToggle');
  const hudPct = document.getElementById('agentHudPct');
  const hudBar = document.getElementById('agentHudBar');
  const hudLog = document.getElementById('agentHudLog');

  hudHead?.addEventListener('click', () => {
    hud.classList.toggle('collapsed');
    if (hudToggle) hudToggle.textContent = hud.classList.contains('collapsed') ? '+' : '−';
  });

  const appendLog = (text, stateClass = '') => {
    if (!hudLog) return;
    const row = document.createElement('div');
    row.className = `agent-hud-log-item ${stateClass}`.trim();
    const ts = new Date().toTimeString().slice(0, 8);
    row.innerHTML = `<span>[${ts}]</span><span>${text}</span>`;
    hudLog.appendChild(row);
    hudLog.scrollTop = hudLog.scrollHeight;
    return row;
  };

  const markBuilt = (section, logRow, elapsedMs) => {
    section.classList.remove('agent-queued', 'agent-building');
    section.classList.add('agent-built');
    const badge = section.querySelector('.agent-badge');
    if (badge) badge.textContent = `VERIFIED · ${elapsedMs}ms`;

    builtCount += 1;
    if (hudPct) hudPct.textContent = `${builtCount}/${total}`;
    if (hudBar) hudBar.style.width = `${Math.round((builtCount / total) * 100)}%`;

    const label = section.getAttribute('data-agent-label') || section.getAttribute('data-agent-step');
    if (logRow) {
      logRow.className = 'agent-hud-log-item done';
      logRow.lastElementChild.textContent = `✓ ${label} (${elapsedMs}ms)`;
    }
    window.dispatchEvent(new CustomEvent('agent:step', {
      detail: { step: section.getAttribute('data-agent-step'), label, status: 'verified', elapsedMs, builtCount, total }
    }));
  };

  if (reducedMotion) {
    steps.forEach((sec, idx) => markBuilt(sec, null, 8 + idx * 3));
    return;
  }

  steps.forEach(sec => sec.classList.add('agent-queued'));

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const sec = entry.target;
      if (sec.dataset.agentDone) return;
      sec.dataset.agentDone = '1';
      observer.unobserve(sec);

      const label = sec.getAttribute('data-agent-label') || sec.getAttribute('data-agent-step');
      sec.classList.remove('agent-queued');
      sec.classList.add('agent-building');
      const badge = sec.querySelector('.agent-badge');
      if (badge) badge.textContent = 'COMPILING...';

      const logRow = appendLog(`▶ ${label}`, 'active');
      window.dispatchEvent(new CustomEvent('agent:step', {
        detail: { step: sec.getAttribute('data-agent-step'), label, status: 'building', builtCount, total }
      }));

      const simulatedMs = Math.floor(11 + Math.random() * 14);
      setTimeout(() => markBuilt(sec, logRow, simulatedMs), 360);
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -20px 0px' });

  steps.forEach(sec => observer.observe(sec));
}
