import { motion } from './motion.js';
const lazy = new IntersectionObserver(entries => {
  if (entries.some(entry => entry.isIntersecting)) {
    lazy.disconnect();
    import('./model.js');
  }
}, { rootMargin: '600px' });
lazy.observe(document.querySelector('.model-stage'));
// Native lazy loading can fetch both previews more than a screen before they appear.
const previews = new IntersectionObserver(entries => {
  for (const { target, isIntersecting } of entries) {
    if (!isIntersecting) continue;
    previews.unobserve(target);
    const placeholder = target.closest('#aspira-preview');
    if (placeholder) {
      import('./aspira-preview.js')
        .then(({ mount }) => mount(placeholder))
        .catch(() => { target.src = target.dataset.preview; });
    } else target.src = target.dataset.preview;
  }
}, { rootMargin: '350px 0px' });
document.querySelectorAll('img[data-preview]').forEach(image => previews.observe(image));
import { injectNav, injectFooter, injectScrollProgress, initReveal } from './shared.js';
injectNav('home');
injectFooter();
injectScrollProgress();
initReveal();

const $ = (id) => document.getElementById(id);
const editor = document.querySelector('.editor');
const reduced = motion;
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
  const replay = editor.classList.contains('building');
  editor.classList.remove('building', 'extended');
  $('stage').textContent = '✓ Deployed';
  if (reduced.matches) return;
  if (replay) void editor.offsetWidth;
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
  if (cmd === 'resume') return location.assign('/Pushkar-Biswas.html');
  if (cmd === 'goal' || cmd === 'google') {
    setDream(true);
    $('console').querySelector('output').textContent = 'Goal: software engineer at Google';
    return;
  }
  if (['projects', 'skills', 'contact', 'about', 'blog', 'journey', 'lab', 'recruiter'].includes(cmd))
    location.assign('/pages/' + cmd + '.html');
  else
    $('console').querySelector('output').textContent =
      'Commands: projects, skills, contact, blog, journey, about, resume, lab, recruiter, google';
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

// Build a pixel-art code mark from four streams of particles.
const dream = $('dream');
const intro = $('intro-copy');
const original = intro.textContent;
const plotBox = document.querySelector('.plot');
const pixels = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
pixels.setAttribute('viewBox', '0 0 360 108');
pixels.setAttribute('aria-hidden', 'true');
pixels.classList.add('pixel-mark');
const streams = ['#528fff', '#ff6255', '#ffca28', '#42cf87'];
const glyphs = [
  '     BB        RR       GG     ',
  '    BB        RR         GG    ',
  '   BB         RR          GG   ',
  '  BB         RR            GG  ',
  ' BB          YY             GG ',
  '  BB        YY             GG  ',
  '   BB       YY            GG   ',
  '    BB     YY            GG    ',
  '     BB    YY           GG     ',
];
glyphs.forEach((row, y) => {
  [...row].forEach((letter, x) => {
    if (letter === ' ') return;
    const pixel = document.createElementNS(pixels.namespaceURI, 'rect');
    const channel = 'BRYG'.indexOf(letter);
    pixel.setAttribute('x', 60 + x * 8);
    pixel.setAttribute('y', 18 + y * 8);
    pixel.setAttribute('width', 7);
    pixel.setAttribute('height', 7);
    pixel.setAttribute('rx', 1.8);
    pixel.setAttribute('fill', streams[channel]);
    pixel.style.setProperty('--dx', (channel < 2 ? -1 : 1) * (90 + x * 2) + 'px');
    pixel.style.setProperty('--dy', Math.sin(x * 3 + y) * 54 + 'px');
    pixel.style.setProperty('--lag', (x * 12 + y * 18) + 'ms');
    pixels.append(pixel);
  });
});
plotBox.append(pixels);
function setDream(on) {
  dream.setAttribute('aria-pressed', String(on));
  document.querySelector('.intro').classList.toggle('dreaming', on);
  intro.textContent = on
    ? 'My goal is to join Google as a software engineer and build tools that millions of people can use every day.'
    : original;
  document.querySelector('.app-label span').textContent = on ? '❯  goal.ts' : '◉  Sample preview';
  $('range').hidden = on;
  plotBox.firstElementChild.style.visibility = on ? 'hidden' : '';
  plotBox.querySelector('svg').setAttribute('aria-hidden', String(on));
}
dream.onclick = () => setDream(dream.getAttribute('aria-pressed') !== 'true');
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && dream.getAttribute('aria-pressed') === 'true') setDream(false);
});

// The path uses three equal-length segments. Sample once, then move only
// the marker and the progress stroke while the strip is on screen.
function initRoute() {
  const route = document.querySelector('.route');
  const path = route.querySelector('#track');
  const marker = route.querySelector('.courier');
  const stops = [...route.querySelectorAll('button')];
  const caption = route.querySelector('.caption');
  const hint = caption.textContent;
  const still = motion;
  const length = path.getTotalLength();
  const samples = Array.from({ length: 301 }, (_, n) => path.getPointAtLength(length * n / 300));
  const stroke = route.querySelector('use');
  stroke.style.strokeDasharray = String(length);
  let selected = -1;
  let frame = 0;

  let last = -1;
  let previousStop = -1;
  let railWidth = 0;
  function draw(index) {
    if (last === index) return;
    last = index;
    const point = samples[index];
    const a = samples[Math.max(index - 1, 0)];
    const b = samples[Math.min(index + 1, 300)];
    const angle = Math.atan2((b.y - a.y) * 0.58, (b.x - a.x) * railWidth / 900);
    const x = point.x * railWidth / 900;
    const y = point.y * 0.58;
    marker.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0) rotate(' + angle + 'rad)';
    stroke.style.strokeDashoffset = String(length * (1 - index / 300));
    const reached = Math.floor((index + 1) / 100);
    if (reached !== previousStop) {
      stops.forEach((button, n) => button.classList.toggle('reached', n <= reached));
      previousStop = reached;
    }
  }
  function update() {
    frame = 0;
    if (selected >= 0) return draw(selected * 100);
    if (still.matches) return draw(300);
    const top = route.getBoundingClientRect().top;
    const fraction = (innerHeight * 0.83 - top) / (innerHeight * 0.68);
    draw(Math.round(Math.min(1, Math.max(0, fraction)) * 300));
  }
  function queue() {
    if (!frame && selected < 0 && !still.matches) frame = requestAnimationFrame(update);
  }
  function select(n) {
    selected = n;
    stops.forEach((button, i) => button.setAttribute('aria-pressed', String(i === n)));
    caption.textContent = n < 0 ? hint : stops[n].dataset.caption;
    update();
  }
  caption.setAttribute('role', 'status');
  stops.forEach((button, n) => {
    button.setAttribute('aria-pressed', 'false');
    button.onclick = () => select(selected === n ? -1 : n);
  });
  route.onkeydown = e => { if (e.key === 'Escape') select(-1); };
  new ResizeObserver(([entry]) => {
    railWidth = entry.contentRect.width * .75;
    last = -1;
    update();
  }).observe(route.querySelector('.rail'));
  new IntersectionObserver(([entry]) => {

    if (entry.isIntersecting) {
      update();
      window.addEventListener('scroll', queue, { passive: true });
    } else {
      window.removeEventListener('scroll', queue);
      cancelAnimationFrame(frame);
      frame = 0;
    }
  }).observe(route);
  still.addEventListener('change', update);
}
initRoute();


const heroStage = document.querySelector('.workbench');
const hover = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
let tiltFrame;
heroStage.addEventListener('pointermove', event => {
  if (!hover.matches || event.pointerType !== 'mouse') return;
  cancelAnimationFrame(tiltFrame);
  tiltFrame = requestAnimationFrame(() => {
    const rect = heroStage.getBoundingClientRect();
    heroStage.style.setProperty('--tilt-x', (0.5 - (event.clientY - rect.top) / rect.height) * 8 + 'deg');
    heroStage.style.setProperty('--tilt-y', ((event.clientX - rect.left) / rect.width - 0.5) * 10 + 'deg');
  });
}, { passive: true });
heroStage.onpointerleave = () => {
  cancelAnimationFrame(tiltFrame);
  heroStage.style.removeProperty('--tilt-x');
  heroStage.style.removeProperty('--tilt-y');
};

if (location.hash === '#github') activity.open = true;
