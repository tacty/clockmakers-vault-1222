// Main loop and UI wiring: canvas clicks, inventory, keypad/dial panels,
// timer, hints, win overlay, and deterministic ?shot= scenes for screenshots.
const canvas = document.getElementById('scene');
const ctx = canvas.getContext('2d');
let state = freshState();
let hoverId = null, panelKind = null, timerId = null;

function toast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg; el.style.opacity = 1;
  clearTimeout(toast._t); toast._t = setTimeout(() => el.style.opacity = 0, 2600);
}
function render() {
  drawRoom(ctx, state, hoverId);
  document.getElementById('locks').textContent =
    `${'🔓'.repeat(locksOpened(state))}${'🔒'.repeat(3 - locksOpened(state))} ${locksOpened(state)}/3 locks`;
  const inv = document.getElementById('inventory');
  inv.innerHTML = '';
  for (let i = 0; i < 4; i++) {
    const id = state.inventory[i];
    const d = document.createElement('div');
    d.className = 'slot' + (id && state.selected === id ? ' sel' : '');
    d.innerHTML = id ? `${ITEMS[id].icon}<small>${ITEMS[id].name}</small>` : '';
    if (id) d.onclick = () => { ensureAudio(); sfx.click();
      state.selected = state.selected === id ? null : id;
      toast(state.selected ? `Selected: ${ITEMS[id].name} — click where to use it` : 'Put away'); render(); };
    inv.appendChild(d);
  }
  const lockLabels = { drawer: 'Desk drawer — brass keyhole', safe: 'Wall safe — 4-digit keypad', door: 'Vault door — 3-dial combination' };
  for (const name of ['drawer', 'safe', 'door']) {
    document.getElementById('lock-' + name).textContent =
      (state.locks[name] ? '🔓 ' : '🔒 ') + lockLabels[name];
  }
  renderPanel();
}
function renderPanel() {
  const p = document.getElementById('panel');
  if (panelKind === 'keypad') {
    p.innerHTML = `<b>🔢 Wall safe keypad</b><div class="display">${(state.keypadEntry + '····').slice(0, 4)}</div>
      <div class="keypad">${[1,2,3,4,5,6,7,8,9,'C',0,'⌫'].map(d =>
        `<button data-key="${d}">${d}</button>`).join('')}</div>`;
    p.querySelectorAll('[data-key]').forEach(b => b.onclick = () => {
      ensureAudio(); sfx.click();
      apply(pressKeypad(state, b.dataset.key === '⌫' ? 'C' : b.dataset.key)); });
  } else if (panelKind === 'dials') {
    p.innerHTML = `<b>🎛 Vault door dials</b> ${state.dialsOiled ? '' : '(rusty — select the oil can, then turn)'}
      <div class="dials">${state.dials.map((v, i) =>
        `<div class="dial"><button data-d="${i}:1">▲</button><b>${v}</b><button data-d="${i}:-1">▼</button></div>`).join('')}</div>`;
    p.querySelectorAll('[data-d]').forEach(b => b.onclick = () => {
      ensureAudio(); const [i, d] = b.dataset.d.split(':').map(Number);
      apply(turnDial(state, i, d)); });
  } else {
    p.innerHTML = '<b>🔍 Inspect</b><br>Click the painting, clock, safe, desk, fern, bookshelf or vault door.';
  }
}
function apply(result) {
  if (!result) return;
  if (result.sfx) sfx[result.sfx]();
  if (result.message) toast(result.message);
  if (result.note) document.getElementById('notebook').innerHTML = result.note;
  if ('panel' in result) panelKind = result.panel;
  render();
  if (state.won) showWin();
}
function hotspotAt(x, y) {
  return HOTSPOTS.find(hs => x >= hs.x && x <= hs.x + hs.w && y >= hs.y && y <= hs.y + hs.h);
}
canvas.addEventListener('mousemove', (e) => {
  const r = canvas.getBoundingClientRect();
  const hs = hotspotAt(e.clientX - r.left, e.clientY - r.top);
  const id = hs ? hs.id : null;
  if (id !== hoverId) { hoverId = id; render(); }
});
canvas.addEventListener('click', (e) => {
  ensureAudio(); startTimer();
  const r = canvas.getBoundingClientRect();
  const hs = hotspotAt(e.clientX - r.left, e.clientY - r.top);
  if (!hs || state.won) return;
  sfx.click(); apply(inspect(state, hs.id));
});
function fmt(s) { return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`; }
function startTimer() {
  if (state.started) return; state.started = true;
  timerId = setInterval(() => {
    if (state.won) return clearInterval(timerId);
    state.secondsLeft = Math.max(0, state.secondsLeft - 1);
    document.getElementById('timer').textContent = '⏱ ' + fmt(state.secondsLeft);
    if (state.secondsLeft === 0) { clearInterval(timerId); toast('The lamp dies… restart and try again!'); }
  }, 1000);
}
function showWin() {
  const used = ROOM.timeLimit - state.secondsLeft;
  const ov = document.getElementById('overlay');
  ov.style.display = 'flex';
  ov.innerHTML = `<div class="card"><h1>🌅 YOU ESCAPED!</h1>
    <p>The Clockmaker's Vault opens to the dawn.</p>
    <p>⏱ ${fmt(used)} · 💡 ${state.hintsUsed} hints · 🔓 3/3 locks</p>
    <button onclick="location.reload()">Play again</button></div>`;
}
document.getElementById('hintBtn').onclick = () => {
  ensureAudio(); state.hintsUsed++;
  const idx = Math.min(state.hintsUsed - 1, HINTS.length - 1);
  document.getElementById('notebook').innerHTML = '💡 ' + HINTS[idx]; toast('Hint written in the notebook');
};
document.getElementById('resetBtn').onclick = () => location.reload();
document.addEventListener('keydown', (e) => { if (e.key.toLowerCase() === 'h') document.getElementById('hintBtn').click(); });

// Deterministic scenes for screenshots: ?shot=cover|keypad|title|win
const shot = new URLSearchParams(location.search).get('shot');
if (shot === 'cover' || shot === 'keypad') {
  state.found = { brassKey: true, gear: true, oilCan: true, note: true };
  state.inventory = ['brassKey', 'gear', 'oilCan', 'note'];
  state.locks.drawer = true; state.clues.painting = true; state.clues.clock = true;
  state.selected = 'oilCan'; state.secondsLeft = 487;
  document.getElementById('timer').textContent = '⏱ 08:07';
  document.getElementById('notebook').innerHTML = CLUES.painting;
  if (shot === 'keypad') { panelKind = 'dials'; state.dials = [7, 3, 0]; state.dialsOiled = true; hoverId = 'door'; }
  else { panelKind = 'keypad'; state.keypadEntry = '11'; hoverId = 'safe'; }
} else if (shot === 'win') {
  state.locks = { drawer: true, safe: true, door: true };
  state.dials = [7, 3, 9]; state.dialsOiled = true; state.won = true;
  state.inventory = ['brassKey', 'gear', 'oilCan', 'note'];
  state.found = { brassKey: true, gear: true, oilCan: true, note: true };
  state.secondsLeft = 372; document.getElementById('timer').textContent = '⏱ 06:12';
  render(); showWin();
} else if (shot === 'title') {
  const ov = document.getElementById('overlay');
  ov.style.display = 'flex';
  ov.innerHTML = `<div class="card"><h1>🕰 THE CLOCKMAKER'S VAULT</h1>
    <p>One room. Three locks. Ten minutes to dawn.</p>
    <p>🔒 Desk drawer · 🔢 Safe keypad · 🎛 Vault dials</p>
    <button>Begin escape</button></div>`;
}
render();
