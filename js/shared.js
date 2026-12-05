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
    { name: 'FORGE',    key: 'blue',   hex: '#4285F4' },
    { name: 'QUILL',    key: 'yellow', hex: '#FBBC05' },
    { name: 'PIXEL',    key: 'red',    hex: '#EA4335' },
    { name: 'STAGE',    key: 'green',  hex: '#34A853' },
    { name: 'HERALD',   key: 'blue',   hex: '#4285F4' },
    { name: 'QUILL-2',  key: 'yellow', hex: '#FBBC05' },
    { name: 'ATLAS',    key: 'red',    hex: '#EA4335' },
    { name: 'VIGIL',    key: 'green',  hex: '#34A853' },
    { name: 'FORGE-2',  key: 'blue',   hex: '#4285F4' },
    { name: 'QUILL-3',  key: 'yellow', hex: '#FBBC05' },
    { name: 'PIXEL-2',  key: 'red',    hex: '#EA4335' },
    { name: 'STAGE-2',  key: 'green',  hex: '#34A853' },
    { name: 'HERALD-2', key: 'blue',   hex: '#4285F4' },
    { name: 'QUILL-4',  key: 'yellow', hex: '#FBBC05' },
    { name: 'ATLAS-2',  key: 'red',    hex: '#EA4335' },
    { name: 'SHIP',     key: 'green',  hex: '#34A853' },
  ];

  const activeAgents = window.innerWidth < 768 ? AGENTS.slice(0, 8) : AGENTS;

  const layer = document.createElement('div');
  layer.className = 'swarm-layer';
  layer.id = 'swarmLayer';
  layer.setAttribute('aria-hidden', 'true');
  document.body.appendChild(layer);

  const syncLayerHeight = () => {
    layer.style.height = `${Math.max(document.body.scrollHeight, document.documentElement.scrollHeight)}px`;
  };
  syncLayerHeight();
  if (typeof ResizeObserver !== 'undefined') {
    new ResizeObserver(syncLayerHeight).observe(document.body);
  }
  window.addEventListener('resize', syncLayerHeight, { passive: true });

  // Spawn cursors fanning out over the hero canvas
  const cx = window.innerWidth * 0.5;
  const cy = window.innerHeight * 0.42;
  const cursors = activeAgents.map((agent, i) => {
    const el = document.createElement('div');
    el.className = 'swarm-cursor is-flocking';
    el.innerHTML = `
      <svg viewBox="0 0 24 24" fill="none">
        <path d="M4.5 2.5L20 11.2L12.6 13.4L9.8 20.5L4.5 2.5Z" fill="${agent.hex}" stroke="#ffffff" stroke-width="1.6" stroke-linejoin="round"/>
      </svg>
      <div class="swarm-tag" data-color="${agent.key}">${agent.name}</div>
    `;
    const angle = (i / activeAgents.length) * Math.PI * 2;
    const ix = cx + Math.cos(angle) * (window.innerWidth < 768 ? 95 : 175);
    const iy = cy + Math.sin(angle) * 105;
    el.style.transform = `translate3d(${Math.round(ix)}px, ${Math.round(iy)}px, 0)`;
    layer.appendChild(el);
    return { el, agent, busy: false, x: ix, y: iy };
  });

  const BLOCK_SEL = '.currently-card, .stat, .pillar-card, .work-bento-card, .timeline-row, .callout-quote-card, .github-graph-card, .skill-category-card, .project-card, .tl-card, .goal-card, .avatar-card, .contact-item, .contact-form, .glass-card';
  const HEADING_SEL = '.hero-name, .page-hero-title, .section-title, .callout-quote-text';
  const totalLayers = Math.max(1, document.querySelectorAll(`${BLOCK_SEL}, ${HEADING_SEL}`).length);
  let builtCount = 0;

  // Compact bottom Swarm Telemetry HUD pill
  const hud = document.createElement('div');
  hud.className = 'swarm-hud';
  hud.id = 'swarmHud';
  hud.innerHTML = `
    <span class="google-dots" aria-hidden="true"><span></span><span></span><span></span><span></span></span>
    <span class="swarm-hud-meta"><strong>pushkar.swarm</strong><span class="swarm-hud-hide-sm"> · ${activeAgents.length} cursors</span> · <strong id="swarmLayerCounter">0</strong>/${totalLayers} layers</span>
    <button type="button" class="swarm-hud-btn" id="swarmReplayBtn" title="Replay canvas build">↻</button>
    <button type="button" class="swarm-hud-btn" id="swarmToggleBtn">ON</button>
  `;
  document.body.appendChild(hud);

  const counterEl = document.getElementById('swarmLayerCounter');
  const toggleBtn = document.getElementById('swarmToggleBtn');
  const replayBtn = document.getElementById('swarmReplayBtn');

  const bumpLayers = () => {
    builtCount = Math.min(totalLayers, builtCount + 1);
    if (counterEl) counterEl.textContent = String(builtCount);
  };

  let paused = false;
  const moveCursor = (c, x, y, flocking = false) => {
    c.x = x;
    c.y = y;
    c.el.classList.toggle('is-flocking', flocking);
    c.el.style.transform = `translate3d(${Math.round(x)}px, ${Math.round(y)}px, 0)`;
  };

  const restoreDrafts = () => {
    document.querySelectorAll('.canvas-drafting').forEach(el => el.classList.remove('canvas-drafting'));
    document.querySelectorAll('[data-orig-text]').forEach(el => {
      el.textContent = el.dataset.origText;
    });
    layer.querySelectorAll('.swarm-drag-box').forEach(b => b.remove());
  };

  toggleBtn?.addEventListener('click', () => {
    paused = !paused;
    layer.classList.toggle('is-paused', paused);
    toggleBtn.textContent = paused ? 'OFF' : 'ON';
    toggleBtn.classList.toggle('is-off', paused);
    if (paused) restoreDrafts();
  });

  // Ambient flocking around the active viewport when idle
  const flockAroundViewport = () => {
    if (paused) return;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const sy = window.scrollY;
    cursors.forEach((c, i) => {
      if (c.busy) return;
      const edgeLeft = i % 2 === 0;
      const tx = edgeLeft
        ? vw * (0.04 + Math.random() * 0.30)
        : vw * (0.62 + Math.random() * 0.30);
      const ty = sy + vh * (0.12 + Math.random() * 0.74);
      moveCursor(c, tx, ty, true);
    });
  };

  setTimeout(flockAroundViewport, 350);
  setInterval(flockAroundViewport, 1900);

  let scrollTimer = null;
  window.addEventListener('scroll', () => {
    if (paused) return;
    clearTimeout(scrollTimer);
    scrollTimer = setTimeout(flockAroundViewport, 160);
  }, { passive: true });

  const pickCursor = (preferredIdx, matcher) => {
    const idleMatch = cursors.find(c => !c.busy && (!matcher || matcher(c)));
    if (idleMatch) return idleMatch;
    return cursors[preferredIdx % cursors.length];
  };

  const buildLabel = (el) => {
    const tag = el.tagName.toLowerCase();
    const cls = [...el.classList].find(c => !['reveal', 'reveal-left', 'visible', 'fade-in', 'canvas-drafting'].includes(c));
    return cls ? `${tag}.${cls}` : tag;
  };

  const HANDLES_HTML = `
    <span class="swarm-handle tl"></span><span class="swarm-handle tc"></span><span class="swarm-handle tr"></span>
    <span class="swarm-handle rc"></span><span class="swarm-handle br"></span><span class="swarm-handle bc"></span>
    <span class="swarm-handle bl"></span><span class="swarm-handle lc"></span>
  `;

  // Figma-style wireframe box drag + dual-cursor resize + WxH badge
  const dragWireframeBlock = (item, cursorIdx, delayMs) => {
    setTimeout(() => {
      if (paused) return;
      const rect = item.getBoundingClientRect();
      if (rect.width < 24 || rect.height < 20) return;

      const lead = pickCursor(cursorIdx);
      const helper = pickCursor(cursorIdx + 2, c => c !== lead);
      lead.busy = true;
      helper.busy = true;

      item.classList.add('canvas-drafting');

      const left = Math.round(rect.left + window.scrollX);
      const top = Math.round(rect.top + window.scrollY);
      const w = Math.round(rect.width);
      const h = Math.round(rect.height);

      moveCursor(lead, left - 2, top - 2, false);
      moveCursor(helper, left + Math.min(w, 60), top - 2, false);

      setTimeout(() => {
        if (paused) {
          item.classList.remove('canvas-drafting');
          lead.busy = false; helper.busy = false;
          return;
        }
        const box = document.createElement('div');
        box.className = 'swarm-drag-box';
        box.dataset.color = lead.agent.key;
        box.style.setProperty('--drag-color', lead.agent.hex);
        box.style.left = `${left}px`;
        box.style.top = `${top}px`;
        box.style.width = '14px';
        box.style.height = '14px';
        box.innerHTML = `
          <span class="swarm-box-label">${buildLabel(item)}</span>
          <span class="swarm-box-dims">${w} × ${h}</span>
          ${HANDLES_HTML}
        `;
        layer.appendChild(box);

        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            box.style.width = `${w}px`;
            box.style.height = `${h}px`;
            moveCursor(lead, left + w - 4, top + h - 4, false);
            moveCursor(helper, left + w - 4, top - 2, false);
          });
        });

        setTimeout(() => {
          item.classList.remove('canvas-drafting');
          box.style.opacity = '0';
          bumpLayers();
          lead.busy = false;
          helper.busy = false;
          setTimeout(() => box.remove(), 300);
        }, 560);
      }, 190);
    }, delayMs);
  };

  // QUILL agent types/sweeps headings with a glowing caret inside a Figma text frame
  const buildHeadingWithCaret = (el, delayMs) => {
    setTimeout(() => {
      if (paused) return;
      const rect = el.getBoundingClientRect();
      if (rect.width < 20 || rect.height < 12) return;

      const quill = pickCursor(1, c => c.agent.name.startsWith('QUILL')) || pickCursor(1);
      quill.busy = true;

      const left = Math.round(rect.left + window.scrollX);
      const top = Math.round(rect.top + window.scrollY);
      const w = Math.round(rect.width);
      const h = Math.round(rect.height);

      const box = document.createElement('div');
      box.className = 'swarm-drag-box';
      box.dataset.color = quill.agent.key;
      box.style.setProperty('--drag-color', quill.agent.hex);
      box.style.left = `${left}px`;
      box.style.top = `${top}px`;
      box.style.width = `${w}px`;
      box.style.height = `${h}px`;
      box.innerHTML = `
        <span class="swarm-box-label">${buildLabel(el)}</span>
        <span class="swarm-box-dims">${w} × ${h}</span>
        ${HANDLES_HTML}
      `;
      layer.appendChild(box);
      moveCursor(quill, left + 12, top + h * 0.55, false);

      // Safe character typing ONLY on single-text-node elements so child tags never break
      if (el.children.length === 0 && !el.dataset.origText && el.textContent.trim().length <= 90) {
        const full = el.textContent;
        el.dataset.origText = full;
        const caret = document.createElement('span');
        caret.className = 'canvas-caret';
        let i = Math.max(2, Math.floor(full.length * 0.25));
        const step = Math.max(1, Math.ceil(full.length / 16));
        const timer = setInterval(() => {
          if (paused) {
            clearInterval(timer);
            el.textContent = full;
            quill.busy = false;
            box.remove();
            return;
          }
          i = Math.min(full.length, i + step);
          el.textContent = full.slice(0, i);
          el.appendChild(caret);
          const progress = i / full.length;
          moveCursor(quill, left + Math.min(w - 10, Math.round(w * progress) + 6), top + h * 0.55, false);
          if (i >= full.length) {
            clearInterval(timer);
            setTimeout(() => {
              el.textContent = full;
              box.style.opacity = '0';
              bumpLayers();
              quill.busy = false;
              setTimeout(() => box.remove(), 280);
            }, 220);
          }
        }, 28);
      } else {
        setTimeout(() => {
          moveCursor(quill, left + Math.min(w - 8, 220), top + h * 0.65, false);
        }, 120);
        setTimeout(() => {
          box.style.opacity = '0';
          bumpLayers();
          quill.busy = false;
          setTimeout(() => box.remove(), 280);
        }, 560);
      }
    }, delayMs);
  };

  const runSectionBuild = (sec) => {
    if (paused) return;
    const headings = [...sec.querySelectorAll(HEADING_SEL)].slice(0, 2);
    headings.forEach((hEl, idx) => buildHeadingWithCaret(hEl, idx * 90));

    const targets = [...sec.querySelectorAll(BLOCK_SEL)].slice(0, 8);
    targets.forEach((item, idx) => dragWireframeBlock(item, idx * 2, idx * 70));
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
        runSectionBuild(sec);
      });
    }, { threshold: 0.08 });
    sections.forEach(s => obs.observe(s));

    // Allow user to replay the live wireframe construction on demand
    replayBtn?.addEventListener('click', () => {
      if (paused) {
        paused = false;
        layer.classList.remove('is-paused');
        if (toggleBtn) { toggleBtn.textContent = 'ON'; toggleBtn.classList.remove('is-off'); }
      }
      builtCount = 0;
      if (counterEl) counterEl.textContent = '0';
      restoreDrafts();
      sections.forEach(s => {
        delete s.dataset.swarmDone;
        obs.observe(s);
        const r = s.getBoundingClientRect();
        if (r.top < window.innerHeight && r.bottom > 0) {
          s.dataset.swarmDone = '1';
          obs.unobserve(s);
          runSectionBuild(s);
        }
      });
    });
  }
}
