# The Clockmaker's Vault — Escape Room

[![make.fun · best-escape-room-game-20261221-1600](https://make.fun/badge/best-escape-room-game-20261221-1600.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600?utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600)
[![rank](https://make.fun/badge/best-escape-room-game-20261221-1600/tacty/clockmakers-vault-1222/rank.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600)
[![reward](https://make.fun/badge/best-escape-room-game-20261221-1600/tacty/clockmakers-vault-1222/reward.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600?utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600)

An original escape room game for the make.fun bounty
[Make the best escape room game](https://make.fun/bounty/best-escape-room-game-20261221-1600).
Referral code: `kwg9khhh`.

One locked workshop, shown in a single frame. Three locks stand between
you and dawn: a desk drawer with a brass keyhole, a wall safe with a
4-digit keypad, and a vault door with three rusty combination dials.
Clues hide in plain sight — a tilted painting, a grandfather clock
stopped at 11:47, a torn note in the bookshelf — and everything you
find goes into your inventory and clue notebook.

## How to play

Open `game/index.html` in a desktop browser (or serve `game/` with any
static server). No network requests, no build step.

- **Mouse** inspect the painting, clock, safe, desk, fern, bookshelf, door
- **Select an inventory item**, then click where to use it
- **Keypad / dials** appear in the side panel when you inspect a lock
- **H** or the Hint button writes a hint in the notebook
- Escape within **10:00**; your time and hints are scored at dawn

## Structure

- `game/js/config.js` — room layout, hotspots, items, answers, clues
- `game/js/puzzles.js` — the three-lock puzzle chain and game state
- `game/js/render.js` — canvas rendering of the single room
- `game/js/audio.js` — WebAudio synth clicks, chimes, vault clunk
- `game/js/main.js` — UI wiring, inventory, panels, timer, win screen
