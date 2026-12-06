// Letterloom — a few small sounds, made with the Web Audio oscillator, no files.
// One file, one job: the game's clicks and chimes. Silent until the player
// first interacts, and a mute button turns it off.
let context = null;
let muted = false;

export function setMuted(value) {
  muted = value;
}

export function isMuted() {
  return muted;
}

function tone(frequency, duration, type, volume) {
  if (muted) return;
  try {
    context ??= new (window.AudioContext || window.webkitAudioContext)();
    if (context.state === 'suspended') void context.resume();
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = type;
    oscillator.frequency.value = frequency;
    gain.gain.setValueAtTime(volume, context.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + duration);
    oscillator.connect(gain).connect(context.destination);
    oscillator.start();
    oscillator.stop(context.currentTime + duration);
  } catch {
    // No audio on this machine: the game plays on silently.
  }
}

export function clickSound() {
  tone(620, 0.06, 'sine', 0.08);
}

export function weaveSound(multiplier) {
  tone(523, 0.12, 'triangle', 0.12);
  setTimeout(() => tone(multiplier > 1 ? 784 : 659, 0.16, 'triangle', 0.12), 90);
}

export function errorSound() {
  tone(180, 0.18, 'sawtooth', 0.06);
}

export function winSound() {
  [523, 659, 784, 1047].forEach((frequency, index) => {
    setTimeout(() => tone(frequency, 0.22, 'triangle', 0.12), index * 110);
  });
}
