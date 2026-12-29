import { getQuickJS } from 'quickjs-emscripten';

self.onmessage = async ({data}) => {
  try {
    const engine = await getQuickJS();
    const deadline = performance.now() + 400;
    const value = engine.evalCode(data, {
      memoryLimitBytes: 8 * 1024 * 1024,
      shouldInterrupt: () => performance.now() > deadline,
    });
    self.postMessage('Result → ' + String(JSON.stringify(value) ?? value).slice(0,2000));
  } catch (error) {
    self.postMessage('Check your expression · ' + String(error?.message || error).slice(0,140));
  }
};
