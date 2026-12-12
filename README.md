# Neon Cartographer

![make.fun](https://make.fun/badge/best-maze-game-20261212-1200.svg)
![rank](https://make.fun/badge/best-maze-game-20261212-1200/ynn967555/maze-game/rank.svg)
![reward](https://make.fun/badge/best-maze-game-20261212-1200/ynn967555/maze-game/reward.svg)

Entry for make.fun's [Make the best maze game](https://make.fun/bounty/best-maze-game-20261212-1200) bounty.

Chart a fog-covered 25x17 neon maze. Only the cells around you are revealed, and the
**exploration map fills in as you go**. Collect the 3 golden star shards hidden in the
maze to unseal the golden gate in the far corner, then reach it against the clock.
The HUD always shows live **time**, **steps**, shards, explored percentage and level.

![Start](screenshots/01-start.png)
![Exploring](screenshots/02-exploring.png)
![Shards found](screenshots/03-shards-found.png)
![Level complete](screenshots/04-level-complete.png)

## How to play

- **Keyboard:** WASD or arrow keys to move, `N` for a new maze, `P` to save a PNG.
- **Mouse:** click a cell (or click-and-hold toward it) to step that way; on-screen
  buttons start a new maze / next level and save a PNG. Touch taps work too.
- The beacon tells you how many cells away the golden gate is; shards and the gate
  appear on the exploration map once you have explored their cells.
- Finishing a level starts the next seeded maze.

## Run it

Open `game/index.html` in a desktop browser — it is a single self-contained static
file with no build step, no libraries and no network requests.

## make.fun deliverable

`main.ts` (Node 22, standard library only) copies `game/` and `screenshots/` to
`/output` (or `$MAKEFUN_OUTPUT_DIR`) and writes `dossier.json` using
`buildDossier` from the vendored `vendor/makefun-game.ts`, copied unchanged from
the competition kit. Running it twice produces byte-identical output; the
GitHub Actions workflow in `.github/workflows/build-assets.yml` re-downloads the
kit, re-renders the screenshots in Chrome by actually playing the game
(`tools/make-screenshots.mjs`), and verifies that double run.

MIT licensed — see `LICENSE`.
