import '../evidence.css';
import profile from './profile.js';

const groups = [
  ['typescript', 'TypeScript', ['career', 'tube', 'aspira']],
  ['apis', 'Web APIs', ['weather', 'movie', 'speed']],
  ['ui', 'UI design', ['growth', 'sike']],
  ['apps', 'App structure', ['finance', 'portfolio']],
];
const artwork = {
  growth: 'growth-showcase.svg', tube: 'tube-showcase.svg',
  movie: 'movie-showcase.svg', speed: 'speedtest-showcase.svg',
};

function show(group, requested, select) {
  const keys = group[2];
  const key = keys.includes(requested) ? requested : keys[0];
  const [title, path] = profile.projects.find(([, url]) => url === '/pages/case-' + key + '.html');
  const parts = profile.descriptions[title].split(' · ');
  const decision = parts.pop();
  const preview = el('div', '', 'proof-preview');
  const image = el('img');
  image.alt = title + ' project preview';
  image.src = '/project-images/' + (artwork[key] || key + '.jpg');
  const pager = el('div', '', 'proof-pager');
  for (const [index, item] of keys.entries()) {
    const button = el('button', '0' + (index + 1));
    button.setAttribute('aria-label', 'Project ' + (index + 1) + ' of ' + keys.length);
    button.setAttribute('aria-pressed', String(key === item));
    button.onclick = () => {
      select(group, item);
      view.querySelectorAll('.proof-pager button')[index].focus({preventScroll:true});
    };
    pager.append(button);
  }
  preview.append(image, pager);
  const detail = el('div', '', 'proof-detail');
  const link = el('a', 'Read case study →');
  link.href = path;
  detail.append(el('span', parts.join(' · '), 'proof-label'), el('h3', title), el('p', decision), link);
  view.replaceChildren(preview, detail);
  return key;
}

const view = document.getElementById('proof-view');
function el(tag, text = '', className = '') {
  const node = document.createElement(tag);
  node.textContent = text;
  node.className = className;
  return node;
}

export function setupEvidence() {
  const section = document.getElementById('evidence');
  const options = document.getElementById('proof-options');
  const copy = document.getElementById('proof-copy');
  const fallback = document.getElementById('proof-url');
  const url = new URL('/pages/skills.html#evidence', location.origin);
  const requested = new URLSearchParams(location.search).get('skill');
  const initial = groups.find(group => group[2].includes(requested)) || groups[0];
  let timer;

  function select(group, item) {
    clearTimeout(timer);
    copy.textContent = 'Copy link';
    fallback.hidden = true;
    const key = show(group, item, select);
    url.searchParams.set('skill', key);
    for (const [index, button] of [...options.children].entries()) {
      button.setAttribute('aria-pressed', String(groups[index] === group));
    }
  }

  for (const group of groups) {
    const button = el('button', group[1]);
    button.onclick = () => select(group);
    options.append(button);
  }
  copy.onclick = async () => {
    const href = url.href;
    try {
      await navigator.clipboard.writeText(href);
      if (url.href !== href) return;
      copy.textContent = 'Copied ✓';
      clearTimeout(timer);
      timer = setTimeout(() => copy.textContent = 'Copy link', 2200);
    } catch {
      fallback.hidden = false;
      fallback.value = href;
      fallback.select();
    }
  };
  select(initial, requested);
  section.hidden = false;
  if (location.hash === '#evidence') section.scrollIntoView({behavior:'instant'});
}
