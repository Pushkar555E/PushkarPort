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
  let themeTimer = null;
  themeBtn?.addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
    themeBtn.setAttribute('aria-pressed', next === 'light' ? 'true' : 'false');
    try { localStorage.setItem(THEME_KEY, next); } catch {}

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) {
      applyTheme(next);
      return;
    }

    const activeIcon = themeBtn.querySelector(next === 'light' ? '.icon-sun' : '.icon-moon');
    activeIcon?.animate?.(
      [{ transform: 'rotate(-90deg) scale(0.7)' }, { transform: 'rotate(0deg) scale(1)' }],
      { duration: 360, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
    );

    if (typeof document.startViewTransition === 'function') {
      const r = themeBtn.getBoundingClientRect();
      const x = Math.round(r.left + r.width * 0.5);
      const y = Math.round(r.top + r.height * 0.5);
      const endRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
      );
      const vt = document.startViewTransition(() => applyTheme(next));
      vt.ready.then(() => {
        document.documentElement.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${Math.ceil(endRadius)}px at ${x}px ${y}px)`] },
          { duration: 460, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', pseudoElement: '::view-transition-new(root)' }
        );
      }).catch(() => {});
      return;
    }

    clearTimeout(themeTimer);
    document.documentElement.classList.add('theme-transitioning');
    applyTheme(next);
    themeTimer = setTimeout(() => {
      document.documentElement.classList.remove('theme-transitioning');
    }, 420);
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
  if (els.length) {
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
  initSpecularBorders();
  initProjectQuickView();
  initMobileCarousels();
}

export function bindMobileSheetGesture(modal, contentEl, bodyEl, closeFn) {
  if (!modal || !contentEl || contentEl.dataset.sheetBound) return;
  contentEl.dataset.sheetBound = '1';

  if (!contentEl.querySelector('.sheet-drag-handle')) {
    const handle = document.createElement('div');
    handle.className = 'sheet-drag-handle';
    handle.setAttribute('aria-hidden', 'true');
    contentEl.prepend(handle);
  }

  let startY = 0;
  let currentDy = 0;
  let tracking = false;

  contentEl.addEventListener('touchstart', e => {
    if (window.innerWidth > 640 || !modal.classList.contains('active')) return;
    const onHandle = Boolean(e.target.closest('.sheet-drag-handle'));
    const atTop = !bodyEl || bodyEl.scrollTop <= 0;
    if (!onHandle && !atTop) return;
    startY = e.touches[0].clientY;
    currentDy = 0;
    tracking = true;
  }, { passive: true });

  contentEl.addEventListener('touchmove', e => {
    if (!tracking) return;
    const dy = e.touches[0].clientY - startY;
    if (dy > 0 && (!bodyEl || bodyEl.scrollTop <= 0 || e.target.closest('.sheet-drag-handle'))) {
      currentDy = dy;
      contentEl.style.transition = 'none';
      contentEl.style.transform = `translateY(${Math.round(dy)}px)`;
    } else if (dy < -8) {
      tracking = false;
      currentDy = 0;
      contentEl.style.transition = '';
      contentEl.style.transform = '';
    }
  }, { passive: true });

  const endSwipe = () => {
    if (!tracking) return;
    tracking = false;
    contentEl.style.transition = '';
    contentEl.style.transform = '';
    if (currentDy > 80) closeFn();
    currentDy = 0;
  };
  contentEl.addEventListener('touchend', endSwipe, { passive: true });
  contentEl.addEventListener('touchcancel', endSwipe, { passive: true });
}

export function initMobileCarousels() {
  const DOT_COLORS = ['#4285F4', '#EA4335', '#FBBC05', '#34A853'];
  document.querySelectorAll('#work-section .selected-work-grid, .skill-category-grid').forEach(grid => {
    if (grid.dataset.dotsReady) return;
    const cards = [...grid.children];
    if (cards.length < 2) return;
    grid.dataset.dotsReady = '1';

    const dotsWrap = document.createElement('div');
    dotsWrap.className = 'mobile-carousel-dots';
    dotsWrap.setAttribute('aria-label', 'Carousel slide selector');

    const dots = cards.map((card, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `mobile-dot${i === 0 ? ' active' : ''}`;
      btn.style.setProperty('--dot-color', DOT_COLORS[i % DOT_COLORS.length]);
      btn.setAttribute('aria-label', `Show slide ${i + 1} of ${cards.length}`);
      btn.addEventListener('click', () => {
        grid.scrollTo({ left: card.offsetLeft - grid.offsetLeft, behavior: 'smooth' });
      });
      dotsWrap.appendChild(btn);
      return btn;
    });

    grid.after(dotsWrap);

    let tick = false;
    const syncDots = () => {
      tick = false;
      const step = (cards[1]?.offsetLeft - cards[0]?.offsetLeft) || cards[0].offsetWidth || 1;
      const idx = Math.max(0, Math.min(cards.length - 1, Math.round(grid.scrollLeft / step)));
      dots.forEach((d, i) => d.classList.toggle('active', i === idx));
    };

    grid.addEventListener('scroll', () => {
      if (tick) return;
      tick = true;
      requestAnimationFrame(syncDots);
    }, { passive: true });
  });
}

const SPECULAR_SEL = '.work-bento-card, .project-card, .skill-category-card, .pillar-card, .currently-card, .stat, .goal-card, .tl-card, .github-graph-card, .avatar-card, .contact-item, .contact-form';
let specularListenerBound = false;

export function initSpecularBorders() {
  if (window.matchMedia('(prefers-reduced-motion: reduce), (pointer: coarse)').matches) return;

  document.querySelectorAll(SPECULAR_SEL).forEach(card => {
    card.classList.add('specular-card');
  });

  if (specularListenerBound) return;
  specularListenerBound = true;

  let activeCard = null;
  document.addEventListener('pointermove', e => {
    const card = e.target?.closest?.('.specular-card');
    if (!card) {
      if (activeCard) {
        activeCard.style.setProperty('--mx', '-999px');
        activeCard.style.setProperty('--my', '-999px');
        activeCard = null;
      }
      return;
    }
    if (activeCard && activeCard !== card) {
      activeCard.style.setProperty('--mx', '-999px');
      activeCard.style.setProperty('--my', '-999px');
    }
    activeCard = card;
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${Math.round(e.clientX - rect.left)}px`);
    card.style.setProperty('--my', `${Math.round(e.clientY - rect.top)}px`);
  }, { passive: true });
}

const PROJECT_DETAILS = {
  'Career AI': {
    accent: 'var(--g-blue)',
    meta: '01 · TYPESCRIPT / AI · 2026',
    goal: 'Help learners map ambiguous career interests into structured skill paths and role comparisons.',
    architecture: 'Typed modular frontend built in TypeScript with deterministic role-matching filters and static Vercel edge delivery.',
    highlights: [
      'Predictable client-side state transitions for comparing roles and prerequisite skills.',
      'Zero heavy UI framework bloat—fast interactive transitions even on modest devices.',
      'Structured layout hierarchy with responsive card/detail views.'
    ],
    tags: ['TypeScript', 'AI Workflows', 'Role Matching', 'Vercel']
  },
  'Finance Tracker': {
    accent: 'var(--g-green)',
    meta: '02 · JAVASCRIPT / DASHBOARD · 2025',
    goal: 'Track personal cash flow, categorized expenses, and real-time net balance updates without latency.',
    architecture: 'Client-side ledger store computing aggregated totals and category breakdowns dynamically on every transaction.',
    highlights: [
      'Real-time filtering across income and expense categories with instant totals recalculation.',
      'Clean separation between state mutation logic and DOM chart/summary rendering.',
      'Lightweight responsive dashboard deployed on Vercel.'
    ],
    tags: ['JavaScript', 'State Management', 'Dashboard', 'Vercel']
  },
  'Tube': {
    accent: 'var(--g-red)',
    meta: '03 · TYPESCRIPT / MEDIA UI · 2025',
    goal: 'Build a responsive video discovery and playback interface inspired by high-density media grids.',
    architecture: 'Component-driven TypeScript views with adaptive CSS Grid tracks, live query filtering, and watch-view navigation.',
    highlights: [
      'Responsive multi-breakpoint grid that preserves clean thumbnail aspect ratios.',
      'Instant search filtering and cleanly isolated playback/sidebar states.',
      'Type-checked component props and static Vercel hosting.'
    ],
    tags: ['TypeScript', 'Media UI', 'CSS Grid', 'Vercel']
  },
  'Growth Marketing Project': {
    accent: 'var(--g-yellow)',
    meta: '04 · JAVASCRIPT / BRAND UI · 2025',
    goal: 'Deliver a high-conversion responsive storefront explaining digital service packages with clarity.',
    architecture: 'Modular vanilla JavaScript sections, accessible navigation, and zero-runtime-bloat static packaging.',
    highlights: [
      'Modular section architecture keeping typography hierarchy sharp across mobile and desktop.',
      'Fast first paint with lightweight vanilla JS interaction handlers.',
      'Production deployment configured for clean routing on Vercel.'
    ],
    tags: ['JavaScript', 'Responsive UI', 'Modular CSS', 'Vercel']
  },
  'Pushkar Biswas Portfolio': {
    accent: 'var(--g-blue)',
    meta: '04 · VITE / MULTI-PAGE · 2026',
    goal: 'Showcase engineering depth with Google 4-color discipline, Figma wireframe swarm choreography, and dark/light parity.',
    architecture: 'Multi-page Rollup/Vite build sharing one modular design-token stylesheet, shared UI injector, and zero external runtime frameworks.',
    highlights: [
      '60fps compositor-driven 16-cursor Figma build replay with mobile & reduced-motion safeguards.',
      'Pre-paint dark/light theme sync across all 8 HTML routes and keyboard-accessible modals.',
      'Automated GitHub Actions CI verifying clean npm/Vite builds on every push.'
    ],
    tags: ['Vite', 'Vanilla ES Modules', 'JSON-LD SEO', 'GitHub Actions']
  },
  'Weather Prototype': {
    accent: 'var(--g-blue)',
    meta: '06 · JAVASCRIPT / REST API · 2025',
    goal: 'Surface live city weather conditions and multi-metric forecasts cleanly from meteorological APIs.',
    architecture: 'Async fetch pipeline with defensive error states, city lookup normalization, and dynamic condition mapping.',
    highlights: [
      'Graceful loading and invalid-city error handling around live REST responses.',
      'Dynamic visual indicators driven by API condition codes.',
      'Clean responsive layout deployed on Vercel.'
    ],
    tags: ['JavaScript', 'REST API', 'Async UI', 'Vercel']
  },
  'Movie App': {
    accent: 'var(--g-red)',
    meta: '07 · JAVASCRIPT / FETCH API · 2025',
    goal: 'Create a fast film-browsing interface with instant search and responsive poster detail exploration.',
    architecture: 'Fetch-backed search controller paired with defensive empty/error states and modular card templates.',
    highlights: [
      'Responsive poster grid scaling seamlessly from mobile to wide viewports.',
      'Search query handling with clear feedback when results are empty.',
      'Clean dark-themed media hierarchy matching cinema posters.'
    ],
    tags: ['JavaScript', 'Fetch API', 'Media Grid', 'Vercel']
  },
  'Sike': {
    accent: 'var(--g-yellow)',
    meta: '08 · JAVASCRIPT / CSS GRID · 2025',
    goal: 'Experiment with editorial CSS Grid rhythm, interactive DOM micro-states, and fast static layout shifts.',
    architecture: 'Pure HTML/CSS/JavaScript layout composition tuned for zero framework overhead.',
    highlights: [
      'Deliberate CSS Grid proportions and lightweight transition choreography.',
      'Clean separation of layout styles and interactive DOM handlers.',
      'Live static Vercel deployment.'
    ],
    tags: ['JavaScript', 'CSS Grid', 'DOM Transitions', 'Vercel']
  },
  'Nextgen Speed Test': {
    accent: 'var(--g-green)',
    meta: '09 · JAVASCRIPT / NETWORK UTILITY · 2025',
    goal: 'Measure browser latency, download throughput, and stability heuristics directly from client timing.',
    architecture: 'Client-side request timing utility sampling fetch round-trips and throughput deltas without backend lock-in.',
    highlights: [
      'High-resolution performance timing sampling to estimate round-trip latency.',
      'Clear metric readouts designed for readability across connection tiers.',
      'Open-source JavaScript repository on GitHub.'
    ],
    tags: ['JavaScript', 'Performance API', 'Network Diagnostics', 'GitHub']
  }
};

let projectModalReady = false;

export function initProjectQuickView() {
  const cards = document.querySelectorAll('.work-bento-card, .project-card');
  if (!cards.length) return;

  let modal = document.getElementById('projectQuickModal');
  if (!modal && !projectModalReady) {
    projectModalReady = true;
    modal = document.createElement('div');
    modal.id = 'projectQuickModal';
    modal.className = 'blog-modal';
    modal.setAttribute('aria-hidden', 'true');
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.innerHTML = `
      <div class="blog-modal-backdrop" id="projModalBg"></div>
      <div class="blog-modal-content" id="projModalContent">
        <button type="button" class="blog-modal-close" id="projModalClose" aria-label="Close project details">&times;</button>
        <div class="blog-modal-body" id="projModalBody"></div>
      </div>
    `;
    document.body.appendChild(modal);

    const closeBtn = document.getElementById('projModalClose');
    const bg = document.getElementById('projModalBg');
    let lastFocusEl = null;

    const closeModal = () => {
      modal.classList.remove('active');
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      lastFocusEl?.focus?.();
    };

    modal._openProject = (data, triggerEl) => {
      lastFocusEl = triggerEl || document.activeElement;
      const body = document.getElementById('projModalBody');
      const contentBox = document.getElementById('projModalContent');
      if (!body || !contentBox) return;

      contentBox.style.borderTop = `3px solid ${data.accent}`;
      contentBox.style.setProperty('--proj-accent', data.accent);

      const tagsHTML = data.tags.map(t => `<span class="ptag">${t}</span>`).join('');
      const highlightsHTML = data.highlights.map(h => `<li>${h}</li>`).join('');
      const demoBtn = data.demoUrl
        ? `<a href="${data.demoUrl}" target="_blank" rel="noopener noreferrer" class="plink plink-primary">Open Live Demo ↗</a>`
        : '';
      const repoBtn = data.repoUrl
        ? `<a href="${data.repoUrl}" target="_blank" rel="noopener noreferrer" class="plink plink-ghost">GitHub Repository ↗</a>`
        : '';

      body.innerHTML = `
        <div class="proj-modal-banner"><img src="${data.imgSrc}" alt="${data.imgAlt}" /></div>
        <div class="blog-article-meta" style="color: ${data.accent}">${data.meta}</div>
        <h3 class="blog-article-title" style="margin-bottom: 0.75rem">${data.title}</h3>
        <p style="font-size: 0.96rem; color: var(--text-muted); line-height: 1.65; margin-bottom: 0.5rem">${data.summary}</p>
        <div class="proj-modal-grid">
          <div class="proj-modal-box">
            <div class="proj-modal-kicker" style="color: ${data.accent}">Problem &amp; Goal</div>
            <p>${data.goal}</p>
          </div>
          <div class="proj-modal-box">
            <div class="proj-modal-kicker" style="color: ${data.accent}">Architecture</div>
            <p>${data.architecture}</p>
          </div>
        </div>
        <div class="proj-modal-kicker" style="color: var(--text-dim)">Key Engineering Notes</div>
        <ul class="proj-modal-list">${highlightsHTML}</ul>
        <div class="project-tags" style="margin-bottom: 0">${tagsHTML}</div>
        <div class="proj-modal-actions">${demoBtn}${repoBtn}</div>
      `;
      body.scrollTop = 0;
      modal.classList.add('active');
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      closeBtn?.focus();
    };

    closeBtn?.addEventListener('click', closeModal);
    bg?.addEventListener('click', closeModal);
    bindMobileSheetGesture(modal, document.getElementById('projModalContent'), document.getElementById('projModalBody'), closeModal);
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && modal.classList.contains('active')) closeModal();
    });
  }

  cards.forEach(card => {
    if (card.dataset.qvBound) return;
    card.dataset.qvBound = '1';

    const title = card.querySelector('.work-bento-title, .project-title')?.textContent?.trim() || 'Project';
    const summary = card.querySelector('.work-bento-desc, .project-summary')?.textContent?.trim() || '';
    const img = card.querySelector('img');
    const linksWrap = card.querySelector('.work-bento-links, .project-links');
    const demoUrl = card.querySelector('a.plink-primary')?.href || '';
    const repoUrl = [...card.querySelectorAll('a')].find(a => a !== card.querySelector('a.plink-primary'))?.href || '';
    const domMeta = card.querySelector('.work-bento-meta')?.textContent?.replace(/\s+/g, ' ')?.trim() || 'PROJECT';
    const domTags = [...card.querySelectorAll('.ptag')].map(t => t.textContent.trim());
    const preset = PROJECT_DETAILS[title] || {};

    const payload = {
      title,
      summary,
      imgSrc: img?.getAttribute('src') || '',
      imgAlt: img?.getAttribute('alt') || `${title} preview`,
      demoUrl,
      repoUrl,
      accent: preset.accent || card.style.getPropertyValue('--card-accent') || 'var(--g-blue)',
      meta: preset.meta || domMeta,
      goal: preset.goal || summary,
      architecture: preset.architecture || 'Responsive HTML/CSS/JavaScript web application deployed with clean asset separation.',
      highlights: preset.highlights || ['Clean responsive component structure.', 'Fast static delivery on Vercel.', 'Public repository on GitHub.'],
      tags: preset.tags || (domTags.length ? domTags : ['JavaScript', 'Vercel'])
    };

    let quickBtn = null;
    if (linksWrap && !linksWrap.querySelector('.plink-quick')) {
      quickBtn = document.createElement('button');
      quickBtn.type = 'button';
      quickBtn.className = 'plink plink-ghost plink-quick';
      quickBtn.textContent = 'Details';
      quickBtn.setAttribute('aria-label', `Inspect architecture details for ${title}`);
      linksWrap.appendChild(quickBtn);
      quickBtn.addEventListener('click', e => {
        e.stopPropagation();
        modal?._openProject?.(payload, quickBtn);
      });
    }

    card.addEventListener('click', e => {
      if (e.target.closest('a, button')) return;
      modal?._openProject?.(payload, quickBtn || card);
    });
  });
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
