/* contact.js */
import { injectNav, injectFooter, injectScrollProgress, initReveal } from './shared.js';
injectScrollProgress();
injectNav('contact');
injectFooter();
initReveal();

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
    window.location.href = `mailto:pushkarbusiness05@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    if (success) {
      success.innerHTML = 'Opening your email client to send to <a href="mailto:pushkarbusiness05@gmail.com" style="text-decoration:underline;color:inherit">pushkarbusiness05@gmail.com</a>.';
      success.style.display = 'block';
      setTimeout(() => { success.style.display = 'none'; }, 6000);
    }
    form.reset();
  });
}
