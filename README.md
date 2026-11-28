# makefun-turkey-run-game-01

[![make.fun · turkey-run-game-01](https://make.fun/badge/turkey-run-game-01.svg)](https://make.fun/bounty/turkey-run-game-01?utm_source=github&utm_medium=readme&utm_campaign=turkey-run-game-01)
[![rank](https://make.fun/badge/turkey-run-game-01/belski21-growl/makefun-turkey-run-game-01/rank.svg)](https://make.fun/bounty/turkey-run-game-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=turkey-run-game-01)
[![reward](https://make.fun/badge/turkey-run-game-01/belski21-growl/makefun-turkey-run-game-01/reward.svg)](https://make.fun/bounty/turkey-run-game-01?utm_source=github&utm_medium=readme&utm_campaign=turkey-run-game-01)

**Pardon Run — Wattle's 1,500 m Escape: 5 Zones, 1 Decoy, 1 Bell.** A complete
turkey escape game for the make.fun turkey-run-game-01 bounty: Wattle the
turkey sprints 1,500 m through farmyard, barn, kitchen, forest and the
moonlit Moonrise Gate to ring the Pardon Bell, chased by a farmer who chases,
searches your last hiding spot and patrols the corner. Dodge fences, bursting
ovens, falling and thrown carving knives, mud puddles, rolling pins and
tumbling hay bales. Grab corn, feathers, gravy shields, bell shards and moon
feathers. **New twist: press C to drop a DECOY TURKEY** — the farmer chases
the straw turkey for 3 seconds while you sprint away (3 per run).

## How to run

```sh
node serve.ts
# open http://localhost:8080 in desktop Chrome
```

No build step, no network: every file loads from `game/` and all art is drawn
in code, all sound is synthesized with WebAudio.

## Controls

- **Space / ↑** — jump (also starts the game)
- **S / ↓** — hide in the nearest hay bale, pumpkin or crate
- **C** — drop a decoy turkey (or click the DECOY button)
- **Enter** — start, **R** — restart, **M** — mute

Near-miss jumps build a combo up to x8. Three feathers are three lives.
Three bell shards rebuild the Pardon Bell for +500.
