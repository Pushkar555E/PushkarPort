import './aspira-preview.css';
import { motion } from './motion.js';

export function mount(placeholder) {
  const preview = document.createElement('div');
  preview.id = placeholder.id;
  preview.setAttribute('role', 'group');
  preview.setAttribute('aria-label', 'Interactive Aspira planner example');
  preview.innerHTML = `
    <div class="agenda">
      <div class="agenda-brand">
        <svg width="27" height="24" viewBox="0 0 36 32" aria-hidden="true">
          <path fill="#6a34e5" d="M1 29 14 4Q18-3 22 4L28 16 21 27 17 19 12 29Z"/>
          <path fill="#966aff" d="M15 3Q19-2 23 6L35 29H24Z"/>
          <path fill="#51bcfa" d="M24 29 29 18 35 29Z"/>
        </svg>
        Aspira <span>Friday · Demo</span>
      </div>
      <div class="agenda-grid" aria-hidden="true">
        <div>6 PM</div><div>7 PM</div><div>8 PM</div>
        <span class="meetup">Cloud meetup</span>
        <span class="practice">Study</span>
      </div>
      <div class="agenda-message" role="status">Two plans at 6 PM</div>
      <div class="agenda-pick" role="group" aria-label="Choose a study time">
        <strong>Study at</strong>
        <button aria-pressed="true">6 PM</button>
        <button aria-pressed="false">7 PM</button>
        <button aria-pressed="false">8 PM</button>
      </div>
    </div>`;
  const task = preview.querySelector('.practice');
  const status = preview.querySelector('[role=status]');
  const buttons = [...preview.querySelectorAll('button')];
  preview.addEventListener('click', event => event.stopPropagation());
  buttons.forEach((button, index) => {
    button.onclick = () => {
      if (button.getAttribute('aria-pressed') === 'true') return;
      buttons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
      preview.classList.toggle('resolved', index !== 0);
      task.style.transform = 'translateY(' + index * 125 + '%)';
      status.textContent = index ? 'All clear · Study at ' + button.textContent : 'Two plans at 6 PM';
      if (!motion.matches) {
        status.getAnimations().forEach(animation => animation.cancel());
        status.animate([{opacity:0.5, transform:'translateY(4px)'}, {opacity:1, transform:'none'}],
          {duration:220, easing:'ease-out'});
      }
    };
  });
  placeholder.replaceWith(preview);
}
