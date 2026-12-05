/* projects.js */
import { injectNav, injectFooter, injectScrollProgress, initReveal, initAgenticBuilder } from './shared.js';
injectScrollProgress();
injectNav('projects');
injectFooter();
initReveal();
initAgenticBuilder();

const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.getAttribute('data-filter');

    projectCards.forEach(card => {
      if (filter === 'all' || card.getAttribute('data-category') === filter) {
        card.style.display = '';
        card.classList.remove('canvas-item-pending');
        card.classList.add('visible', 'canvas-item-created');
      } else {
        card.style.display = 'none';
      }
    });
  });
});
