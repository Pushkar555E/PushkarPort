export function createScene({ profile: p, h, $, section, link, motion }) {
  const scene = $('scene');
  scene.className = 'desktop';
  const intro = h('div', '', 'desklabel');
  intro.append(h('span', 'PB  /  LOCAL SESSION'), h('span', '●  ' + p.availability));
  const tray = h('div', '', 'tray');
  scene.append(intro, tray);
  const apps = [
    ['⌘', 'Projects', '/pages/projects.html', 'Browse all nine builds and their design decisions.'],
    ['>_', 'Terminal', '/#terminalBtn', 'Try projects, lab, resume or google in the terminal.'],
    [
      '▥',
      'Activity',
      '/pages/lab.html#activity',
      'Languages, stars and recent pushes from public repositories.',
    ],
    ['✧', 'Guide', '#guide', 'Ask questions about my projects, education or skills.'],
    ['⬡', 'Badges', '/pages/lab.html#credentials', 'Search Google Skills by title or date.'],
    ['▧', 'Résumé', '/pages/recruiter.html', 'Preview, print or download a copy.'],
    ['⇅', 'Algorithms', '#sort', 'Step through a sorting algorithm.'],
    ['⚙', 'Settings', '#motion', 'Choose a motion preference for this device.'],
  ];
  const win = h('div', '', 'os-window');
  win.hidden = true;
  scene.append(win);
  const bar = h('div', '', 'w-bar'),
    caption = h('b', ''),
    close = h('button', '×');
  close.setAttribute('aria-label', 'Close window');
  bar.append(caption, close);
  const body = h('div', '', 'w-body');
  win.append(bar, body);
  let opener, drag;
  close.onclick = () => {
    win.hidden = true;
    opener?.focus();
  };
  win.onkeydown = (e) => {
    if (e.key === 'Escape') close.click();
  };
  for (const [symbol, name, url, text] of apps) {
    const btn = h('button', '', 'app');
    btn.append(h('span', symbol), h('b', name));
    tray.append(btn);
    btn.onclick = () => {
      opener = btn;
      caption.textContent = name;
      win.hidden = false;
      const go = link('Open ' + name + ' →', url);
      go.onclick = () => {
        win.hidden = true;
      };
      body.replaceChildren(h('p', text), go);
      if (name === 'Projects') for (const item of p.work) body.append(link(item.title, item.url));
      if (name === 'Terminal') {
        const form = h('form', ''),
          input = h('input', '');
        input.placeholder = 'Type help';
        input.setAttribute('aria-label', 'Terminal command');
        const output = h('output', '');
        const commands = {
          projects: '/pages/projects.html',
          skills: '/pages/skills.html',
          lab: '/pages/lab.html',
          resume: p.resume,
          contact: '/pages/contact.html',
        };
        form.append(input, output);
        body.replaceChildren(form);
        form.onsubmit = (e) => {
          e.preventDefault();
          const key = input.value.trim().toLowerCase();
          if (Object.hasOwn(commands, key)) location.assign(commands[key]);
          else
            output.textContent =
              key === 'google'
                ? 'Goal · Build software at Google.'
                : 'projects · skills · lab · resume · contact · google';
          input.value = '';
        };
        input.focus();
      } else close.focus();
    };
  }
  bar.onpointerdown = (e) => {
    if (e.target === close || scene.clientWidth < 660) return;
    bar.setPointerCapture(e.pointerId);
    drag = [e.clientX - win.offsetLeft, e.clientY - win.offsetTop];
  };
  bar.onpointermove = (e) => {
    if (!drag) return;
    win.style.left =
      Math.max(0, Math.min(scene.clientWidth - win.offsetWidth, e.clientX - drag[0])) + 'px';
    win.style.top =
      Math.max(0, Math.min(scene.clientHeight - win.offsetHeight, e.clientY - drag[1])) + 'px';
  };
  bar.onlostpointercapture = () => (drag = null);
  window.addEventListener('resize', () => {
    win.style.left = '';
    win.style.top = '';
  });
  scene.after(Object.assign(h('div', '', 'rail'), {}));
  scene.nextElementSibling.append(
    link('System design ↓', '#design'),
    link('API playground ↓', '#api'),
    link('Job match ↓', '#match'),
  );
  section(
    'sort',
    'Algorithm visualizer',
    `<label>Algorithm<select id="algorithm"><option>Bubble sort</option><option>Binary search</option><option>Breadth-first search</option><option>Tree traversal</option></select></label>
 <div id="bars" aria-hidden="true"></div><p id="step" role="status"></p>
 <div class="rail"><button class="chip-link" id="next">Next step</button><button class="chip-link" id="play">Play</button><button class="chip-link" id="reset">Reset</button></div>`,
  );
  let frames, index, timer;
  function stop() {
    clearInterval(timer);
    timer = null;
    $('play').textContent = 'Play';
  }
  function render() {
    const [values, active, description] = frames[index];
    $('step').textContent = index + 1 + ' / ' + frames.length + ' · ' + description;
    $('bars').replaceChildren(
      ...values.map((v, i) => {
        const bar = h('span', v, active.includes(i) ? 'hot' : '');
        bar.style.height = 32 + v * 12 + 'px';
        return bar;
      }),
    );
    $('next').disabled = index === frames.length - 1;
    if ($('next').disabled) stop();
  }
  function initialize() {
    stop();
    index = 0;
    frames = [];
    const values = [5, 2, 7, 1, 6, 3, 4];
    const record = (active, msg) => frames.push([[...values], active, msg]);
    switch ($('algorithm').selectedIndex) {
      case 0:
        for (let end = 6; end > 0; end--)
          for (let i = 0; i < end; i++) {
            const swap = values[i] > values[i + 1];
            record([i, i + 1], (swap ? 'Swap ' : 'Keep ') + values[i] + ' and ' + values[i + 1]);
            if (swap) [values[i], values[i + 1]] = [values[i + 1], values[i]];
          }
        record([], 'Sorted in ascending order.');
        break;
      case 1: {
        values.sort((a, b) => a - b);
        let l = 0,
          r = 6;
        while (l <= r) {
          const m = (l + r) >> 1;
          record([m], 'Find 5 · middle value ' + values[m]);
          if (values[m] === 5) {
            record([m], 'Found 5 at index ' + m);
            break;
          }
          if (values[m] < 5) l = m + 1;
          else r = m - 1;
        }
        break;
      }
      default: {
        const graph = $('algorithm').selectedIndex === 2;
        const edges = [[1, 2], [3, 4], [5, 6], graph ? [5] : [], [], [], []];
        const todo = [0],
          visited = new Set();
        while (todo.length) {
          const current = todo.shift();
          if (visited.has(current)) continue;
          visited.add(current);
          if (graph) todo.push(...edges[current]);
          else todo.unshift(...edges[current]);
          record(
            [current],
            'Visited ' +
              [...visited].map((n) => values[n]).join(' → ') +
              ' · Children of ' +
              values[current] +
              ' → ' +
              (edges[current].map((n) => values[n]).join(', ') || 'none'),
          );
        }
      }
    }
    render();
  }
  $('next').onclick = () => {
    if (index + 1 < frames.length) {
      index++;
      render();
    }
  };
  $('play').onclick = () => {
    if (timer) return stop();
    if (index === frames.length - 1) initialize();
    $('play').textContent = 'Pause';
    timer = setInterval(() => $('next').click(), 650);
  };
  $('reset').onclick = $('algorithm').onchange = initialize;
  initialize();
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stop();
  });
  section(
    'design',
    'System design simulator',
    `<p>Send a sample workload through a cache, load balancer and database. Each server can process 120 requests per second in this model.</p>
 <div class="panel"><label>Requests per second<input type="range" id="requests" min="50" max="1500" value="600"></label>
 <label>Cache hit rate (%)<input type="range" id="cache" min="0" max="100" value="65"></label>
 <label>Application servers<input type="range" id="servers" min="1" max="8" value="3"></label>
 <ol class="pipeline" id="flow"></ol><p id="load" aria-live="polite"></p></div>`,
  );
  function update() {
    const total = +$('requests').value,
      n = +$('servers').value,
      hits = Math.round((total * $('cache').value) / 100),
      rest = total - hits,
      served = Math.min(n * 120, rest);
    $('flow').replaceChildren(
      ...[
        total + ' incoming',
        hits + ' cached (' + $('cache').value + '%)',
        n + ' servers · ' + Math.ceil(rest / n) + '/s each',
        served + ' database reads',
      ].map((t) => h('li', t)),
    );
    $('load').textContent =
      rest > served
        ? rest - served + ' requests per second exceed capacity.'
        : 'Within capacity · ' + (120 * n - rest) + ' spare requests per second.';
  }
  for (const key of ['requests', 'cache', 'servers']) $(key).oninput = update;
  update();
  section(
    'api',
    'Repository API playground',
    `<p>GET · Public GitHub REST API. Choose a public endpoint and inspect its response. This request needs an internet connection.</p><select id="resource" aria-label="Public resource"><option value="">Profile</option><option value="/repos?sort=pushed&amp;per_page=3">Three latest repositories</option></select><code id="endpoint"></code>
 <button id="get" class="chip-link">Send GET</button><pre id="response" role="status"></pre>`,
  );
  const endpoint = () =>
    ($('endpoint').textContent = 'https://api.github.com/users/' + p.user + $('resource').value);
  $('resource').onchange = endpoint;
  endpoint();
  $('get').onclick = async () => {
    $('get').disabled = true;
    $('response').textContent = 'Loading…';
    try {
      const r = await fetch(endpoint(), { signal: AbortSignal.timeout(8500) });
      $('response').textContent = r.status + '\\n' + JSON.stringify(await r.json(), null, 2);
    } catch {
      $('response').textContent = 'Request unavailable. Check your connection and retry.';
    } finally {
      $('get').disabled = false;
    }
  };
}
