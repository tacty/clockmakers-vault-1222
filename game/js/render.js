// Canvas rendering of the single workshop room: wall, floor, furniture,
// the three locks and a warm lamp glow. State changes redraw the frame.
function drawRoom(ctx, state, hoverId) {
  const { w, h } = ROOM;
  const wall = ctx.createLinearGradient(0, 0, 0, h);
  wall.addColorStop(0, '#4b3620'); wall.addColorStop(0.72, '#33240f'); wall.addColorStop(0.73, '#241708'); wall.addColorStop(1, '#170e04');
  ctx.fillStyle = wall; ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = 'rgba(0,0,0,.25)';
  for (let x = 0; x < w; x += 88) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 408); ctx.stroke(); }
  for (let i = 0; i < 9; i++) { ctx.fillStyle = i % 2 ? '#2b1c0b' : '#33220e'; ctx.fillRect(0, 408 + i * 17, w, 17); }
  const glow = ctx.createRadialGradient(440, 190, 40, 440, 190, 520);
  glow.addColorStop(0, 'rgba(255,205,110,.34)'); glow.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = glow; ctx.fillRect(0, 0, w, h);
  drawPainting(ctx, state); drawClock(ctx, state); drawSafe(ctx, state);
  drawDesk(ctx, state); drawFern(ctx, state); drawBooks(ctx); drawDoor(ctx, state);
  drawLamp(ctx);
  for (const hs of HOTSPOTS) {
    if (hs.id === hoverId) { ctx.strokeStyle = '#ffe27a'; ctx.lineWidth = 3; ctx.setLineDash([8, 6]);
      ctx.strokeRect(hs.x, hs.y, hs.w, hs.h); ctx.setLineDash([]);
      ctx.fillStyle = '#ffe27a'; ctx.font = 'bold 16px Georgia'; ctx.fillText(hs.label, hs.x + 4, hs.y - 8); }
  }
}
function box(ctx, x, y, w, h, fill, stroke) { ctx.fillStyle = fill; ctx.fillRect(x, y, w, h);
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 3; ctx.strokeRect(x, y, w, h); } }
function drawPainting(ctx, s) {
  const tilt = s.clues.painting ? -0.06 : 0;
  ctx.save(); ctx.translate(191, 153); ctx.rotate(tilt);
  box(ctx, -95, -75, 190, 150, '#1d2b3a', '#c9a24d');
  ctx.fillStyle = '#e8d9a8'; ctx.beginPath(); ctx.arc(38, -34, 24, 0, 7); ctx.fill();
  ctx.fillStyle = '#31465c'; ctx.beginPath(); ctx.moveTo(-95, 75); ctx.lineTo(-30, -8); ctx.lineTo(28, 42); ctx.lineTo(66, 2); ctx.lineTo(95, 75); ctx.fill();
  ctx.fillStyle = '#0f1a26'; for (let i = 0; i < 14; i++) ctx.fillRect(-84 + i * 13, 44 + (i % 3) * 8, 3, 22);
  ctx.restore();
  if (s.clues.painting) { ctx.fillStyle = '#f7ecd2'; ctx.font = 'bold 21px Georgia'; ctx.fillText('11:47', 238, 118); }
}
function drawClock(ctx, s) {
  box(ctx, 402, 58, 76, 238, '#4a2f14', '#c9a24d');
  ctx.fillStyle = '#f7ecd2'; ctx.beginPath(); ctx.arc(440, 104, 31, 0, 7); ctx.fill();
  ctx.strokeStyle = '#3a2a12'; ctx.lineWidth = 3;
  const ang = (mins) => (mins / 60) * Math.PI * 2 - Math.PI / 2;
  ctx.beginPath(); ctx.moveTo(440, 104); ctx.lineTo(440 + 17 * Math.cos(ang(47 / 12 + 55)), 104 + 17 * Math.sin(ang(47 / 12 + 55))); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(440, 104); ctx.lineTo(440 + 26 * Math.cos(ang(47)), 104 + 26 * Math.sin(ang(47))); ctx.stroke();
  box(ctx, 420, 148, 40, 118, 'rgba(180,220,255,.16)', '#8a6a2e');
  ctx.strokeStyle = '#d9a84e'; ctx.beginPath(); ctx.moveTo(440, 150); ctx.lineTo(440, 232); ctx.stroke();
  ctx.fillStyle = '#ffd98a'; ctx.beginPath(); ctx.arc(440, 240, 13, 0, 7); ctx.fill();
  ctx.font = '17px Georgia'; ctx.fillText('11:47', 420, 292);
}
function drawSafe(ctx, s) {
  box(ctx, 622, 96, 150, 150, s.locks.safe ? '#274d2e' : '#3d4652', '#c9a24d');
  ctx.beginPath(); ctx.arc(672, 171, 42, 0, 7); ctx.fillStyle = '#232a33'; ctx.fill();
  ctx.strokeStyle = '#d9a84e'; ctx.lineWidth = 5; ctx.stroke();
  for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3;
    ctx.beginPath(); ctx.moveTo(672, 171); ctx.lineTo(672 + 38 * Math.cos(a), 171 + 38 * Math.sin(a)); ctx.stroke(); }
  box(ctx, 726, 118, 38, 74, '#10161d', '#9fe8a8');
  ctx.fillStyle = '#9fe8a8'; ctx.font = 'bold 13px monospace';
  ctx.fillText(s.locks.safe ? 'OPEN' : '····', 728, 140);
  ctx.fillStyle = '#cfe8d2'; for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++)
    ctx.fillRect(731 + c * 11, 150 + r * 12, 7, 7);
  ctx.font = '22px Georgia'; ctx.fillText(s.locks.safe ? '🔓' : '🔒', 636, 122);
}
function drawDesk(ctx, s) {
  box(ctx, 84, 380, 300, 22, '#5a3d16', '#c9a24d'); box(ctx, 96, 402, 276, 82, '#3d2810', '#8a6a2e');
  box(ctx, 150, 416, 168, 52, s.locks.drawer ? '#274d2e' : '#2c1c09', '#d9a84e');
  ctx.fillStyle = '#ffd98a'; ctx.beginPath(); ctx.arc(234, 442, 9, 0, 7); ctx.fill();
  ctx.font = '20px Georgia'; ctx.fillText(s.locks.drawer ? '🔓 drawer open' : '🔒 locked drawer', 150, 408);
  ctx.font = '30px Georgia'; ctx.fillText('🕯️', 112, 378); ctx.fillText('📐', 318, 378); ctx.fillText('⚙️', 272, 376);
}
function drawFern(ctx, s) {
  ctx.fillStyle = '#7a3b1e'; ctx.beginPath(); ctx.moveTo(458, 452); ctx.lineTo(510, 452); ctx.lineTo(500, 514); ctx.lineTo(468, 514); ctx.fill();
  ctx.strokeStyle = '#3f9e4d'; ctx.lineWidth = 5;
  for (let i = 0; i < 9; i++) { const a = -Math.PI / 2 + (i - 4) * 0.34;
    ctx.beginPath(); ctx.moveTo(484, 452); ctx.quadraticCurveTo(484 + 44 * Math.cos(a), 452 + 62 * Math.sin(a), 484 + 66 * Math.cos(a), 452 + 92 * Math.sin(a) + 26); ctx.stroke(); }
  if (!s.found.brassKey) { ctx.font = '20px Georgia'; ctx.fillText('✨', 502, 448); }
}
function drawBooks(ctx) {
  box(ctx, 556, 330, 130, 150, '#2c1c09', '#8a6a2e');
  const cols = ['#8c3b2e', '#2e5c8c', '#3f7a3a', '#8c6a2e', '#5c2e8c', '#a34d68'];
  for (let shelf = 0; shelf < 3; shelf++) for (let i = 0; i < 6; i++)
    box(ctx, 564 + i * 20, 340 + shelf * 48, 15, 38, cols[(i + shelf) % 6]);
}
function drawDoor(ctx, s) {
  box(ctx, 724, 238, 128, 282, s.locks.door ? '#1d3a24' : '#333c47', '#c9a24d');
  ctx.strokeStyle = '#d9a84e'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(788, 352, 40, 0, 7); ctx.stroke();
  ctx.beginPath(); ctx.arc(788, 352, 24, 0, 7); ctx.stroke();
  ctx.fillStyle = '#ffd98a'; ctx.font = 'bold 22px Georgia';
  ctx.fillText(s.dials.join(' · '), 752, 300);
  ctx.font = '30px Georgia'; ctx.fillText(s.locks.door ? '🔓' : '🔒', 772, 470);
  if (s.locks.door) { const g = ctx.createLinearGradient(724, 0, 852, 0);
    g.addColorStop(0, 'rgba(255,230,160,.0)'); g.addColorStop(1, 'rgba(255,230,160,.75)');
    ctx.fillStyle = g; ctx.fillRect(724, 238, 128, 282); }
}
function drawLamp(ctx) {
  ctx.strokeStyle = '#c9a24d'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(440, 0); ctx.lineTo(440, 34); ctx.stroke();
  ctx.fillStyle = '#ffe9a8'; ctx.beginPath(); ctx.arc(440, 44, 13, 0, 7); ctx.fill();
}
