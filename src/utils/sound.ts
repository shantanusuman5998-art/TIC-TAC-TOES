import { PlayerSymbol } from '../types/game';

let audioContext: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') {
    return null;
  }
  const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) {
    return null;
  }
  if (!audioContext) {
    audioContext = new AudioCtx();
  }
  if (audioContext.state === 'suspended') {
    audioContext.resume().catch(() => {});
  }
  return audioContext;
}

function playTone(
  frequency: number,
  duration: number,
  type: OscillatorType = 'sine',
  volume = 0.08,
  delay = 0
): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const startTime = ctx.currentTime + delay;
    const oscillator = ctx.createOscillator();
    const gain = ctx.createGain();

    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, startTime);

    gain.gain.setValueAtTime(0.001, startTime);
    gain.gain.exponentialRampToValueAtTime(volume, startTime + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    oscillator.connect(gain);
    gain.connect(ctx.destination);

    oscillator.start(startTime);
    oscillator.stop(startTime + duration + 0.02);
  } catch {
    // Ignore audio context restrictions gracefully
  }
}

export function playMoveSound(symbol: PlayerSymbol, enabled: boolean): void {
  if (!enabled) return;
  if (symbol === 'X') {
    playTone(520, 0.09, 'triangle', 0.09);
    playTone(680, 0.08, 'sine', 0.05, 0.04);
  } else {
    playTone(420, 0.1, 'sine', 0.09);
    playTone(540, 0.08, 'triangle', 0.05, 0.04);
  }
}

export function playWinSound(enabled: boolean): void {
  if (!enabled) return;
  const notes = [523.25, 659.25, 783.99, 1046.5];
  notes.forEach((freq, idx) => {
    playTone(freq, 0.18, 'triangle', 0.08, idx * 0.08);
  });
}

export function playDrawSound(enabled: boolean): void {
  if (!enabled) return;
  playTone(392, 0.14, 'sine', 0.07, 0);
  playTone(349.23, 0.22, 'sine', 0.07, 0.12);
}

export function playClickSound(enabled: boolean): void {
  if (!enabled) return;
  playTone(620, 0.045, 'sine', 0.04);
}
