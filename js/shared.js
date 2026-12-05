/* =====================================================================
   SHARED NAV + THEME SWITCHER + FOOTER + 16-CURSOR GOOGLE SWARM ENGINE
   ===================================================================== */

const THEME_KEY = 'pushkar-theme';
const applyTheme = (theme) => {
  const next = theme === 'light' ? 'light' : 'dark';
  document.documentElement.dataset.theme = next;
  return next;
};
applyTheme(localStorage.getItem(THEME_KEY) || 'dark');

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
      <div class="nav-controls">
        <button type="button" class="theme-toggle" id="themeToggle" aria-label="Switch light and dark theme" aria-pressed="${document.documentElement.dataset.theme === 'light' ? 'true' : 'false'}" title="Switch light / dark theme">
          <svg class="icon-moon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
          <svg class="icon-sun" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>
        </button>
        <button class="hamburger" id="hamburger" aria-label="Toggle navigation menu" aria-expanded="false" aria-controls="mobileMenu">
          <span></span><span></span><span></span>
        </button>
      </div>
    </div>
    <div class="mobile-menu" id="mobileMenu">
      <ul>
        ${linksHTML}
      </ul>
    </div>
  `;

  const mainTarget = document.querySelector('main, .page-wrap');
  if (mainTarget && !mainTarget.id) mainTarget.id = 'main-content';
  const skip = document.createElement('a');
  skip.className = 'skip-link';
  skip.href = `#${mainTarget?.id || 'main-content'}`;
  skip.textContent = 'Skip to content';

  document.body.prepend(nav);
  document.body.prepend(skip);

  const themeBtn = document.getElementById('themeToggle');
  themeBtn?.addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
    applyTheme(next);
    themeBtn.setAttribute('aria-pressed', next === 'light' ? 'true' : 'false');
    try { localStorage.setItem(THEME_KEY, next); } catch {}
  });

  const ham = document.getElementById('hamburger');
  const mob = document.getElementById('mobileMenu');
  const setMenuOpen = (open) => {
    ham?.classList.toggle('open', open);
    mob?.classList.toggle('open', open);
    ham?.setAttribute('aria-expanded', open ? 'true' : 'false');
  };
  ham?.addEventListener('click', () => setMenuOpen(!ham.classList.contains('open')));
  mob?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenuOpen(false)));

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
  const mobileMq = window.matchMedia('(max-width: 768px)');
  const isBlockedEnv = window.matchMedia('(prefers-reduced-motion: reduce), (max-width: 768px), (pointer: coarse)').matches;
  if (isBlockedEnv) return;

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

  const activeAgents = AGENTS;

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
    const ix = cx + Math.cos(angle) * 175;
    const iy = cy + Math.sin(angle) * 105;
    el.style.transform = `translate3d(${Math.round(ix)}px, ${Math.round(iy)}px, 0)`;
    layer.appendChild(el);
    return { el, agent, busy: false, x: ix, y: iy };
  });

  const BLOCK_SEL = '.currently-card, .stat, .sidebar-specs, .editorial-lead, .pillar-card, .work-bento-card, .timeline-row, .callout-quote-card, .skill-category-card, .github-graph-card, .constellation-stage, .project-card, .tl-card, .goal-card, .avatar-card, .contact-item, .contact-form, .glass-card';
  const HEADING_SEL = '.hero-name, .page-hero-title, .editorial-h2, .section-title, .callout-quote-text';

  const sections = [...document.querySelectorAll('[data-agent-step]')];
  const uniqueBlocks = [];
  const seenBlocks = new Set();
  const uniqueHeadings = [];
  const seenHeadings = new Set();

  sections.forEach(sec => {
    sec.querySelectorAll('.fade-in').forEach(f => f.classList.remove('fade-in'));
    sec.querySelectorAll(BLOCK_SEL).forEach(el => {
      if (seenBlocks.has(el)) return;
      // Avoid nested block collisions (e.g. only pick leaf/card level unless distinct)
      seenBlocks.add(el);
      el.classList.add('canvas-unbuilt');
      uniqueBlocks.push(el);
    });
    sec.querySelectorAll(HEADING_SEL).forEach(el => {
      if (seenHeadings.has(el)) return;
      seenHeadings.add(el);
      el.classList.add('canvas-text-pending');
      uniqueHeadings.push(el);
    });
  });

  const totalLayers = Math.max(1, uniqueBlocks.length + uniqueHeadings.length);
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
  let bottomTriggered = false;
  let bottomTimer = null;
  let hideTimer = null;

  const moveCursor = (c, x, y, flocking = false) => {
    c.x = x;
    c.y = y;
    c.el.classList.toggle('is-flocking', flocking);
    c.el.style.transform = `translate3d(${Math.round(x)}px, ${Math.round(y)}px, 0)`;
  };

  const materializeElement = (el) => {
    if (el.classList.contains('canvas-unbuilt') || el.classList.contains('canvas-drafting')) {
      el.classList.remove('canvas-unbuilt', 'canvas-drafting');
      el.classList.add('canvas-built');
      bumpLayers();
    }
    if (el.classList.contains('canvas-text-pending')) {
      el.classList.remove('canvas-text-pending');
      bumpLayers();
    }
    if (el.dataset.origText) {
      el.textContent = el.dataset.origText;
    }
  };

  const snapSectionImmediate = (sec) => {
    sec.dataset.swarmDone = '1';
    sec.querySelectorAll('.canvas-unbuilt, .canvas-drafting, .canvas-text-pending').forEach(materializeElement);
  };

  const restoreAll = () => {
    sections.forEach(snapSectionImmediate);
    layer.querySelectorAll('.swarm-drag-box').forEach(b => b.remove());
  };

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
        ? vw * (0.04 + Math.random() * 0.28)
        : vw * (0.64 + Math.random() * 0.28);
      const ty = sy + vh * (0.14 + Math.random() * 0.72);
      moveCursor(c, tx, ty, true);
    });
  };

  const setSwarmActive = (active, { fade = false } = {}) => {
    clearTimeout(bottomTimer);
    clearTimeout(hideTimer);
    paused = !active;
    if (!active) {
      if (toggleBtn) { toggleBtn.textContent = 'OFF'; toggleBtn.classList.add('is-off'); }
      restoreAll();
      cursors.forEach(c => { c.busy = false; });
      if (fade) {
        layer.classList.add('is-fading');
        hideTimer = setTimeout(() => {
          if (paused) layer.classList.add('is-paused');
        }, 460);
      } else {
        layer.classList.remove('is-fading');
        layer.classList.add('is-paused');
      }
    } else {
      layer.classList.remove('is-paused', 'is-fading');
      if (toggleBtn) { toggleBtn.textContent = 'ON'; toggleBtn.classList.remove('is-off'); }
      flockAroundViewport();
    }
  };

  toggleBtn?.addEventListener('click', () => {
    setSwarmActive(paused);
  });

  mobileMq.addEventListener?.('change', e => {
    if (e.matches) {
      setSwarmActive(false);
      hud.style.display = 'none';
    } else {
      hud.style.display = '';
    }
  });

  setTimeout(flockAroundViewport, 420);
  setInterval(flockAroundViewport, 2110);

  let scrollTimer = null;
  window.addEventListener('scroll', () => {
    if (paused) return;
    // Catch-up: any section scrolled past above viewport completes immediately
    sections.forEach(sec => {
      if (sec.dataset.swarmDone) return;
      if (sec.getBoundingClientRect().bottom < -60) snapSectionImmediate(sec);
    });

    // Auto-dismiss cursors once user scrolls to the bottom of the page
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    if (maxScroll > 30 && window.scrollY > 30 && window.scrollY >= maxScroll - 48) {
      if (!bottomTriggered) {
        bottomTriggered = true;
        clearTimeout(bottomTimer);
        bottomTimer = setTimeout(() => {
          if (!paused) setSwarmActive(false, { fade: true });
        }, 1000);
      }
    } else if (window.scrollY < maxScroll - 180) {
      bottomTriggered = false;
    }

    clearTimeout(scrollTimer);
    scrollTimer = setTimeout(flockAroundViewport, 165);
  }, { passive: true });

  const pickCursor = (preferredIdx, matcher) => {
    const idleMatch = cursors.find(c => !c.busy && (!matcher || matcher(c)));
    if (idleMatch) return idleMatch;
    return cursors[preferredIdx % cursors.length];
  };

  const buildLabel = (el) => {
    const tag = el.tagName.toLowerCase();
    const cls = [...el.classList].find(c => !['reveal', 'reveal-left', 'visible', 'fade-in', 'canvas-unbuilt', 'canvas-drafting', 'canvas-built', 'glass-card'].includes(c));
    return cls ? `${tag}.${cls}` : `${tag}.glass-card`;
  };

  const HANDLES_HTML = `
    <span class="swarm-handle tl"></span><span class="swarm-handle tc"></span><span class="swarm-handle tr"></span>
    <span class="swarm-handle rc"></span><span class="swarm-handle br"></span><span class="swarm-handle bc"></span>
    <span class="swarm-handle bl"></span><span class="swarm-handle lc"></span>
  `;

  // Figma-style wireframe drag -> live WxH resize -> real UI card materialization
  const dragWireframeBlock = (item, cursorIdx, delayMs) => {
    setTimeout(() => {
      if (paused) { materializeElement(item); return; }

      const rect = item.getBoundingClientRect();
      if (rect.width < 20 || rect.height < 16) {
        materializeElement(item);
        return;
      }

      const lead = pickCursor(cursorIdx);
      const helper = pickCursor(cursorIdx + 2, c => c !== lead);
      lead.busy = true;
      helper.busy = true;

      item.classList.add('canvas-drafting');

      const left = Math.round(rect.left + window.scrollX);
      const top = Math.round(rect.top + window.scrollY);
      const w = Math.round(rect.width);
      const h = Math.round(rect.height);

      // Step 1: Cursors arrive on the top-left of the ghost wireframe slot
      moveCursor(lead, left - 2, top - 2, false);
      moveCursor(helper, left + Math.min(w, 48), top - 2, false);

      setTimeout(() => {
        if (paused) {
          materializeElement(item);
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
          <span class="swarm-box-dims">14 × 14</span>
          ${HANDLES_HTML}
        `;
        layer.appendChild(box);
        const dimsEl = box.querySelector('.swarm-box-dims');

        // Animate dimension counter up as the bounding box expands
        let step = 0;
        const dimTicker = setInterval(() => {
          step++;
          const p = Math.min(1, step / 7);
          if (dimsEl) dimsEl.textContent = `${Math.max(14, Math.round(w * p))} × ${Math.max(14, Math.round(h * p))}`;
          if (p >= 1) clearInterval(dimTicker);
        }, 47);

        // Step 2: Expand wireframe box + drag bottom-right resize handle
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            box.style.width = `${w}px`;
            box.style.height = `${h}px`;
            moveCursor(lead, left + w - 4, top + h - 4, false);
            moveCursor(helper, left + w - 4, top - 2, false);
          });
        });

        // Step 3: Materialize the REAL card right as cursor completes drag
        setTimeout(() => {
          clearInterval(dimTicker);
          if (dimsEl) dimsEl.textContent = `${w} × ${h}`;
          materializeElement(item);

          // Flash a quick yellow QUILL typing caret on the card's title if plain text
          const cardTitle = item.querySelector('.work-bento-title, .pillar-title, .tl-row-title, h3');
          if (cardTitle && cardTitle.children.length === 0) {
            const caret = document.createElement('span');
            caret.className = 'canvas-caret';
            cardTitle.appendChild(caret);
            setTimeout(() => caret.remove(), 290);
          }

          setTimeout(() => {
            box.style.opacity = '0';
            lead.busy = false;
            helper.busy = false;
            setTimeout(() => box.remove(), 300);
          }, 245);
        }, 400);
      }, 170);
    }, delayMs);
  };

  // QUILL agent types/sweeps headings with a glowing caret inside a Figma text frame
  const buildHeadingWithCaret = (el, delayMs) => {
    setTimeout(() => {
      if (paused) { materializeElement(el); return; }

      el.classList.remove('canvas-text-pending');
      const rect = el.getBoundingClientRect();
      if (rect.width < 20 || rect.height < 12) {
        bumpLayers();
        return;
      }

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
        let i = Math.max(1, Math.floor(full.length * 0.15));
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
        }, 31);
      } else {
        setTimeout(() => {
          moveCursor(quill, left + Math.min(w - 8, 220), top + h * 0.65, false);
        }, 135);
        setTimeout(() => {
          box.style.opacity = '0';
          bumpLayers();
          quill.busy = false;
          setTimeout(() => box.remove(), 280);
        }, 555);
      }
    }, delayMs);
  };

  const runSectionBuild = (sec) => {
    if (paused) { snapSectionImmediate(sec); return; }

    // Ensure reveal wrappers are visible so children inside card containers can appear cleanly on materialize
    sec.querySelectorAll('.reveal, .reveal-left').forEach(r => r.classList.add('visible'));

    const headings = [...sec.querySelectorAll(HEADING_SEL)].filter(el => el.closest('[data-agent-step]') === sec);
    headings.forEach((hEl, idx) => buildHeadingWithCaret(hEl, 45 + idx * 122));

    const targets = [...sec.querySelectorAll(BLOCK_SEL)].filter(el => el.closest('[data-agent-step]') === sec);
    targets.forEach((item, idx) => dragWireframeBlock(item, idx * 2, 90 + idx * 155));
  };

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
    }, { threshold: 0.04 });
    sections.forEach(s => obs.observe(s));

    // Allow user to reset all layers into unbuilt blueprint state and watch them get rebuilt live
    replayBtn?.addEventListener('click', () => {
      bottomTriggered = false;
      if (paused) setSwarmActive(true);
      builtCount = 0;
      if (counterEl) counterEl.textContent = '0';
      layer.querySelectorAll('.swarm-drag-box').forEach(b => b.remove());

      uniqueBlocks.forEach(el => {
        el.classList.remove('canvas-built', 'canvas-drafting');
        el.classList.add('canvas-unbuilt');
      });
      uniqueHeadings.forEach(el => {
        if (el.dataset.origText) el.textContent = el.dataset.origText;
        el.classList.add('canvas-text-pending');
      });

      sections.forEach(s => {
        delete s.dataset.swarmDone;
        const r = s.getBoundingClientRect();
        if (r.top < window.innerHeight && r.bottom > 0) {
          s.dataset.swarmDone = '1';
          runSectionBuild(s);
        } else {
          obs.observe(s);
        }
      });
    });
  }
}
