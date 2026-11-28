# Build log - Pardon Run v3 (3D rebuild, fresh author)

**Competition:** turkey-run-game-01, "Make the best turkey escape game"
**Repo:** https://github.com/belski21-growl/makefun-turkey-run-game-01.git
**Status:** built and validated locally. No commit, bundle or submit performed by builder.
**Build environment:** node v22.23.3, Chromium 154.0.8037.57 headless with
`--enable-unsafe-swiftshader` (software WebGL), no Playwright/Puppeteer installed.

## Skills and versions used

- `makefun` 1.5.234 (skill pack; requirements read from the competition page)
- `makefun_reproduces_ceiling` 1.0.0 (`scripts/ceiling.py`, Gate G and the `*.min.js`
  exclusion rule)

## Steps completed

1. Tooling check: node v22.23.3, Chromium 154.0.8037.57 available.
2. WebGL trivial test before any gameplay work: a three.js r180 page rendered a lit box
   in headless Chromium, DOM readback `WEBGL OK renderer=true v=180`, screenshot showed
   the rendered shape. PASS, so the 3D route was safe to continue.
3. Vendored Three.js r180 as minified files only:
   - `game/vendor/three.core.min.js` 381,124 B, 6 lines
   - `game/vendor/three.module.min.js` 338,908 B, 6 lines
   An import map maps `three` to the module build, which imports the core build.
4. Reproduces ceiling checked before gameplay was built and again at the end:
   authored 1,500 lines, 12 min.js lines excluded, denominator 1,500, ceiling 100.0%,
   Gate G PASS, site minimum PASS. No non-minified vendored library is shipped.
5. Cover built and eye-checked first, at 768x480 and at strip scale, before the rest of
   the game. The early probes failed on bell readability and lane separation; the final
   staging brings the gate in, drops it clear of the title banners, enlarges the bell to a
   dome + flared skirt + lip + clapper silhouette, and pulls the camera back so the turkey
   is fully in frame.
6. Fresh repo cloned. All v2 game sources were deleted without being read; the v2 build
   log, brief, review and reference images were the only specification used. Every line of
   `game/src/` was written in this session with file tools.
7. Game authored as 14 focused ES modules in `game/src/` (1,500 lines):
   `simulation-core`, `world-stage`, `track-lanes`, `zone-palettes`, `voxel-kit`,
   `turkey-model`, `farmer-model`, `obstacle-models`, `pickup-models`, `hud-overlay`,
   `synth-audio`, `input-keyboard`, `shot-staging`, `main`.
8. Mechanics ported from the v2 spec: 5 zones x 600 m = 3,000 m (farmyard, barn, kitchen,
   forest, moonrise gate), 7 obstacle kinds, 5 pickup kinds, farmer chase with search,
   patrol, decoy and repelled states, hiding spots, near-miss combo to x8, 3 lives,
   full HUD, title, ESCAPED and CAUGHT cards, restart, synthesized WebAudio, 0 network.
9. One new differentiator only, per brief: bell-shard assembly. Three shards form a bell in
   the HUD; E rings it and repels the farmer from a distance.
10. Deterministic simulation at 60 fps with fixed seeds, then staged screenshots that
    replay that simulation to a distance and freeze the frame. No number on screen is typed
    by hand.

## Simulation results (`node sim-run.js`, 60 fps, GOAL_M 3000)

| run | result | time | distance | score | lives | combo | near miss | corn | bell |
|---|---|---|---|---|---|---|---|---|---|
| seed 1 | ESCAPED | 362.3 s | 3,000 m | 62,371 | 3 | x8 | 149 | 210 | yes |
| seed 2 | ESCAPED | 362.3 s | 3,000 m | 61,931 | 3 | x8 | 146 | 198 | yes |
| seed 3 | ESCAPED | 362.3 s | 3,000 m | 60,971 | 3 | x8 | 146 | 188 | yes |
| seed 1 idle | CAUGHT | 10.6 s | 88 m | 1,057 | 2 | x0 | 0 | 0 | no |

Intermediate seed 1 frames used by staged shots (`node sim-marks.js`):
- 1,500 m: score 28,111, lives 3, combo x8, 76 near misses, 112 corn
- 2,790 m: score 52,411, lives 3, combo x8, 141 near misses, 198 corn

Shard pickups occur at 360 m, 763 m and 806 m.

## Screenshots

`shots.json` maps `?shot=start|play|gate|escaped&seed=1` to the four files. Each is a real
1280x800 headless Chromium render of this code, under the 256 KiB cap.

| file | bytes | sha256 |
|---|---|---|
| screenshots/1-start.png | 199,497 | a02e6a0eba629d119c61635cab9c78ae25b5c343ee898a61e1c5613a5c96f5a6 |
| screenshots/2-gameplay-hud.png | 133,134 | 8c35733a537a5666116ff2de3dc52a64c88d0647ca56dbe8eb82083f442eb4ee |
| screenshots/3-moonrise-gate.png | 146,912 | 4c2df620686e643947e2f1ed8d68e59e48c7fa917eb0a537a79fb020dceed60b |
| screenshots/4-end-escaped.png | 157,397 | 40b52abd2cf6dcd4bd07790cda48ded4b142b0b8c116a0566fa8da6ae0334fb1 |

Visual read of each frame (checked with a vision pass at full size, 768x480 and strip):
- `1-start`: PARDON RUN lockup, Wattle in the foreground seen from behind with the head and
  tail fan reading as a bird, the farmer fully in frame to the left, three lanes converging,
  and the golden bell hanging whole under the gate, clear of the title banners.
- `2-gameplay-hud`: kitchen zone at 1,500 m, chase camera behind Wattle, farmer behind and
  right, obstacles standing in the lanes ahead, full HUD (score 028111, 1500 m, KITCHEN,
  lives, COMBO x8, DECOY x2, BELL x3).
- `3-moonrise-gate`: night palette, golden rails converging on the Moonrise Gate, the bell
  reading with dome, skirt, rim and clapper, HUD at 2,790 m and 052411.
- `4-end-escaped`: ESCAPED! card, "Wattle rang the Pardon Bell and is free!", FINAL SCORE
  062371, stats line "Best combo x8 - 149 near misses - 210 corn", restart prompt.

## Validation

- `node --check` on all 14 modules: PASS.
- Grader-style entrypoint with no arguments: `MAKEFUN_OUTPUT_DIR=out node main.ts`,
  exit 0 in 3.8 s, two runs byte-identical,
  sha256 b95ef7bdf7dafa18dbc3aba05d41bdd2da85b9f58561a2fae06eb09f0bf1bed2.
- Dossier text 68,479 chars (cap 163,840); 4 images, largest 199,497 B (cap 262,144).
- Console on all four staged shots: no Uncaught, TypeError or SyntaxError, no failed
  module loads. Only Benign GL "ReadPixels stall" performance messages.
- `game/` network grep: zero matches in authored code. The only URL string in the tree is
  inside the vendored three.js itself.
- `vendor/makefun-game.ts` copied unchanged from the kit,
  sha256 dc67187521b24025ff952f8c231485a6eb92d6d71d29edd2a08154ffb4376129.
- README carries three live badges and the bounty link; LICENSE is MIT.

## Fixes made during visual review

- Turkey and farmer were modelled facing -Z while the track runs toward +Z, so the chase
  camera saw the bird head-on running backwards. Both now face down-track, with the turkey
  held at a slight three-quarter back angle so the head reads as a bird.
- Obstacles and pickups were placed at `-dz`, putting the whole event field behind the
  camera. They now use `+dz` and appear ahead in the lanes.
- The tail fan was tall enough to hide the head from behind; it is lower and wider now.
- The bell was a plain cylinder that read as a glow blob; it now has a dome, flared skirt,
  lip ring and clapper, and the start shot drops the gate clear of the title banners.

## Deliberate non-actions

No commit, no bundle, no push, no submit. Submission is a separate coordinator/user
decision. No v2 source file was opened; v2 files were deleted from the working tree
unread.
