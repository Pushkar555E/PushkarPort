const move = document.querySelector('#try-move');
const cancel = document.querySelector('#cancel-move');
const time = document.querySelector('#study-time');
const message = document.querySelector('#move-status');
const steps = [
  ['Preview new time', 'Both start at 6 PM. The meetup is locked.'],
  ['Apply move', 'Preview only. Study at 8 PM and keep the meetup at 6 PM.'],
  ['Undo move', 'Overlap resolved. The study session now starts at 8 PM.'],
];
let step = 0;
function render(next) {
  step = next;
  move.textContent = steps[step][0];
  message.textContent = steps[step][1];
  time.textContent = step ? '8:00 PM' : '6:00 PM';
  cancel.hidden = step !== 1;
}
move.onclick = () => render((step + 1) % steps.length);
cancel.onclick = () => {
  render(0);
  move.focus();
};
