/**
 * Programmatically generates a clean, dual-tone notification chime
 * using the Web Audio API. Requires no external file assets.
 */
export const playNotificationSound = () => {
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    
    const ctx = new AudioContext();
    
    // Resume audio context if suspended (browser security rules)
    if (ctx.state === 'suspended') {
      ctx.resume();
    }
    
    const playTone = (freq, startTime, duration) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      // Use sine wave for a smooth, gentle chime
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, startTime);
      
      // Gentle fade-out envelope to avoid clicks
      gain.gain.setValueAtTime(0.12, startTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);
      
      osc.start(startTime);
      osc.stop(startTime + duration);
    };

    const now = ctx.currentTime;
    
    // Play a bright, ascending dual-tone chime (C5 to E5)
    playTone(523.25, now, 0.15);       // C5 note
    playTone(659.25, now + 0.08, 0.25);  // E5 note
  } catch (e) {
    console.warn('Audio playback failed or was blocked by browser autoplay policy:', e);
  }
};
