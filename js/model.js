import { motion as preference } from './motion.js';
const canvas = document.querySelector('.model-stage canvas');
const ctx = canvas.getContext('2d');
const info = document.getElementById('model-caption');
const intro = info.textContent;
const buttons = [...document.querySelectorAll('.layers button')];
const reduced = preference;
const coarse = matchMedia('(pointer: coarse)');

const initial = -0.62;
let yaw = initial, target = initial, pitch = -0.4, tilt = pitch;
let selected = -1, focus = 0;
let visible = false, frame = 0, lastTime = 0, drag = null, paused = document.documentElement.classList.contains("economy");


function rotate([x, y, z]) {
  const a = x * Math.cos(yaw) + z * Math.sin(yaw);
  const b = z * Math.cos(yaw) - x * Math.sin(yaw);
  return [a, y * Math.cos(pitch) - b * Math.sin(pitch), b * Math.cos(pitch) + y * Math.sin(pitch)];
}

function requestDraw() {
  if (visible && !frame && !document.hidden) frame = requestAnimationFrame(paint);
}
function paint(now) {
  frame = 0;
  if (!visible || document.hidden) return;
  const elapsed = Math.min(50, now - lastTime);
  const auto = !reduced.matches && !paused && !drag;
  if (auto && elapsed < (coarse.matches ? 32 : 22)) return requestDraw();
  lastTime = now;
  if (auto) {

    target += elapsed * .00016;
  }
  const amount = reduced.matches ? 1 : 1 - Math.exp(-elapsed / 95);
  const goal = selected < 0 ? 0 : 1;
  yaw += (target - yaw) * amount;
  pitch += (tilt - pitch) * amount;
  focus += (goal - focus) * amount;
  ctx.clearRect(-220, -180, 440, 360);
  draw();
  if (auto || Math.abs(target-yaw) + Math.abs(tilt-pitch) + Math.abs(goal-focus) > .001) requestDraw();
}
function choose(index) {
  selected = index;
  buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
  info.textContent = buttons[index]?.dataset.description || intro;
  requestDraw();
}
function turn(direction) {
  target += direction * Math.PI / 4;
  requestDraw();
}
buttons.forEach((button, i) => {
  button.setAttribute('aria-pressed', 'false');
  button.onclick = () => choose(i === selected ? -1 : i);
});
document.querySelectorAll('[data-turn]').forEach(button => button.onclick = () => turn(Number(button.dataset.turn)));
document.querySelector('[data-reset]').onclick = () => {
  target = yaw + Math.atan2(Math.sin(initial-yaw), Math.cos(initial-yaw));
  tilt = -.4;

  choose(-1);
};
const pause = document.createElement('button');
pause.className = 'spin-toggle';
pause.onclick = () => {
  paused = !paused;
  pause.textContent = paused ? 'Play' : 'Pause';
  requestDraw();
};
pause.textContent = paused ? 'Play' : 'Pause';
document.querySelector('.model-tools').append(pause);
function motion() {
  pause.hidden = reduced.matches;
  requestDraw();
}
motion();
reduced.addEventListener('change', motion);
canvas.onkeydown = e => {
  if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
  e.preventDefault();
  turn(e.key === 'ArrowLeft' ? -1 : 1);
};
canvas.onpointerdown = e => {
  if (!e.isPrimary || e.button !== 0) return;
  drag = { x: e.clientX, y: e.clientY, yaw, pitch };
  canvas.setPointerCapture(e.pointerId);
};
canvas.onpointermove = e => {
  if (!drag || !e.isPrimary) return;
  target = drag.yaw + (e.clientX - drag.x) * .014;
  tilt = Math.max(-.65, Math.min(.72, drag.pitch + (e.clientY - drag.y) * .009));
  requestDraw();
};
canvas.onlostpointercapture = e => {
  if (e.isPrimary) drag = null;
  requestDraw();
};
new ResizeObserver(([entry]) => {
  const scale = Math.min(2, entry.contentRect.width * Math.min(devicePixelRatio, 2) / 440);
  canvas.width = Math.round(440 * scale);
  canvas.height = Math.round(360 * scale);
  ctx.setTransform(scale, 0, 0, scale, canvas.width / 2, canvas.height / 2);
  requestDraw();
}).observe(canvas);
new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting;
  if (visible) requestDraw();
}).observe(canvas);

document.addEventListener('visibilitychange', requestDraw);

// Render the visible faces of each block from back to front.
const blocks = [];
for (let y = -1; y <= 1; y++)
  for (let x = -1; x <= 1; x++)
    for (let z = -1; z <= 1; z++) blocks.push([x, y, z]);

function draw() {
  const axes = [[1,0,0], [0,1,0], [0,0,1]].map(rotate);
  const faces = axes.map(([x,y,z], i) => {
    const sign = Math.sign(z);
    const u = axes[(i+1)%3], v = axes[(i+2)%3];
    return {
      light: Math.round(16 * Math.abs(z) - sign * (x * 8 + y * 23)),
      corners: [[-1,-1],[1,-1],[1,1],[-1,1]].map(([s,t]) => [
        29 * (sign*x + s*u[0] + t*v[0]), 29 * (sign*y + s*u[1] + t*v[1]),
      ]),
    };
  });
  const cubes = blocks.map(([x,y,z]) => ({
    layer: y+1, point: rotate([x*64, y*(64+focus*28), z*64]),
  })).sort((a,b) => a.point[2] - b.point[2]);
  ctx.lineJoin = 'round';
  for (const {layer,point:[x,y]} of cubes) {
    const hue = [214, 248, 188][layer];
    const muted = selected >= 0 && selected !== layer;
    for (const {light,corners} of faces) {
      const level = (muted ? 17 : 32) + light;
      const gradient = ctx.createLinearGradient(x-26,y-33,x+20,y+34);
      const saturation = muted ? 37 : 85;
      gradient.addColorStop(0, 'hsl('+hue+' '+saturation+'% '+(level+12)+'%)');
      gradient.addColorStop(1, 'hsl('+(hue+10)+' '+saturation+'% '+(level-8)+'%)');
      ctx.beginPath();
      for (const [dx,dy] of corners) ctx.lineTo(x+dx,y+dy);
      ctx.closePath();
      ctx.fillStyle = gradient;
      ctx.fill();
      ctx.lineWidth = selected === layer ? 1.9 : 1.1;
      ctx.strokeStyle = muted ? '#91b3fb70' : '#b7eeffde';
      ctx.stroke();
    }
  }
}
