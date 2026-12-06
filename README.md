# Keeper of the Ninth Light

![make.fun bounty](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)
![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/isyaweb-a11y/keeper-of-the-ninth-light/rank.svg)
![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/isyaweb-a11y/keeper-of-the-ninth-light/reward.svg)

A point and click adventure about a dark lamp, a coming storm, and a ferry due
at midnight. Built for the make.fun bounty
[Make the best point and click game](https://make.fun/bounty/best-point-and-click-game-20261206-2000).

Gullharbour, the last evening of autumn. You are Wren, keeper of the Ninth
Light — the last of nine harbour lights, and tonight it is out. The storm is
stacking its clouds, the midnight ferry is already on the water, and your
gran's logbook says it plainly: *oil, trim the wick, then light. In that
order, Wren.*

Four painted rooms — the dock, the keeper's cottage, the tide pools and
Gran's garden, and the lamp room itself — one locked toolbox, one pair of
spectacles at the bottom of a tide pool, a ferryman who remembers kindness,
and a cat who collects her tax.

## How to play

Open `game/index.html` in a desktop browser (or run `node serve.ts` and visit
http://localhost:8080). It plays entirely offline from its own files.

- **Click** to walk and to use things; the sentence line always says what a
  click will do, and the cursor changes with the verb — hand, eye, speech
  bubble, footprints.
- **Right-click** to examine. **Double-click** to hurry.
- Click an item in the satchel, then click where to use it. Items combine,
  too, if you think like a keeper.
- **H** for a hint (Wren thinks about what comes next), **M** for sound,
  arrow keys or WASD to walk, **E** to use what you're pointing at,
  **Tab** to cycle through the things that answer back.

Everything is drawn and sounded in code: the backgrounds are painted at
runtime on canvas, and the waves, the music-box waltz, the gull and the
ship's horn are synthesized with WebAudio. No image files, no audio files,
no network requests.

## Layout

- `game/` — the playable game, plain static files, no build step
  - `game/src/story.js` — items, scenes, hotspots, dialogue, the puzzle chain
  - `game/src/paint-*.js` — one painter per room
  - `game/src/actors.js` — Wren, Bram, Miso the cat, the gull
  - `game/src/ui.js` — satchel, sentence line, speech bubbles, verb cursor
  - `game/src/audio.js` — synthesized waves, waltz and sound effects
  - `game/src/main.js` — the engine: loop, walking, dialogue, interaction
  - `game/src/test-hooks.js` — `?autopilot=1` plays the whole game start to
    ending; `?shot=<name>` stages the screenshots
- `screenshots/` — four real renders of the game
- `main.ts` — hands the game in: copies `game/` and `screenshots/` to the
  output folder and writes the dossier with `vendor/makefun-game.ts`
- `serve.ts` — a tiny local server for playing in the browser

*Nine lights they kept. The ninth keeps us.*
