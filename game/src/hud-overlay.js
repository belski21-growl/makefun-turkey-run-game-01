// HUD: 2D overlay driven purely from simulation state. Score, distance, zone, lives, combo,
// decoy button, bell-shard assembly track, and the 1500 m progress bar.
const $ = (id) => document.getElementById(id);

export function createHud() {
  const el = {
    root: $('hud'), score: $('score-val'), dist: $('dist-val'), zone: $('hud-zone'),
    lives: $('hud-lives'), combo: $('combo-val'), decoy: $('hud-decoy'),
    shards: [...document.querySelectorAll('#hud-shards .shard')], bellReady: $('bell-ready'),
    progress: $('progress'),
  };
  let lastLives = -1;

  return {
    show(on) { el.root.classList.toggle('on', on); },
    update(run) {
      el.score.textContent = String(Math.round(run.score)).padStart(6, '0');
      el.dist.textContent = String(Math.floor(run.dist)).padStart(4, '0');
      el.zone.textContent = zoneLabel(run.dist);
      el.combo.textContent = `x${Math.max(1, run.combo)}`;
      if (run.lives !== lastLives) {
        lastLives = run.lives;
        el.lives.innerHTML = '';
        for (let i = 0; i < 3; i++) {
          const d = document.createElement('div');
          d.className = 'life' + (i < run.lives ? '' : ' off');
          el.lives.appendChild(d);
        }
      }
      el.decoy.textContent = `DECOY x${run.decoys}`;
      el.decoy.classList.toggle('dead', run.decoys <= 0);
      el.shards.forEach((s, i) => s.classList.toggle('on', i < run.shards));
      el.bellReady.classList.toggle('on', run.bellAssembled && !run.bellRung);
      el.progress.style.width = `${Math.min(100, (run.dist / 3000) * 100)}%`;
    },
  };
}

export function zoneLabel(dist) {
  if (dist < 600) return 'FARMYARD';
  if (dist < 1200) return 'BARN';
  if (dist < 1800) return 'KITCHEN';
  if (dist < 2400) return 'FOREST';
  return 'MOONRISE GATE';
}
