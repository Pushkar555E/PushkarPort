/* contact.js */
import { injectNav, injectFooter, injectCursor, injectScrollProgress, initReveal, initGlassCardGlow, injectPreloader } from './shared.js';
injectPreloader();
injectCursor();
injectScrollProgress();
injectNav('contact');
injectFooter();
initReveal();
initGlassCardGlow();

const form = document.getElementById('contactForm');
const success = document.getElementById('formSuccess');

if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    if (!form.reportValidity()) return;

    const name = document.getElementById('cf-name')?.value.trim() || '';
    const email = document.getElementById('cf-email')?.value.trim() || '';
    const subjectInput = document.getElementById('cf-subject')?.value.trim() || '';
    const msg = document.getElementById('cf-msg')?.value.trim() || '';

    const subject = subjectInput || `Portfolio inquiry from ${name}`;
    const body = `Name: ${name}\nEmail: ${email}\n\n${msg}`;
    const mailtoUrl = `mailto:pushkarbusiness05@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    window.location.href = mailtoUrl;

    if (success) {
      success.innerHTML = '✅ Opening your email app to send to <a href="mailto:pushkarbusiness05@gmail.com" style="text-decoration:underline;color:inherit">pushkarbusiness05@gmail.com</a>.';
      success.style.display = 'block';
      setTimeout(() => { success.style.display = 'none'; }, 6000);
    }
    form.reset();
  });
}
