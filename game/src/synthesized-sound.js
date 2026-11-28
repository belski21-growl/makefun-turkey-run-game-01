// Pardon Run — synthesized sound: every effect is WebAudio synthesis, no audio
// files, no network. Gobble, knife whoosh, oven burst, bell, steps, pickup.
export function createSynthesizedSound() {
  let ctx = null;
  function ensure() {
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      ctx = new AudioCtx();
    }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }
  function tone(freq, dur, type, vol, slideTo) {
    const ac = ensure();
    if (!ac) return;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, ac.currentTime);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, ac.currentTime + dur);
    gain.gain.setValueAtTime(vol || 0.2, ac.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + dur);
    osc.connect(gain).connect(ac.destination);
    osc.start();
    osc.stop(ac.currentTime + dur);
  }
  function noise(dur, vol, filterFreq) {
    const ac = ensure();
    if (!ac) return;
    const len = Math.floor(ac.sampleRate * dur);
    const buffer = ac.createBuffer(1, len, ac.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const src = ac.createBufferSource();
    src.buffer = buffer;
    const filter = ac.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = filterFreq || 1200;
    const gain = ac.createGain();
    gain.gain.value = vol || 0.25;
    src.connect(filter).connect(gain).connect(ac.destination);
    src.start();
  }
  return {
    unlock() {
      ensure();
    },
    playGobble() {
      tone(320, 0.12, 'sawtooth', 0.16, 180);
      setTimeout(() => tone(280, 0.1, 'sawtooth', 0.14, 200), 110);
      setTimeout(() => tone(360, 0.16, 'sawtooth', 0.16, 160), 220);
    },
    playKnifeWhoosh() {
      noise(0.28, 0.3, 2600);
    },
    playOvenBurst() {
      noise(0.5, 0.35, 700);
      tone(90, 0.4, 'sine', 0.2, 50);
    },
    playPardonBell() {
      tone(660, 1.6, 'sine', 0.28);
      tone(990, 1.4, 'sine', 0.16);
      tone(1320, 1.1, 'sine', 0.1);
    },
    playStep() {
      noise(0.05, 0.08, 500);
    },
    playPickup() {
      tone(660, 0.09, 'triangle', 0.2);
      setTimeout(() => tone(990, 0.14, 'triangle', 0.2), 90);
    },
    playHurt() {
      tone(220, 0.25, 'square', 0.18, 110);
    },
    playHide() {
      tone(440, 0.12, 'sine', 0.12, 660);
    },
    playSoftNote(freq, dur) {
      tone(freq, dur, 'triangle', 0.07);
    },
  };
}
