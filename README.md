# Neon Drift Kart Club

![make.fun](https://make.fun/badge/best-kart-racer-game-20261222-1600.svg)

![rank](https://make.fun/badge/best-kart-racer-game-20261222-1600/NevinZ/neon-drift-kart-club/rank.svg)
![reward](https://make.fun/badge/best-kart-racer-game-20261222-1600/NevinZ/neon-drift-kart-club/reward.svg)

An entry for [Make the best kart racer game](https://make.fun/bounty/best-kart-racer-game-20261222-1600) on make.fun.

![Cover — drifting the hairpin on nitro](screenshots/1-cover.jpg)

## The race

Six karts, three laps, one very slippery sunset. You are the pink kart with
the gold arrow; Mia, Leo, Sora, Pip and Zed want the same trophy. The whole
circuit is on one screen — a dusk grand-prix loop with red-and-white kerbs,
tyre walls, a floodlit grandstand, an infield pond and neon billboards — so
you can always see the rival you are hunting.

- **Drive** with `W A S D` or the arrow keys. Brake/reverse with `S` / `↓`.
- **Drift** with `Space` / `Shift` through the hairpins: sliding charges a
  boost meter, and releasing the drift fires it, tyre smoke and all.
- **N₂O cans** scattered on the racing line give a nitro burst with a blue
  flame trail. The AI hunts them too.
- **Oil slicks** spin you out if you clip one at speed. Grass is slow, tyre
  stacks and barriers are solid, and kart-on-kart shoving is encouraged.
- The AI takes racing lines, drifts the sharp corners, dodges oil and
  rubber-bands just enough to keep the pack honest — but it can be beaten.
- Live HUD: lap and position, full standings, race/last/best lap timing,
  speedometer, nitro/drift meter and a circuit minimap with every kart.
- 3-2-1-GO start lights, final-lap bell, chequered-flag results table with
  medals and times, and one-click rematch (`R` or the button).
- Every sound is synthesised with WebAudio — engine note that climbs with
  speed, drift squeal, nitro whoosh, crashes, countdown beeps and a victory
  fanfare. `M` or the on-screen button mutes.

## Screenshots

![On the grid under the start lights](screenshots/2-grid.jpg)

![Pack fight down the start straight](screenshots/3-race.jpg)

![Chequered flag and final standings](screenshots/4-finish.jpg)

## Running it

The game is a single static file with no dependencies and no network calls:
open `game/index.html` in a desktop browser, or serve the folder with any
static file server. `main.ts` is the make.fun entry point — it copies
`game/` and `screenshots/` to the output directory and builds
`dossier.json` with the vendored library in `vendor/`.

Deterministic screenshot poses are available via `?shot=cover`, `?shot=grid`,
`?shot=race` and `?shot=finish` (see `shots.json`); without the parameter it
is the full playable game.
