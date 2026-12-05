/* blog.js */
import { injectNav, injectFooter, injectScrollProgress, initReveal, initAgenticBuilder } from './shared.js';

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
    category: 'Web Graphics',
    date: 'June 2026',
    title: 'Rendering 10,000 Interactive Nodes at 60fps in WebGL',
    excerpt: 'Notes on escaping DOM layout bottlenecks by moving particle kinematics from HTML elements into GPU buffer attributes.',
    content: `
      <div class="blog-article-meta">Web Graphics · June 2026</div>
      <h3 class="blog-article-title">Rendering 10,000 Interactive Nodes at 60fps in WebGL</h3>
      <div class="blog-article-content">
        <p>Animating thousands of independent elements in standard DOM nodes triggers severe layout recalculation and paint overhead. Moving that workload to WebGL unlocks smooth 60fps browser graphics.</p>

        <h4>1. Typed Arrays &amp; BufferGeometry</h4>
        <p>Instead of thousands of DOM nodes, a single <code>THREE.Points</code> geometry backed by flat <code>Float32Array</code> position and color buffers (<code>BufferAttribute</code>) keeps memory compact and minimizes draw calls.</p>

        <h4>2. Frame-Time Kinematics</h4>
        <p>Using normalized delta timing inside <code>requestAnimationFrame</code> ensures particle motion stays consistent across 60Hz and 120Hz displays without CPU spikes.</p>

        <blockquote>
          "Performance in interactive graphics comes down to minimizing draw calls and keeping per-frame allocations near zero."
        </blockquote>

        <h4>3. Custom Shaders</h4>
        <p>Offloading per-vertex math and color interpolation into GLSL vertex and fragment shaders frees the JavaScript main thread for UI responsiveness.</p>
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

  if (blogGrid && blogModal && blogModalContent) {
    TECH_BLOGS_DATA.forEach(post => {
      const card = document.createElement('article');
      card.className = 'glass-card reveal';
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
        <span style="font-family: var(--font-mono); font-size: 0.78rem; color: #8ab4f8; font-weight: 600;">
          Read Article →
        </span>
      `;

      card.addEventListener('click', () => {
        blogModalContent.innerHTML = post.content;
        blogModalContent.scrollTop = 0;
        blogModal.classList.add('active');
        blogModal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
      });

      blogGrid.appendChild(card);
    });

    const closeBlogModal = () => {
      blogModal.classList.remove('active');
      blogModal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    };

    blogModalCloseBtn?.addEventListener('click', closeBlogModal);
    blogModalCloseBg?.addEventListener('click', closeBlogModal);
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && blogModal.classList.contains('active')) closeBlogModal();
    });
  }

  initReveal();
  initAgenticBuilder();
});
