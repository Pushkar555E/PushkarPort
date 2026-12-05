/* journey.js */
import { injectNav, injectFooter, injectScrollProgress, initReveal, initAgenticBuilder } from './shared.js';
injectScrollProgress();
injectNav('journey');
injectFooter();
initReveal();
initAgenticBuilder();

const bars = document.querySelectorAll('.goal-bar-fill');
const obs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('animated');
      obs.unobserve(e.target);
    }
  });
}, { threshold: 0.25 });
bars.forEach(b => obs.observe(b));
