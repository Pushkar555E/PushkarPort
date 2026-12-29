export function setupDemo() {
  const card = document.getElementById('identity');
  card.onclick = () =>
    card.setAttribute('aria-pressed', String(card.getAttribute('aria-pressed') !== 'true'));
  const run = document.getElementById('run');
  const result = document.getElementById('result');
  run.onclick = async () => {
    run.disabled = true;
    result.textContent = 'Running…';
    try {
      const worker = new Worker(new URL('./playground.worker.js', import.meta.url), { type: 'module' });
      const timeout = setTimeout(() => {
        worker.terminate();
        run.disabled = false;
        result.textContent = 'Timed out. Try a shorter example.';
      }, 15000);
      const finish = (message) => {
        clearTimeout(timeout);
        worker.terminate();
        run.disabled = false;
        result.textContent = message;
      };
      worker.onmessage = (event) => finish(event.data);
      worker.onerror = () => finish('Could not load the playground. Please retry.');
      worker.postMessage(document.getElementById('code').value);
    } catch {
      run.disabled = false;
      result.textContent = 'The playground requires Web Workers.';
    }
  };
}
