import { motion } from './motion.js';

export function setupDeveloperID(profile) {
  const board = document.querySelector('.board');
  const front = board.querySelector('#identity');
  const contact = board.querySelector('#board-contact');
  const email = board.querySelector('#board-mail');
  const copy = board.querySelector('#board-copy');
  let frame, timeout;
  board.querySelector('#board-role').textContent = profile.role;
  email.textContent = profile.mail;
  email.href = 'mailto:' + profile.mail;

  function resetLight() {
    cancelAnimationFrame(frame);
    front.style.removeProperty('--x');
    front.style.removeProperty('--y');
  }
  function showContact(open) {
    resetLight();
    board.classList.toggle('open', open);
    front.setAttribute('aria-expanded', String(open));
    front.inert = open;
    contact.inert = !open;
    contact.setAttribute('aria-hidden', String(!open));
    (open ? email : front).focus({ preventScroll: true });
  }
  front.onclick = () => showContact(true);
  board.querySelector('#board-back').onclick = () => showContact(false);
  board.onkeydown = (event) => {
    if (event.key === 'Escape' && !contact.inert) showContact(false);
  };
  copy.onclick = async () => {
    clearTimeout(timeout);
    try {
      await navigator.clipboard.writeText(profile.mail);
      copy.textContent = 'Copied ✓';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(email);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      copy.textContent = 'Selected';
    }
    timeout = setTimeout(() => {
      copy.textContent = 'Copy email';
    }, 2000);
  };
  front.onpointermove = (event) => {
    if (
      event.pointerType !== 'mouse' ||
      motion.matches ||
      document.documentElement.classList.contains('economy')
    )
      return;
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      const bounds = front.getBoundingClientRect();
      front.style.setProperty('--x', (100 * (event.clientX - bounds.left)) / bounds.width + '%');
      front.style.setProperty('--y', (100 * (event.clientY - bounds.top)) / bounds.height + '%');
    });
  };
  front.onpointerleave = resetLight;
  motion.addEventListener('change', resetLight);
}
