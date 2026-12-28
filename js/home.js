import { injectNav, injectFooter, injectScrollProgress, initReveal } from './shared.js';
injectNav('home');
injectFooter();
injectScrollProgress();
initReveal();

const $ = (id) => document.getElementById(id);
const editor = document.querySelector('.editor');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const lines = [
  'M0 82 L24 75 39 77 68 65 84 67 104 57 125 60 141 46 165 53 180 51 196 35 215 38 230 30 253 42 270 39 292 27 310 31 329 18 346 23 358 14 381 18 396 9 420 6',
  'M0 82 L19 80 43 64 68 70 93 58 121 66 150 47 172 49 204 43 230 51 266 31 283 34 321 14 350 21 376 16 390 22 420 8',
];
let period = 0;
function plot() {
  $('trace').setAttribute('d', lines[period]);
  $('area').setAttribute('d', lines[period] + 'V94H0Z');
  $('total').textContent = period ? '48,320' : '12,840';
  $('range').textContent = period ? '30 days ⇄' : '7 days ⇄';
}
plot();
$('range').onclick = () => {
  period = 1 - period;
  plot();
  if (!reduced.matches) $('area').animate([{ opacity: 0 }, { opacity: 1 }], 400);
};
let timers = [];
function build(expanded = false) {
  timers.forEach(clearTimeout);
  editor.classList.remove('building', 'extended');
  $('stage').textContent = '✓ Deployed';
  if (reduced.matches) return;
  void editor.offsetWidth;
  editor.classList.add('building');
  editor.classList.toggle('extended', expanded);
  timers = ['Compiling…', 'Testing…', 'Deploying…', '✓ Deployed'].map((text, i) =>
    setTimeout(() => {
      $('stage').textContent = text;
    }, i * 760),
  );
}
build();
$('rebuild').onclick = () => build();
$('experience').onclick = () => build(true);
reduced.addEventListener('change', () => build());
$('terminalBtn').onclick = () => {
  const open = $('console').hidden;
  $('console').hidden = !open;
  $('terminalBtn').setAttribute('aria-expanded', String(open));
  if (open) $('command').focus();
};
$('console').onsubmit = (e) => {
  e.preventDefault();
  const cmd = $('command').value.toLowerCase().trim();
  if (['projects', 'skills', 'contact', 'about', 'blog', 'journey'].includes(cmd))
    location.assign('/pages/' + cmd + '.html');
  else
    $('console').querySelector('output').textContent =
      'Commands: projects, skills, contact, blog, journey, about';
};
$('command').onkeydown = (e) => {
  if (e.key === 'Escape') {
    $('terminalBtn').click();
    $('terminalBtn').focus();
  }
};
if (matchMedia('(pointer:fine)').matches)
  document.querySelectorAll('.main-action').forEach((button) => {
    button.onpointermove = (e) => {
      if (reduced.matches) return;
      const r = button.getBoundingClientRect();
      button.style.translate =
        (e.clientX - r.left - r.width / 2) * 0.06 + 'px ' + (e.clientY - r.top - r.height / 2) * 0.12 + 'px';
    };
    button.onpointerleave = () => (button.style.translate = '');
  });

const activity = $('github');
document.querySelector('a[href="#github"]').onclick = () => (activity.open = true);
activity.ontoggle = async () => {
  if (!activity.open || activity.dataset.state) return;
  activity.dataset.state = 'loading';
  const detail = $('eventDetail');
  detail.textContent = 'Loading public activity…';
  try {
    const res = await fetch('https://api.github.com/users/Pushkar555E/events/public?per_page=100', {
      signal: AbortSignal.timeout(7000),
    });
    if (!res.ok) throw Error();
    const events = await res.json();
    const bars = $('events');
    const days = Array.from({ length: 14 }, (_, i) => {
      const date = new Date(Date.now() - (13 - i) * 86400000).toISOString().slice(0, 10);
      return { date, count: events.filter((e) => e.created_at.startsWith(date)).length };
    });
    const max = Math.max(1, ...days.map((d) => d.count));
    bars.replaceChildren(
      ...days.map(({ date, count }) => {
        const button = document.createElement('button');
        const label = date + ' UTC · ' + count + ' public events';
        button.setAttribute('aria-label', label);
        button.style.setProperty('--height', (100 * count) / max + '%');
        button.onfocus = button.onmouseenter = button.onclick = () => (detail.textContent = label);
        return button;
      }),
    );
    bars.hidden = false;
    detail.textContent = 'Select a day for details.';
    activity.dataset.state = 'loaded';
  } catch {
    detail.textContent = 'Activity unavailable. Open the profile below or reopen this section to retry.';
    delete activity.dataset.state;
  }
};
