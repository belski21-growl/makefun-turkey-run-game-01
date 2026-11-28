# makefun-turkey-run-game-01
[![make.fun · turkey-run-game-01](https://make.fun/badge/turkey-run-game-01.svg)](https://make.fun/bounty/turkey-run-game-01?utm_source=github&utm_medium=readme&utm_campaign=turkey-run-game-01)
[![rank](https://make.fun/badge/turkey-run-game-01/belski21-growl/makefun-turkey-run-game-01/rank.svg)](https://make.fun/bounty/turkey-run-game-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=turkey-run-game-01)
[![reward](https://make.fun/badge/turkey-run-game-01/belski21-growl/makefun-turkey-run-game-01/reward.svg)](https://make.fun/bounty/turkey-run-game-01?utm_source=github&utm_medium=readme&utm_campaign=turkey-run-game-01)

## Pardon Run — Wattle's 1,200 m Escape to the Pardon Bell

Wattle the turkey has one job on Thanksgiving morning: run 1,200 metres from
the farmyard, through the barn and the kitchen, to the forest gate — and ring
the Pardon Bell before the farmer catches him.

**What is in the game**

- **Farmer AI, three modes** — *chase* when he sees you, *search* when you
  hide (he stomps to your last hiding spot and pokes around), *patrol/corner*
  when he loses you, cutting the corner near each zone gate.
- **Hiding spots** — duck (↓) inside hay bales, pumpkins and crates to break
  the farmer's trail. Stay too long and he finds you.
- **6 obstacles** — fences to jump, bursting ovens, falling carving knives,
  knives the farmer throws, mud puddles that slow you to a waddle, and
  rolling pins.
- **4 pickups** — corn (+50 score), golden feathers (+1 life, max 3), gravy
  shield (absorbs one hit), bell shards (3 = +500 bonus).
- **Near-miss combo up to x8** — slip past a hazard close enough to feel it
  and the combo climbs; get hit and it resets.
- **HUD** — score, distance in metres, 3 lives, zone name, combo, shield and
  bell-shard pips, plus a progress bar to the bell.
- **Screens** — title screen, gameplay, ESCAPED (the bell rings) and CAUGHT
  end screens, restart with R or a click.
- **Sound** — 100% synthesized WebAudio: gobbles, knife whooshes, oven
  bursts, the pardon bell, footsteps, pickups, and a quiet autumn folk loop.
- **Art** — everything drawn in code on canvas; no image or audio files, no
  network at runtime.

**Controls**

- `Space` / `↑` — jump (also starts the game)
- `↓` — hide in a hay bale, pumpkin or crate (hold near one)
- `Enter` — start · `R` — restart · `P` — pause · mouse click — buttons / jump

## How to run

```sh
node serve.ts
# open http://localhost:8080
```

Play in desktop Chrome. No build step, no network: `game/index.html` plus its
own files under `game/` is the whole game.

Staged screenshots (deterministic, seed 1):

```sh
http://localhost:8080/?shot=start&seed=1   # title screen
http://localhost:8080/?shot=play&seed=1    # gameplay + HUD
http://localhost:8080/?shot=chase&seed=1   # farmer chase + near-miss combo
http://localhost:8080/?shot=end&seed=1     # ESCAPED end screen
```

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, stdlib only) copies `game/` and `screenshots/` to the
output directory and writes `dossier.json` with `buildDossier` from
`vendor/makefun-game.ts` (kit copy, unchanged).

## License

MIT — see [LICENSE](LICENSE).
