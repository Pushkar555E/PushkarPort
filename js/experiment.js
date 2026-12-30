import '../experiment.css';
import { motion } from './motion.js';

export function setupExperiment() {
  const root = document.querySelector('#race');
  const inputs = [...root.querySelectorAll('input')];
  const tracks = root.querySelector('#race-tracks');
  const bars = [];
  const totals = [];
  for (const title of ['Sequential', 'Parallel']) {
    const head = document.createElement('div');
    head.className = 'track-title';
    const time = document.createElement('b');
    totals.push(time);
    head.append(title, time);
    const chart = document.createElement('div');
    chart.className = 'timeline';
    for (const input of inputs) {
      const bar = document.createElement('i');
      chart.append(bar);
      bars.push(bar);
    }
    tracks.append(head, chart);
  }

  function render(play = false) {
    const times = inputs.map(input => {
      input.previousElementSibling.textContent = input.value + ' ms';
      return Number(input.value);
    });
    const total = times.reduce((sum, value) => sum + value, 0);
    const longest = Math.max(...times);
    totals[0].textContent = total + ' ms';
    totals[1].textContent = longest + ' ms';
    root.querySelector('#gain').textContent = (total - longest) + ' ms';
    root.querySelector('#timing').textContent = 'Sequential takes ' + total +
      ' ms. Parallel finishes with the slowest request at ' + longest + ' ms.';
    let start = 0;
    bars.forEach((bar, index) => {
      const duration = times[index % 3];
      const offset = index < 3 ? start : 0;
      bar.getAnimations().forEach(animation => animation.cancel());
      bar.style.marginLeft = offset / total * 100 + '%';
      bar.style.width = duration / total * 100 + '%';
      if (play && !motion.matches) {
        bar.animate([{transform:'scaleX(0)'},{transform:'scaleX(1)'}], {
          duration, delay:offset, fill:'backwards',
        });
      }
      start += duration;
    });
  }
  root.oninput = () => render();
  root.querySelector('#replay').onclick = () => render(true);
  root.querySelector('#restore').onclick = () => {
    inputs.forEach(input => input.value = input.defaultValue);
    render();
  };
  render();
}
