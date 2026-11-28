// Pardon Run — background music: a quiet autumn folk loop, synthesized live
// with soft triangle-wave notes. No audio files, no network.
const MELODY = [
  [392, 0.5], [440, 0.5], [523, 0.5], [440, 0.5],
  [392, 0.5], [330, 0.5], [294, 1.0], [0, 0.5],
  [392, 0.5], [440, 0.5], [587, 0.5], [523, 0.5],
  [440, 0.5], [392, 0.5], [330, 1.0], [0, 0.5],
];

export function createBackgroundMusic(sound) {
  let timer = null;
  let step = 0;
  function note(freq, dur) {
    if (freq === 0) return;
    sound.playSoftNote(freq, dur);
  }
  return {
    start() {
      if (timer) return;
      timer = setInterval(() => {
        const [freq, dur] = MELODY[step % MELODY.length];
        step += 1;
        note(freq, dur);
      }, 500);
    },
    stop() {
      if (timer) clearInterval(timer);
      timer = null;
    },
  };
}
