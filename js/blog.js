/* blog.js */
import { injectNav, injectFooter, injectScrollProgress, initReveal, bindMobileSheetGesture } from './shared.js';

injectScrollProgress();
injectNav('blog');
injectFooter();
initReveal();

const TECH_BLOGS_DATA = [
  {
    id: 1,
    color: 'var(--g-blue)',
    category: 'System Design',
    date: 'June 2026',
    title: 'The Philosophy of Scale: Why I Build for Everyone',
    excerpt: 'Architectural principles for building accessible, low-latency web systems that hold up on modest devices and slow networks.',
    content: `
      <div class="blog-article-meta">System Design · June 2026</div>
      <h3 class="blog-article-title">The Philosophy of Scale: Why I Build for Everyone</h3>
      <div class="blog-article-content">
        <p>In software engineering, scale is often reduced to database shards, cluster count, and requests per second. True scale also includes human reach: designing systems that remain fast, accessible, and reliable on entry-level devices and constrained networks.</p>

        <h4>1. Accessibility as an Architectural Constraint</h4>
        <p>Semantic HTML, keyboard navigation, and lean asset payloads belong at the start of a build rather than as post-launch polish. Removing heavy client-side dependencies and minimizing bundle size pays off immediately in Time to Interactive.</p>

        <h4>2. Latency and Main-Thread Budgets</h4>
        <p>Perceived responsiveness shapes user trust. Keeping CSS transitions on compositor properties, avoiding layout thrashing, and compiling static routes ahead of time keep main-thread work predictable.</p>

        <blockquote>
          "Scale is not only about server capacity—it is about building software that works reliably for the widest possible audience."
        </blockquote>

        <h4>3. Modular Separation</h4>
        <p>Separating shared layout primitives from page-specific logic keeps each route lightweight and prevents unused features from bloating unrelated pages.</p>
      </div>
    `
  },
  {
    id: 2,
    color: 'var(--g-green)',
    category: 'Google Cloud',
    date: 'June 2026',
    title: 'Acing the Google Arcade: Cloud Challenges and Milestones',
    excerpt: 'Key takeaways from hands-on Google Cloud Arcade labs—configuring VPC subnets, managed compute groups, and serverless APIs.',
    content: `
      <div class="blog-article-meta">Google Cloud · June 2026</div>
      <h3 class="blog-article-title">Acing the Google Arcade: Cloud Challenges and Milestones</h3>
      <div class="blog-article-content">
        <p>Earning the Google Arcade Champion milestone came from working through sandboxed cloud engineering tasks across the Google Cloud Platform ecosystem. These three concepts stood out most in practice.</p>

        <h4>1. Virtual Private Clouds (VPC) &amp; Subnetworks</h4>
        <p>Designing isolated network topologies—defining ingress/egress firewall rules, allocating regional IP subnets, and keeping backend services behind load balancers—made cloud security concrete.</p>

        <h4>2. Managed Instance Groups &amp; GKE</h4>
        <p>Configuring autoscaling policies and containerized workloads in Google Kubernetes Engine demonstrated how health checks, rolling updates, and automated failovers behave under load.</p>

        <blockquote>
          "Cloud engineering isn't about renting virtual machines—it is about automating resilient, reproducible environments."
        </blockquote>

        <h4>3. Event-Driven AI Pipelines</h4>
        <p>Combining Cloud Functions, Pub/Sub queues, and foundation vision/language APIs showed how decoupled serverless architectures handle asynchronous workloads cleanly.</p>
      </div>
    `
  },
  {
    id: 3,
    color: 'var(--g-red)',
    category: 'UI Architecture',
    date: 'June 2026',
    title: 'Zero-Dependency Canvas Swarm: 60fps Wireframe Choreography',
    excerpt: 'Engineering a multi-cursor Figma-style build replay using IntersectionObserver, GPU translate3d transforms, and mobile safeguards.',
    content: `
      <div class="blog-article-meta">UI Architecture · June 2026</div>
      <h3 class="blog-article-title">Zero-Dependency Canvas Swarm: 60fps Wireframe Choreography</h3>
      <div class="blog-article-content">
        <p>Multiplayer build effects often ship heavy animation libraries that stall scrolling on modest hardware. By sticking to native browser APIs, the swarm engine stays lightweight and responsive.</p>

        <h4>1. Compositor-Only Cursor Kinematics</h4>
        <p>Moving 16 vector cursor elements via <code>transform: translate3d()</code> keeps motion off the layout phase. Bounding boxes expand inside a <code>ResizeObserver</code>-synced overlay layer so lower sections never clip during scroll.</p>

        <h4>2. Viewport-Gated Construction</h4>
        <p><code>IntersectionObserver</code> ensures wireframe bounding boxes, resize handles, and dimension readouts run only as each section enters view—plus scroll catch-up guards snap passed sections cleanly so fast scrolling never leaves gaps.</p>

        <blockquote>
          "Playful motion belongs on desktop where pointers shine—touch devices and reduced-motion preferences deserve clean, immediate content."
        </blockquote>

        <h4>3. Progressive &amp; Mobile Guards</h4>
        <p>Using <code>window.matchMedia</code> for <code>prefers-reduced-motion</code>, coarse pointers, and narrow viewports skips spawning cursor overlays altogether on phones while preserving instant accessibility.</p>
      </div>
    `
  }
];

document.addEventListener('DOMContentLoaded', () => {
  const blogGrid = document.getElementById('portfolio-blog-grid');
  const blogModal = document.getElementById('portfolio-blog-modal');
  const blogModalContent = document.getElementById('portfolio-blog-reader-content');
  const blogModalCloseBtn = document.getElementById('portfolio-blog-modal-close-btn');
  const blogModalCloseBg = document.getElementById('portfolio-blog-modal-close-bg');
  let lastTriggerCard = null;

  if (blogGrid && blogModal && blogModalContent) {
    TECH_BLOGS_DATA.forEach(post => {
      const card = document.createElement('article');
      card.className = 'glass-card reveal';
      card.tabIndex = 0;
      card.setAttribute('role', 'button');
      card.setAttribute('aria-label', `Read article: ${post.title}`);
      card.style.padding = '1.65rem';
      card.style.cursor = 'pointer';
      card.style.display = 'flex';
      card.style.flexDirection = 'column';
      card.style.justifyContent = 'space-between';
      card.style.borderTop = `2px solid ${post.color}`;

      card.innerHTML = `
        <div>
          <div style="font-family: var(--font-mono); font-size: 0.72rem; color: ${post.color}; letter-spacing: 0.08em; text-transform: uppercase; margin-bottom: 0.85rem;">
            ${post.category} · ${post.date}
          </div>
          <h3 style="font-family: var(--font-display); font-size: 1.12rem; font-weight: 700; margin-bottom: 0.7rem; color: var(--text-bright);">
            ${post.title}
          </h3>
          <p style="font-size: 0.9rem; color: var(--text-muted); line-height: 1.6; margin-bottom: 1.35rem;">
            ${post.excerpt}
          </p>
        </div>
        <span class="link-blue" style="font-family: var(--font-mono); font-size: 0.78rem; font-weight: 600;">
          Read Article →
        </span>
      `;

      const openPost = () => {
        lastTriggerCard = card;
        blogModalContent.innerHTML = post.content;
        blogModalContent.scrollTop = 0;
        blogModal.inert=false;
        document.querySelectorAll('main,.mast,.end').forEach(el=>el.inert=true);
        blogModal.classList.add('active');
        blogModal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
        blogModalCloseBtn?.focus();
      };

      card.addEventListener('click', openPost);
      card.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openPost();
        }
      });

      blogGrid.appendChild(card);
    });

    const closeBlogModal = () => {
      blogModal.inert=true;
      document.querySelectorAll('main,.mast,.end').forEach(el=>el.inert=false);
      blogModal.classList.remove('active');
      blogModal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      lastTriggerCard?.focus();
    };

    blogModalCloseBtn?.addEventListener('click', closeBlogModal);
    blogModalCloseBg?.addEventListener('click', closeBlogModal);
    bindMobileSheetGesture(blogModal, blogModal.querySelector('.blog-modal-content'), blogModalContent, closeBlogModal);
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && blogModal.classList.contains('active')) closeBlogModal();
    });
  }

  initReveal();

});
