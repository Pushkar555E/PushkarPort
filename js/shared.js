import { motion } from './motion.js';
import { mountTools } from './tools.js';
export const PROFILE_LINKS = {
  linkedin: 'https://www.linkedin.com/in/pushkar-biswas-4246b42b2',
  github: 'https://github.com/Pushkar555E',
};
const reduce = motion;

const sections = [
  ['home', 'Home'],
  ['lab', 'Build lab'],
  ['projects', 'Projects'],
  ['journey', 'Experience'],
  ['about', 'About'],
  ['contact', 'Contact'],
];
const extra = [
  ['workspace', 'Developer OS'], ['recruiter','Recruiter'],
  ['skills', 'Skills'],
  ['blog', 'Blog'],
  ['journey', 'Experience'],
];
const pathFor = (key) => (key === 'home' ? '/' : '/pages/' + key + '.html');
const link = ([key, label], active) =>
  `<a href="${pathFor(key)}" ${active === key ? 'aria-current="page"' : ''}>${label}</a>`;
const resume =
  '<a class="resume" href="/Pushkar-Biswas.pdf" download>Résumé <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5"/></svg></a>';
export function injectNav(active) {
  const email = import.meta.env.VITE_CONTACT_EMAIL?.trim();
  if (email) document.querySelectorAll('[data-email]').forEach(link => {
    link.href = 'mailto:' + email;
    link.textContent = email;
  });
  const header = document.createElement('header');
  header.className = 'mast';
  header.innerHTML = `<a class="jump" href="#main-content">Skip to content</a>
    <div class="shell mast-row">
      <a class="signature" href="/"><img width="36" height="36" src="/mark.svg" alt="">Pushkar<span>Biswas</span></a>
      <nav id="primary" aria-label="Main">${sections.map((s) => link(s, active)).join('')}</nav>
      <div class="utilities">
        <button class="scheme" aria-label="Switch color theme">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.65" aria-hidden="true">
            <g class="sun"><circle cx="12" cy="12" r="4"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2.3 2.3M17.7 17.7 20 20M4 20l2.3-2.3M17.7 6.3 20 4"/></g>
            <path class="moon" d="M20.8 14A9 9 0 0110 3a9.2 9.2 0 1010.8 11Z"/>
          </svg>
        </button>${resume}
        <button class="menu-trigger" aria-label="Navigation menu" aria-expanded="false" aria-controls="primary"><span></span><span></span></button>
      </div>
    </div>`;
  document.body.prepend(header);
  mountTools(header);
  const menu = header.querySelector('.menu-trigger');
  function expand(value) {
    header.classList.toggle('expanded', value);
    menu.setAttribute('aria-expanded', String(value));
  }
  menu.onclick = () => expand(!header.classList.contains('expanded'));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && header.classList.contains('expanded')) {
      expand(false);
      menu.focus();
    }
  });
  for (const event of ['click', 'focusin'])
    document.addEventListener(event, (e) => {
      if (!header.contains(e.target) || (e.target.closest('#primary a') && event === 'click')) expand(false);
    });
  const root = document.documentElement;
  header.querySelector('.scheme').onclick = (e) => {
    const toggle = () => {
      const next = root.dataset.theme === 'light' ? 'dark' : 'light';
      root.dataset.theme = next;
      try {
        localStorage.setItem('pushkar-theme', next);
      } catch {}
    };
    if (reduce.matches || !document.startViewTransition) return toggle();
    root.style.setProperty('--origin', e.clientX + 'px ' + e.clientY + 'px');
    const transition = document.startViewTransition(toggle);
    transition.ready.catch(() => {});
    transition.finished.catch(() => {}).finally(() => root.style.removeProperty('--origin'));
  };
}
export function injectFooter() {
  const footer = document.createElement('footer');
  footer.className = 'end';
  footer.innerHTML = `<div class="shell"><strong>© ${new Date().getFullYear()} Pushkar Biswas</strong>
    <nav aria-label="More pages">${[...extra, ['projects', 'Projects'], ['contact', 'Contact']].map((s) => link(s)).join('')}</nav>
    ${resume}</div>`;
  document.body.append(footer);
}
export function injectScrollProgress() {
  const el = document.createElement('div');
  el.className = 'read-progress';
  document.body.prepend(el);
}
export function initReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const { target, isIntersecting } of entries)
        if (isIntersecting) {
          target.classList.add('visible');
          observer.unobserve(target);
        }
    },
    { rootMargin: '0px 0px 45px' },
  );
  document.querySelectorAll('.reveal,.reveal-left,.tl-item,.study').forEach((el) => {
    if (reduce.matches) el.classList.add('visible');
    else observer.observe(el);
  });
  initSpecularBorders();
  initProjectQuickView();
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

  contentEl.addEventListener(
    'touchstart',
    (e) => {
      if (window.innerWidth > 640 || !modal.classList.contains('active')) return;
      const onHandle = Boolean(e.target.closest('.sheet-drag-handle'));
      const atTop = !bodyEl || bodyEl.scrollTop <= 0;
      if (!onHandle && !atTop) return;
      startY = e.touches[0].clientY;
      currentDy = 0;
      tracking = true;
    },
    { passive: true },
  );

  contentEl.addEventListener(
    'touchmove',
    (e) => {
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
    },
    { passive: true },
  );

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

const SPECULAR_SEL =
  '.study, .project-card, .skill-category-card, .pillar-card, .currently-card, .stat, .goal-card, .tl-card, .github-graph-card, .avatar-card, .contact-item, .contact-form';
let specularListenerBound = false;

export function initSpecularBorders() {
  if (window.matchMedia('(prefers-reduced-motion: reduce), (pointer: coarse)').matches) return;

  document.querySelectorAll(SPECULAR_SEL).forEach((card) => {
    card.classList.add('specular-card');
  });

  if (specularListenerBound) return;
  specularListenerBound = true;

  let activeCard = null;
  document.addEventListener(
    'pointermove',
    (e) => {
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
    },
    { passive: true },
  );
}

const PROJECT_DETAILS = {
  Aspira: {
    accent: 'var(--g-red)',
    meta: 'FEATURED · LOCAL-FIRST PLANNER',
    flow: ['Find overlap', 'Keep fixed event', 'Preview move', 'Confirm'],
    goal: 'Resolve a scheduling conflict without losing a study session or moving a fixed event.',
    architecture: 'A React and TypeScript planner with local workspace storage in IndexedDB.',
    highlights: ['Review a proposed time before saving it.', 'Undo the most recent change in a workspace, even after reloading.', 'Export a backup to move tasks between devices.'],
    tags: ['React', 'TypeScript', 'IndexedDB'],
  },
  'Career AI': {
    accent: 'var(--g-blue)',
    meta: '01 · TYPESCRIPT / AI · 2026',
    flow: ['Interests', 'Role filters', 'Skill gaps', 'Study plan'],
    goal: 'Help learners map ambiguous career interests into structured skill paths and role comparisons.',
    architecture:
      'Typed modular frontend built in TypeScript with deterministic role-matching filters and static Vercel edge delivery.',
    highlights: [
      'Predictable client-side state transitions for comparing roles and prerequisite skills.',
      'The skill list and role comparison share the same data, so changing a selection keeps both views consistent.',
      'Structured layout hierarchy with responsive card/detail views.',
    ],
    tags: ['TypeScript', 'AI Workflows', 'Role Matching', 'Vercel'],
  },
  'Finance Tracker': {
    accent: 'var(--g-green)',
    meta: '02 · JAVASCRIPT / DASHBOARD · 2025',
    flow: ['Transactions', 'Categories', 'Totals', 'Dashboard'],
    goal: 'Track personal cash flow, categorized expenses, and real-time net balance updates without latency.',
    architecture:
      'Client-side ledger store computing aggregated totals and category breakdowns dynamically on every transaction.',
    highlights: [
      'Real-time filtering across income and expense categories with instant totals recalculation.',
      'Clean separation between state mutation logic and DOM chart/summary rendering.',
      'Lightweight responsive dashboard deployed on Vercel.',
    ],
    tags: ['JavaScript', 'State Management', 'Dashboard', 'Vercel'],
  },
  Tube: {
    accent: 'var(--g-red)',
    meta: '03 · TYPESCRIPT / MEDIA UI · 2025',
    goal: 'Build a responsive video discovery and playback interface inspired by high-density media grids.',
    architecture:
      'Component-driven TypeScript views with adaptive CSS Grid tracks, live query filtering, and watch-view navigation.',
    highlights: [
      'Responsive multi-breakpoint grid that preserves clean thumbnail aspect ratios.',
      'Instant search filtering and cleanly isolated playback/sidebar states.',
      'Type-checked component props and static Vercel hosting.',
    ],
    tags: ['TypeScript', 'Media UI', 'CSS Grid', 'Vercel'],
  },
  'Growth Marketing Project': {
    accent: 'var(--g-yellow)',
    meta: '04 · JAVASCRIPT / BRAND UI · 2025',
    goal: 'Deliver a high-conversion responsive storefront explaining digital service packages with clarity.',
    architecture:
      'Modular vanilla JavaScript sections, accessible navigation, and zero-runtime-bloat static packaging.',
    highlights: [
      'Modular section architecture keeping typography hierarchy sharp across mobile and desktop.',
      'Fast first paint with lightweight vanilla JS interaction handlers.',
      'Production deployment configured for clean routing on Vercel.',
    ],
    tags: ['JavaScript', 'Responsive UI', 'Modular CSS', 'Vercel'],
  },
  'Pushkar Biswas Portfolio': {
    accent: 'var(--g-blue)',
    meta: '04 · VITE / MULTI-PAGE · 2026',
    goal: 'Present live software, engineering notes and case studies in a single portfolio.',
    architecture:
      'Multi-page Rollup/Vite build sharing one modular design-token stylesheet, shared UI injector, and zero external runtime frameworks.',
    highlights: [
      'A replayable build animation with a working chart and keyboard terminal.',
      'Pre-paint dark/light theme sync across all 8 HTML routes and keyboard-accessible modals.',
      'Automated GitHub Actions CI verifying clean npm/Vite builds on every push.',
    ],
    tags: ['Vite', 'Vanilla ES Modules', 'JSON-LD SEO', 'GitHub Actions'],
  },
  'Weather Prototype': {
    accent: 'var(--g-blue)',
    meta: '06 · JAVASCRIPT / REST API · 2025',
    goal: 'Surface live city weather conditions and multi-metric forecasts cleanly from meteorological APIs.',
    architecture:
      'Async fetch pipeline with defensive error states, city lookup normalization, and dynamic condition mapping.',
    highlights: [
      'Graceful loading and invalid-city error handling around live REST responses.',
      'Dynamic visual indicators driven by API condition codes.',
      'Clean responsive layout deployed on Vercel.',
    ],
    tags: ['JavaScript', 'REST API', 'Async UI', 'Vercel'],
  },
  'Movie App': {
    accent: 'var(--g-red)',
    meta: '07 · JAVASCRIPT / FETCH API · 2025',
    goal: 'Create a fast film-browsing interface with instant search and responsive poster detail exploration.',
    architecture:
      'Fetch-backed search controller paired with defensive empty/error states and modular card templates.',
    highlights: [
      'Responsive poster grid scaling seamlessly from mobile to wide viewports.',
      'Search query handling with clear feedback when results are empty.',
      'Clean dark-themed media hierarchy matching cinema posters.',
    ],
    tags: ['JavaScript', 'Fetch API', 'Media Grid', 'Vercel'],
  },
  Sike: {
    accent: 'var(--g-yellow)',
    meta: '08 · JAVASCRIPT / CSS GRID · 2025',
    goal: 'Experiment with editorial CSS Grid rhythm, interactive DOM micro-states, and fast static layout shifts.',
    architecture: 'Pure HTML/CSS/JavaScript layout composition tuned for zero framework overhead.',
    highlights: [
      'Deliberate CSS Grid proportions and lightweight transition choreography.',
      'Clean separation of layout styles and interactive DOM handlers.',
      'Live static Vercel deployment.',
    ],
    tags: ['JavaScript', 'CSS Grid', 'DOM Transitions', 'Vercel'],
  },
  'Nextgen Speed Test': {
    accent: 'var(--g-green)',
    meta: '09 · JAVASCRIPT / NETWORK UTILITY · 2025',
    goal: 'Measure browser latency, download throughput, and stability heuristics directly from client timing.',
    architecture:
      'Client-side request timing utility sampling fetch round-trips and throughput deltas without backend lock-in.',
    highlights: [
      'High-resolution performance timing sampling to estimate round-trip latency.',
      'Clear metric readouts designed for readability across connection tiers.',
      'Open-source JavaScript repository on GitHub.',
    ],
    tags: ['JavaScript', 'Performance API', 'Network Diagnostics', 'GitHub'],
  },
};

let projectModalReady = false;

export function initProjectQuickView() {
  const cards = document.querySelectorAll('.study, .project-card');
  if (!cards.length) return;

  let modal = document.getElementById('projectQuickModal');
  if (!modal && !projectModalReady) {
    projectModalReady = true;
    modal = document.createElement('div');
    modal.id = 'projectQuickModal';
    modal.className = 'blog-modal';
    modal.setAttribute('aria-hidden', 'true');
    modal.inert = true;
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-label', 'Project case study');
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
      modal.inert = true;
      modal.classList.remove('active');
      document.querySelectorAll('main,.mast,.end').forEach((el) => (el.inert = false));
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

      const tagsHTML = data.tags.map((t) => `<span class="ptag">${t}</span>`).join('');
      const highlightsHTML = data.highlights.map((h) => `<li>${h}</li>`).join('');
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
        ${data.flow ? '<ol class="flow" aria-label="Application flow">' + data.flow.map((step) => '<li>' + step + '</li>').join('') + '</ol>' : ''}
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
      document.querySelector('main').inert = true;
      document.querySelector('.mast').inert = true;
      document.querySelector('.end').inert = true;
      modal.inert = false;
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      closeBtn?.focus();
    };

    closeBtn?.addEventListener('click', closeModal);
    bg?.addEventListener('click', closeModal);
    bindMobileSheetGesture(
      modal,
      document.getElementById('projModalContent'),
      document.getElementById('projModalBody'),
      closeModal,
    );
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('active')) closeModal();
    });
  }

  cards.forEach((card) => {
    if (card.dataset.qvBound) return;
    card.dataset.qvBound = '1';

    const title = card.querySelector('.work-bento-title, .project-title')?.textContent?.trim() || 'Project';
    const summary = card.querySelector('.work-bento-desc, .project-summary')?.textContent?.trim() || '';
    const img = card.querySelector('img');
    const linksWrap = card.querySelector('.work-bento-links, .project-links');
    const demoUrl = card.querySelector('a.plink-primary')?.href || '';
    const repoUrl =
      card.querySelector('a[href^="https://github.com/"]')?.href || '';
    const domMeta =
      card.querySelector('.work-bento-meta')?.textContent?.replace(/\s+/g, ' ')?.trim() || 'PROJECT';
    const domTags = [...card.querySelectorAll('.ptag')].map((t) => t.textContent.trim());
    const preset = PROJECT_DETAILS[title] || {};

    const payload = {
      title,
      summary,
      imgSrc: img?.dataset.preview || img?.getAttribute('src') || '',
      imgAlt: img?.getAttribute('alt') || `${title} preview`,
      demoUrl,
      repoUrl,
      accent: preset.accent || card.style.getPropertyValue('--card-accent') || 'var(--g-blue)',
      meta: preset.meta || domMeta,
      flow: preset.flow,
      goal: preset.goal || summary,
      architecture:
        preset.architecture ||
        'Responsive HTML/CSS/JavaScript web application deployed with clean asset separation.',
      highlights: preset.highlights || [
        'Clean responsive component structure.',
        'Fast static delivery on Vercel.',
        'Public repository on GitHub.',
      ],
      tags: preset.tags || (domTags.length ? domTags : ['JavaScript', 'Vercel']),
    };

    let quickBtn = null;
    if (linksWrap && !linksWrap.querySelector('.plink-quick')) {
      quickBtn = document.createElement('button');
      quickBtn.type = 'button';
      quickBtn.className = 'plink plink-ghost plink-quick';
      quickBtn.textContent = 'Quick view';
      quickBtn.setAttribute('aria-label', `Quick view for ${title}`);
      linksWrap.appendChild(quickBtn);
      quickBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        modal?._openProject?.(payload, quickBtn);
      });
    }

    card.addEventListener('click', (e) => {
      if (e.target.closest('a, button')) return;
      modal?._openProject?.(payload, quickBtn || card);
    });
  });
}

// Track the reflection locally so moving across a card never shifts its contents.
if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
  let frame;
  const surfaces = '.mast, .editor, .study, .glass-card, .invitation, .lab, .main-action';
  document.addEventListener('pointermove', (event) => {
    if (reduce.matches) return;
    const surface = event.target.closest(surfaces);
    if (!surface) return;
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      const bounds = surface.getBoundingClientRect();
      surface.style.setProperty('--gleam-x', Math.round(event.clientX - bounds.left) + 'px');
      surface.style.setProperty('--gleam-y', Math.round(event.clientY - bounds.top) + 'px');
    });
  }, { passive: true });
}

// Keep the operating-system cursor and text selection behavior intact.
const fine = matchMedia('(hover: hover) and (pointer: fine)');
const trail = document.createElement('div');
trail.className = 'pointer-trail';
trail.setAttribute('aria-hidden', 'true');
trail.innerHTML = '<span></span>';
document.body.append(trail);
let lastSpark = 0;
let pointerFrame = 0;
function leave() {
  cancelAnimationFrame(pointerFrame);
  trail.hidden = true;
}
function spark(x, y, angle, size) {
  if (document.querySelectorAll('.pointer-spark').length >= 10) return;
  const el = document.createElement('i');
  el.className = 'pointer-spark';
  el.setAttribute('aria-hidden', 'true');
  el.style.left = x + 'px';
  el.style.top = y + 'px';
  el.style.setProperty('--fly-x', Math.cos(angle) * size + 'px');
  el.style.setProperty('--fly-y', Math.sin(angle) * size + 'px');
  document.body.append(el);
  el.onanimationend = el.onanimationcancel = () => el.remove();
  setTimeout(() => el.remove(), 850);
}
document.addEventListener('pointermove', e => {
  if (e.pointerType !== 'mouse' || !fine.matches || reduce.matches ||
    e.target.closest('input, textarea, select, [contenteditable], dialog, .blog-modal, .boot')) return leave();
  cancelAnimationFrame(pointerFrame);
  pointerFrame = requestAnimationFrame(() => {
    trail.hidden = false;
    trail.style.transform = 'translate3d(' + e.clientX + 'px,' + e.clientY + 'px,0)';
    trail.classList.toggle('over', Boolean(e.target.closest('a, button, summary, canvas')));
    if (!e.buttons && performance.now() - lastSpark > 90) {
      lastSpark = performance.now();
      spark(e.clientX, e.clientY, lastSpark / 130, 12);
    }
  });
}, { passive: true });
document.addEventListener('pointerdown', e => {
  if (reduce.matches || e.button !== 0 || !e.target.closest('button, .main-action, .model-link')) return;
  if (e.pointerType === 'mouse' && !fine.matches) return;
  for (let i = 0; i < 4; i++) spark(e.clientX, e.clientY, i*Math.PI/2+.6, 26);
}, { passive: true });
document.addEventListener('pointerleave', leave);
document.addEventListener('keydown', leave);
window.addEventListener('blur', leave);
reduce.addEventListener('change', leave);
fine.addEventListener('change', leave);
leave();
