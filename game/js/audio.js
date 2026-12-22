// Tiny WebAudio synth: clicks, chimes and the vault clunk. No assets.
let audioCtx = null;
function ensureAudio() {
  if (!audioCtx) { try { audioCtx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) {} }
  if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
}
function tone(freq, dur, type, gain, when) {
  if (!audioCtx) return;
  const t = audioCtx.currentTime + (when || 0);
  const osc = audioCtx.createOscillator(), g = audioCtx.createGain();
  osc.type = type || 'sine'; osc.frequency.value = freq;
  g.gain.setValueAtTime(gain || 0.12, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + dur);
  osc.connect(g).connect(audioCtx.destination); osc.start(t); osc.stop(t + dur);
}
const sfx = {
  click: () => tone(880, 0.07, 'triangle', 0.08),
  pickup: () => { tone(660, 0.12, 'sine', 0.12); tone(990, 0.16, 'sine', 0.12, 0.09); },
  unlock: () => { tone(196, 0.25, 'square', 0.07); tone(784, 0.3, 'sine', 0.14, 0.12); tone(1175, 0.4, 'sine', 0.12, 0.24); },
  error: () => tone(160, 0.25, 'sawtooth', 0.07),
  chime: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.5, 'sine', 0.13, i * 0.16)),
};
