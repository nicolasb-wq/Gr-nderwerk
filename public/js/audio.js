// Dezentes Web-Audio-Feedback (jederzeit per Button stummschaltbar)
let audioCtx = null;
let soundEnabled = true;

export function isSoundEnabled() {
  return soundEnabled;
}

export function toggleSound() {
  soundEnabled = !soundEnabled;
  return soundEnabled;
}

function ensureCtx() {
  if (!soundEnabled) return null;
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return null;
  if (!audioCtx) audioCtx = new AudioContextClass();
  if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
  return audioCtx;
}

export function playTone(type = 'click', streak = 0) {
  const pitch = 1 + Math.min(0.35, Math.max(0, Number(streak) || 0) * 0.035);
  const ctx = ensureCtx();
  if (!ctx) return;
  const now = ctx.currentTime;

  const playNote = (freq, start, dur, wave = 'sine', gainVal = 0.06) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = wave;
    osc.frequency.setValueAtTime(freq, start);
    gain.gain.setValueAtTime(gainVal, start);
    gain.gain.exponentialRampToValueAtTime(0.001, start + dur);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + dur);
  };

  if (type === 'click') {
    playNote(520, now, 0.06, 'triangle', 0.045);
  } else if (type === 'action') {
    playNote(440, now, 0.08, 'triangle', 0.05);
    playNote(660, now + 0.06, 0.11, 'triangle', 0.05);
  } else if (type === 'month') {
    playNote(392 * pitch, now, 0.1, 'sine', 0.06);
    playNote(494 * pitch, now + 0.08, 0.1, 'sine', 0.06);
    playNote(587 * pitch, now + 0.16, 0.18, 'sine', 0.07);
  } else if (type === 'warn') {
    playNote(240, now, 0.14, 'sawtooth', 0.04);
    playNote(195, now + 0.12, 0.18, 'sawtooth', 0.04);
  } else if (type === 'win') {
    playNote(523, now, 0.12, 'triangle', 0.07);
    playNote(659, now + 0.1, 0.12, 'triangle', 0.07);
    playNote(784, now + 0.2, 0.14, 'triangle', 0.07);
    playNote(1046, now + 0.32, 0.28, 'triangle', 0.08);
  }
}
