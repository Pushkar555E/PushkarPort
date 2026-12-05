/* contact.js */
import { injectNav, injectFooter, injectScrollProgress, initReveal, initAgenticBuilder } from './shared.js';
injectScrollProgress();
injectNav('contact');
injectFooter();
initReveal();
initAgenticBuilder();

const form = document.getElementById('contactForm');
const success = document.getElementById('formSuccess');

if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    if (!form.reportValidity()) return;

    const name = document.getElementById('cf-name')?.value.trim() || '';
    const subject = document.getElementById('cf-subject')?.value.trim() || '';
    const msg = document.getElementById('cf-msg')?.value.trim() || '';
    const formatted = `Hi Pushkar,\n\nFrom: ${name}\nSubject: ${subject}\n\n${msg}`;

    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(formatted).catch(() => {});
    }

    const linkedInUrl = 'https://www.linkedin.com/in/pushkar-biswas-4246b42b2';
    window.open(linkedInUrl, '_blank', 'noopener,noreferrer');

    if (success) {
      success.setAttribute('role', 'status');
      success.innerHTML = 'Message copied to clipboard and LinkedIn opened! You can also reach out via <a href="https://github.com/Pushkar555E" target="_blank" rel="noopener noreferrer" style="text-decoration:underline;color:inherit">GitHub</a>.';
      success.style.display = 'block';
      setTimeout(() => { success.style.display = 'none'; }, 7000);
    }
    form.reset();
  });
}
