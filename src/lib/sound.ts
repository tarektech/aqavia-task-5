
const AudioContextClass =
  typeof window !== 'undefined'
    ? window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext
    : null;

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (!AudioContextClass) return null;
  if (audioCtx?.state === 'closed') audioCtx = null;
  if (!audioCtx) audioCtx = new AudioContextClass();
  return audioCtx;
}

export async function playAlarmSound(): Promise<void> {
  const ctx = getAudioContext();
  if (!ctx) return;

  if (ctx.state === 'suspended') {
    await ctx.resume();
  }

  const oscillator = ctx.createOscillator();
  const gain = ctx.createGain();

  oscillator.connect(gain);
  gain.connect(ctx.destination);

  oscillator.frequency.value = 800;
  oscillator.type = 'square';
  gain.gain.setValueAtTime(0.3, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.5);

  oscillator.start(ctx.currentTime);
  oscillator.stop(ctx.currentTime + 0.5);
}
