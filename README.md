# makefun-turkey-run-game-01

[![make.fun · turkey-run-game-01](https://make.fun/badge/turkey-run-game-01.svg)](https://make.fun/bounty/turkey-run-game-01?utm_source=github&utm_medium=readme&utm_campaign=turkey-run-game-01)
[![rank](https://make.fun/badge/turkey-run-game-01/belski21-growl/makefun-turkey-run-game-01/rank.svg)](https://make.fun/bounty/turkey-run-game-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=turkey-run-game-01)
[![reward](https://make.fun/badge/turkey-run-game-01/belski21-growl/makefun-turkey-run-game-01/reward.svg)](https://make.fun/bounty/turkey-run-game-01?utm_source=github&utm_medium=readme&utm_campaign=turkey-run-game-01)

**Pardon Run: Wattle's 3,000 m Escape.** A fresh 3D rebuild of the turkey escape
game, using Three.js r180 vendored locally as minified files. Wattle sprints
3,000 m down a three-lane track through five zones (farmyard, barn, kitchen,
forest, moonrise gate) to ring the Pardon Bell. A farmer chases in three AI
modes; dodge seven obstacle kinds, collect five pickups. **New third differentiator:
bell-shard assembly** - collect 3 shards to form a bell in the HUD, then ring it
from a distance and knock the farmer back for 3 seconds.

## How to run

```sh
node serve.ts
# open http://localhost:8080 in desktop Chrome
```

No build step, no network at runtime: all art is code-drawn 3D geometry and all
sound is synthesized with WebAudio.

## Controls

- Left / Right arrows (or A / D) - change lanes
- Up arrow / Space (or W) - jump
- Down arrow (or S) - slide
- C - drop a straw decoy turkey (or click the DECOY button), 3 per run
- E - ring the assembled Pardon Bell from afar
- Shift - hide at the nearest spot
- R - restart

Near-miss dodges build a combo up to x8. Three feathers are three lives.
Three bell shards rebuild the Pardon Bell and unlock the distant ring.

## Deterministic staged shots

The four screenshots are real headless-Chromium renders of the game at 1280x800,
staged by `?shot=start|play|gate|escaped&seed=1`. Staged score and distance are
replayed from the simulation the auto-player uses, so they are honest sim numbers.
See `shots.json` and `build-log.md`.
