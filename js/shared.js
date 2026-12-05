/* =====================================================================
   SHARED NAV + FOOTER + SCROLL UTILITIES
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
        <a href="mailto:pushkarbusiness05@gmail.com">Email</a>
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
