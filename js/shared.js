/* =====================================================================
   SHARED NAV + FOOTER + MULTIPLAYER AGENTIC CANVAS BUILDER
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
  }, { threshold: 0.05, rootMargin: '0px 0px -25px 0px' });
  els.forEach(el => obs.observe(el));
}

export function initAgenticBuilder() {
  const steps = [...document.querySelectorAll('[data-agent-step]')];
  if (!steps.length) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    steps.forEach(s => {
      s.classList.add('agent-built');
      const st = s.querySelector('.canvas-frame-state');
      if (st) st.textContent = 'DRAWN';
    });
    return;
  }

  const AGENTS = [
    { name: 'Architect', key: 'blue',   hex: '#4285F4', darkText: false },
    { name: 'UI Agent',  key: 'red',    hex: '#EA4335', darkText: false },
    { name: 'Builder',   key: 'yellow', hex: '#FBBC05', darkText: true  },
    { name: 'Verifier',  key: 'green',  hex: '#34A853', darkText: false },
  ];

  // Create document-space stage layer for multiplayer cursors + drag selection boxes
  const stage = document.createElement('div');
  stage.className = 'canvas-stage-layer';
  stage.id = 'canvasStageLayer';
  stage.setAttribute('aria-hidden', 'true');
  document.body.appendChild(stage);

  // Create 4 Google-colored multiplayer AI cursors
  const cursors = AGENTS.map((agent, idx) => {
    const el = document.createElement('div');
    el.className = 'ai-cursor';
    el.innerHTML = `
      <svg class="ai-cursor-svg" viewBox="0 0 24 24" fill="none">
        <path d="M4.5 2.5L20 11.2L12.6 13.4L9.8 20.5L4.5 2.5Z" fill="${agent.hex}" stroke="#ffffff" stroke-width="1.6" stroke-linejoin="round"/>
      </svg>
      <div class="ai-cursor-tag" data-color="${agent.key}">${agent.name}</div>
    `;
    const startX = Math.max(24, window.innerWidth * (0.18 + idx * 0.2));
    const startY = Math.max(90, window.innerHeight * (0.18 + (idx % 2) * 0.16));
    el.style.transform = `translate3d(${startX}px, ${startY}px, 0)`;
    stage.appendChild(el);
    return { el, agent, busy: false, x: startX, y: startY };
  });

  // Compact bottom-center multiplayer canvas dock
  const dock = document.createElement('div');
  dock.className = 'canvas-dock';
  dock.id = 'canvasDock';
  dock.innerHTML = `
    <div class="canvas-dock-avatars" aria-hidden="true">
      <span style="background: var(--g-blue)"></span>
      <span style="background: var(--g-red)"></span>
      <span style="background: var(--g-yellow)"></span>
      <span style="background: var(--g-green)"></span>
    </div>
    <span class="canvas-dock-status" id="canvasDockStatus">4 AI agents ready on canvas · scroll to build</span>
    <button class="canvas-dock-toggle" id="canvasDockToggle" type="button">Hide Cursors</button>
  `;
  document.body.appendChild(dock);

  const dockStatus = document.getElementById('canvasDockStatus');
  const dockToggle = document.getElementById('canvasDockToggle');
  let paused = false;

  dockToggle?.addEventListener('click', () => {
    paused = !paused;
    stage.classList.toggle('is-paused', paused);
    dockToggle.textContent = paused ? 'Show Cursors' : 'Hide Cursors';
    if (paused) {
      document.querySelectorAll('.canvas-item-pending').forEach(el => {
        el.classList.remove('canvas-item-pending');
        el.classList.add('canvas-item-created');
      });
    }
  });

  const moveCursor = (c, x, y, dragging = false) => {
    c.x = x;
    c.y = y;
    c.el.classList.toggle('is-dragging', dragging);
    c.el.style.transform = `translate3d(${Math.round(x)}px, ${Math.round(y)}px, 0)`;
  };

  // Gentle organic idle drift near visible viewport so multiplayer cursors always feel alive
  setInterval(() => {
    if (paused) return;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const sy = window.scrollY;
    cursors.forEach((c, idx) => {
      if (c.busy) return;
      const anchorX = vw * (idx % 2 === 0 ? 0.14 + Math.random() * 0.22 : 0.62 + Math.random() * 0.22);
      const anchorY = sy + vh * (0.22 + (idx % 3) * 0.24 + Math.random() * 0.12);
      moveCursor(c, anchorX, anchorY, false);
    });
  }, 1900);

  // Collect buildable canvas elements inside each section
  const ITEM_SELECTOR = '.hero-content, .stat, .pillar-card, .github-graph-card, .quick-card, .project-card, .skill-category-card, .tl-card, .goal-card, .avatar-card, .contact-item, .contact-form, .glass-card';

  const getSectionTargets = sec => {
    const found = [...sec.querySelectorAll(ITEM_SELECTOR)].filter(el => {
      // Avoid nested double-wrapping (e.g., .hero-content already contains .stat)
      if (el.classList.contains('hero-content')) return false;
      return true;
    });
    if (!found.length) {
      const container = sec.querySelector('.container');
      return container ? [container] : [sec];
    }
    return found;
  };

  // Mark items pending initially
  steps.forEach(sec => {
    getSectionTargets(sec).forEach(item => item.classList.add('canvas-item-pending'));
  });

  const totalSections = steps.length;
  let drawnSections = 0;

  const dragCreateItem = (item, agentIdx, delayMs) => {
    return new Promise(resolve => {
      setTimeout(() => {
        if (paused) {
          item.classList.remove('canvas-item-pending');
          item.classList.add('canvas-item-created');
          resolve();
          return;
        }

        const c = cursors[agentIdx % cursors.length];
        c.busy = true;

        const rect = item.getBoundingClientRect();
        const left = rect.left + window.scrollX;
        const top = rect.top + window.scrollY;
        const w = Math.max(80, Math.round(rect.width));
        const h = Math.max(48, Math.round(rect.height));

        // 1. Move cursor to top-left corner of target
        moveCursor(c, left - 4, top - 4, false);

        setTimeout(() => {
          // 2. Spawn drag-selection box at (left, top) and drag to bottom-right
          const box = document.createElement('div');
          box.className = 'canvas-drag-box';
          box.style.setProperty('--drag-color', c.agent.hex);
          box.style.left = `${Math.round(left)}px`;
          box.style.top = `${Math.round(top)}px`;
          box.style.width = '12px';
          box.style.height = '12px';
          box.innerHTML = `
            <span class="canvas-drag-handle tl"></span>
            <span class="canvas-drag-handle tr"></span>
            <span class="canvas-drag-handle bl"></span>
            <span class="canvas-drag-handle br"></span>
            <span class="canvas-drag-dims ${c.agent.darkText ? 'dark-text' : ''}">${w} × ${h}</span>
          `;
          stage.appendChild(box);

          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              box.style.width = `${w}px`;
              box.style.height = `${h}px`;
              moveCursor(c, left + w - 4, top + h - 4, true);
            });
          });

          // 3. Snap real UI component into existence once drag finishes
          setTimeout(() => {
            item.classList.remove('canvas-item-pending');
            item.classList.add('canvas-item-created');
            box.style.opacity = '0';
            c.busy = false;
            setTimeout(() => box.remove(), 260);
            resolve();
          }, 340);
        }, 150);
      }, delayMs);
    });
  };

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const sec = entry.target;
      if (sec.dataset.canvasDrawn) return;
      sec.dataset.canvasDrawn = '1';
      observer.unobserve(sec);

      const label = sec.getAttribute('data-agent-label') || sec.getAttribute('data-agent-step') || 'frame';
      sec.classList.add('agent-building');
      const stateEl = sec.querySelector('.canvas-frame-state');
      if (stateEl) stateEl.textContent = 'DRAGGING...';
      if (dockStatus) dockStatus.textContent = `4 AI agents drawing #${label}...`;

      const targets = getSectionTargets(sec);
      Promise.all(
        targets.map((item, idx) => dragCreateItem(item, idx, Math.floor(idx / 4) * 140 + (idx % 4) * 55))
      ).then(() => {
        sec.classList.remove('agent-building');
        sec.classList.add('agent-built');
        if (stateEl) stateEl.textContent = 'DRAWN';
        drawnSections += 1;
        if (dockStatus) {
          dockStatus.textContent = drawnSections >= totalSections
            ? `All ${totalSections} frames drawn on canvas`
            : `${drawnSections}/${totalSections} frames drawn · scroll to continue`;
        }
      });
    });
  }, { threshold: 0.06, rootMargin: '0px 0px -20px 0px' });

  steps.forEach(sec => observer.observe(sec));
}
