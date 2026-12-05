/* =====================================================================
   SHARED NAV + WATERMARK FOOTER + 16-CURSOR GOOGLE SWARM ENGINE
   ===================================================================== */

export function injectNav(activePage = '') {
  const nav = document.createElement('nav');
  nav.className = 'nav';
  nav.id = 'nav';

  const pages = [
    { key: 'home',     label: 'Home',     section: 'home-hero' },
    { key: 'about',    label: 'About',    section: 'about-section' },
    { key: 'projects', label: 'Projects', section: 'work-section' },
    { key: 'skills',   label: 'Skills',   section: 'skills-section' },
    { key: 'blog',     label: 'Blog',     section: '' },
    { key: 'journey',  label: 'Journey',  section: 'experience-section' },
    { key: 'contact',  label: 'Contact',  section: 'contact-section', cta: true },
  ];

  const isRoot = !window.location.pathname.includes('/pages/');
  const rootPrefix = isRoot ? './' : '../';

  const linksHTML = pages.map(p => {
    const href = isRoot
      ? (p.key === 'home' ? './' : `./pages/${p.key}.html`)
      : (p.key === 'home' ? '../index.html' : `./${p.key}.html`);
    const activeClass = activePage === p.key ? ' active' : '';
    const ctaClass = p.cta ? ' nav-cta' : '';
    return `<li><a href="${href}" data-nav-key="${p.key}" class="${(activeClass + ctaClass).trim()}">${p.label}</a></li>`;
  }).join('');

  nav.innerHTML = `
    <div class="nav-inner">
      <a href="${isRoot ? './' : '../index.html'}" class="nav-logo">
        <img src="${rootPrefix}brand-logo.svg" alt="Pushkar Biswas logo" class="brand-mark" />
        <span>Pushkar</span>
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

  const ham = document.getElementById('hamburger');
  const mob = document.getElementById('mobileMenu');
  ham?.addEventListener('click', () => { ham.classList.toggle('open'); mob.classList.toggle('open'); });
  mob?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { ham.classList.remove('open'); mob.classList.remove('open'); }));

  // Scroll-spy active pill shift on home page
  if (activePage === 'home') {
    const sectionMap = pages.filter(p => p.section && document.getElementById(p.section));
    if (sectionMap.length) {
      const obs = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          const match = sectionMap.find(p => p.section === entry.target.id);
          if (!match) return;
          document.querySelectorAll('#navLinks a, #mobileMenu a').forEach(a => {
            a.classList.toggle('active', a.dataset.navKey === match.key);
          });
        });
      }, { rootMargin: '-38% 0px -52% 0px' });
      sectionMap.forEach(p => obs.observe(document.getElementById(p.section)));
    }
  }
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
    <div class="footer-giant-name" aria-hidden="true">PUSHKAR BISWAS</div>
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
  }, { threshold: 0.05, rootMargin: '0px 0px -25px 0px' });
  els.forEach(el => obs.observe(el));
}

export function initAgenticBuilder() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const AGENTS = [
    { name: 'Architect', key: 'blue',   hex: '#4285F4' },
    { name: 'UI Agent',  key: 'red',    hex: '#EA4335' },
    { name: 'Builder',   key: 'yellow', hex: '#FBBC05' },
    { name: 'Verifier',  key: 'green',  hex: '#34A853' },
    { name: 'Layout',    key: 'blue',   hex: '#4285F4' },
    { name: 'Motion',    key: 'red',    hex: '#EA4335' },
    { name: 'Perf',      key: 'yellow', hex: '#FBBC05' },
    { name: 'A11y',      key: 'green',  hex: '#34A853' },
    { name: 'API',       key: 'blue',   hex: '#4285F4' },
    { name: 'Types',     key: 'red',    hex: '#EA4335' },
    { name: 'State',     key: 'yellow', hex: '#FBBC05' },
    { name: 'Tests',     key: 'green',  hex: '#34A853' },
    { name: 'Cloud',     key: 'blue',   hex: '#4285F4' },
    { name: 'Grid',      key: 'red',    hex: '#EA4335' },
    { name: 'SEO',       key: 'yellow', hex: '#FBBC05' },
    { name: 'Ship',      key: 'green',  hex: '#34A853' },
  ];

  const activeAgents = window.innerWidth < 768 ? AGENTS.slice(0, 8) : AGENTS;

  const layer = document.createElement('div');
  layer.className = 'swarm-layer';
  layer.id = 'swarmLayer';
  layer.setAttribute('aria-hidden', 'true');
  document.body.appendChild(layer);

  // Spawn cursors in an initial hero ring that fans out
  const cx = window.innerWidth * 0.5;
  const cy = window.innerHeight * 0.45;
  const cursors = activeAgents.map((agent, i) => {
    const el = document.createElement('div');
    el.className = 'swarm-cursor';
    el.innerHTML = `
      <svg viewBox="0 0 24 24" fill="none">
        <path d="M4.5 2.5L20 11.2L12.6 13.4L9.8 20.5L4.5 2.5Z" fill="${agent.hex}" stroke="#ffffff" stroke-width="1.5" stroke-linejoin="round"/>
      </svg>
      <div class="swarm-tag" data-color="${agent.key}">${agent.name}</div>
    `;
    const angle = (i / activeAgents.length) * Math.PI * 2;
    const ix = cx + Math.cos(angle) * 140;
    const iy = cy + Math.sin(angle) * 90;
    el.style.transform = `translate3d(${Math.round(ix)}px, ${Math.round(iy)}px, 0)`;
    layer.appendChild(el);
    return { el, agent, busy: false, x: ix, y: iy };
  });

  // Compact bottom-right Swarm toggle pill
  const pill = document.createElement('button');
  pill.type = 'button';
  pill.className = 'swarm-toggle-pill';
  pill.id = 'swarmTogglePill';
  pill.innerHTML = `<span class="google-dots" aria-hidden="true"><span></span><span></span><span></span><span></span></span><span>AI Swarm: ON</span>`;
  document.body.appendChild(pill);

  let paused = false;
  pill.addEventListener('click', () => {
    paused = !paused;
    layer.classList.toggle('is-paused', paused);
    pill.querySelector('span:last-child').textContent = paused ? 'AI Swarm: OFF' : 'AI Swarm: ON';
  });

  const moveCursor = (c, x, y) => {
    c.x = x;
    c.y = y;
    c.el.style.transform = `translate3d(${Math.round(x)}px, ${Math.round(y)}px, 0)`;
  };

  // Continuous gentle flocking around the visible viewport
  const flockAroundViewport = () => {
    if (paused) return;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const sy = window.scrollY;
    cursors.forEach((c, i) => {
      if (c.busy) return;
      const edgeLeft = i % 2 === 0;
      const tx = edgeLeft
        ? vw * (0.04 + Math.random() * 0.28)
        : vw * (0.64 + Math.random() * 0.28);
      const ty = sy + vh * (0.14 + Math.random() * 0.72);
      moveCursor(c, tx, ty);
    });
  };

  setTimeout(flockAroundViewport, 280);
  setInterval(flockAroundViewport, 1750);

  let scrollTimer = null;
  window.addEventListener('scroll', () => {
    if (paused) return;
    clearTimeout(scrollTimer);
    scrollTimer = setTimeout(flockAroundViewport, 140);
  }, { passive: true });

  // When sections scroll into view, cursors swoop onto their cards and drag-highlight them
  const ITEM_SEL = '.stat, .currently-card, .pillar-card, .work-bento-card, .timeline-row, .callout-quote-card, .github-graph-card, .skill-category-card, .project-card, .tl-card, .goal-card, .avatar-card, .contact-item, .contact-form, .glass-card';

  const dragCard = (item, cursorIdx, delayMs) => {
    setTimeout(() => {
      if (paused) return;
      const c = cursors[cursorIdx % cursors.length];
      c.busy = true;
      const rect = item.getBoundingClientRect();
      if (rect.width < 20 || rect.height < 20) { c.busy = false; return; }

      const left = rect.left + window.scrollX;
      const top = rect.top + window.scrollY;
      const w = Math.round(rect.width);
      const h = Math.round(rect.height);

      moveCursor(c, left - 2, top - 2);

      setTimeout(() => {
        const box = document.createElement('div');
        box.className = 'swarm-drag-box';
        box.style.setProperty('--drag-color', c.agent.hex);
        box.style.left = `${Math.round(left)}px`;
        box.style.top = `${Math.round(top)}px`;
        box.style.width = '10px';
        box.style.height = '10px';
        layer.appendChild(box);

        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            box.style.width = `${w}px`;
            box.style.height = `${h}px`;
            moveCursor(c, left + w - 8, top + h - 8);
          });
        });

        setTimeout(() => {
          box.style.opacity = '0';
          c.busy = false;
          setTimeout(() => box.remove(), 300);
        }, 420);
      }, 220);
    }, delayMs);
  };

  const sections = [...document.querySelectorAll('[data-agent-step]')];
  if (sections.length) {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const sec = entry.target;
        if (sec.dataset.swarmDone) return;
        sec.dataset.swarmDone = '1';
        obs.unobserve(sec);

        const targets = [...sec.querySelectorAll(ITEM_SEL)].slice(0, 6);
        targets.forEach((item, idx) => dragCard(item, idx * 2, idx * 75));
      });
    }, { threshold: 0.08 });
    sections.forEach(s => obs.observe(s));
  }
}
