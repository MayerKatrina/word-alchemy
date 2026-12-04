# BUILDLOG.md — Word Alchemy build log

Build session: Fri 2026-12-04, by a Muse subagent (session started after
the competition opened 2026-12-02 19:40 UTC, so it falls inside the
competition window). The full AI session transcripts for this build are the
proof of authorship the platform asks for; this log is the human-readable
summary of what happened in them.

## What was built

**Word Alchemy** — an original browser word game: brew compound words from
word-part tiles against a clue and a clock. The twist is the *false
friend*: some part pairs brew a real word that is not the answer, and
brewing one costs a flask. 8 rounds per game (5 two-part at 30 s, 3
three-part at 45 s), 3 flasks, points for correct brews plus a time bonus,
hint after a failed brew, ranks on the end screen.

## Files written in this session (all fresh, none copied)

- `game/src/words.js` — 30 rounds (24 two-part + 6 three-part), each with
  clue, parts, 4 decoys, and hand-verified false friends. Every pair inside
  every round was checked by hand: it is the target, a listed false friend
  (or false triple), or no word at all.
- `game/src/config.js` — tuning numbers and palette.
- `game/src/random.js` — seeded random (mulberry32) + shuffle/draw.
- `game/src/state.js` — the rules as pure DOM-free functions (createGame,
  checkBrew, placeTile, brew, timeout, advance, rankFor, …).
- `game/src/render.js` — DOM rendering from state; timer bar updates alone
  every animation frame.
- `game/src/input.js` — mouse clicks + keyboard (1–7, Enter, Backspace).
- `game/src/shots.js` — four staged scenes for screenshots (real game
  states, frozen: no clock, no auto-advance).
- `game/src/main.js` — boot, clock loop, advance-after-brew timing, best
  score in localStorage.
- `game/index.html`, `game/style.css` — page shell and the dark
  alchemist-lab look; no external assets, no network.
- `main.ts` — entry program, written fresh: copies game/ + screenshots/
  to /output (or MAKEFUN_OUTPUT_DIR) and writes dossier.json via the
  vendored library. Deterministic by construction.
- `serve.ts` — tiny local static server for game/ (dev convenience).
- `shots.json` — the four screenshot scenes (`?shot=start|play|brew|end`).
- `LICENSE` — MIT, copyright holder “Word Alchemy” (the starter's
  “Copyright (c) 2026 make.fun” line was NOT kept).
- `README.md`, `SUBMIT.md`, this file.

## Kit material used as provided (not modified)

- `vendor/makefun-game.ts` — copied byte-identical from the bounty kit
  starter (sha256 `dc67187521b24025ff952f8c231485a6eb92d6d71d29edd2a08154ffb4376129`,
  matching kit.json). Not modified.
- The kit's `RULES.txt` / `competition.yaml` were read for the rules; the
  kit starter's Block Dodger game code was NOT reused.

## Verification (Fri 2026-12-04)

- **Logic unit tests** (`/tmp/test-word-alchemy.mjs`, Node): 12/12 passed —
  game structure (8 rounds, 5×30 s + 3×45 s), tile sets are parts + decoys
  with no duplicates, same seed = same game, every round's target brews
  correct and every listed false friend / false triple is detected, no
  unlisted pair is ever reported as a false friend, a full 8-round correct
  playthrough scores 1600 and ends on the end screen, false-friend and
  smoke brews each cost exactly one flask, timeout reveals the answer and
  advances, three wrong brews end the game, rank boundaries, startRun
  keeps the best score.
- **Browser playtest** (headless Chromium 157 via CDP, game loaded over
  `file://` — this Chrome build blocks localhost navigation, so the local
  server was not used for the playtest): title screen renders with the
  rules; all 8 rounds played through the real DOM by mouse clicks brewed
  correctly (basketball, seahorse, lighthouse, firefly, jellyfish,
  merry-go-round, sister-in-law, jack-o-lantern), final score 2225, rank
  Grand Word Alchemist, 8 words brewed; a deliberate false-friend brew
  (“airplane” on the airport round) cost exactly one flask, named the word
  and showed the hint; keyboard input (key 1 places a tile) works.
  **0 console errors, 0 page exceptions.**
- **Screenshots**: 4 real renders of the game at 1280×639 (long side
  ≤1280, short side ≥480), each ≤256 KiB (85,127 / 47,218 / 50,747 /
  43,784 bytes), visually inspected: title with rules, a round in
  progress, the brew moment with banner, the end screen with score, rank
  and brewed words. Taken with headless Chromium; the cover is
  `1-start.jpg`.
- **Determinism**: `main.ts` run twice (MAKEFUN_OUTPUT_DIR=/tmp/out1 and
  /tmp/out2) — `diff -r` reports the trees byte-identical; a third run
  after the final tree change matches too. dossier.json is written with no
  refusals (schema makefun/dossier/v1, cover 0, 4 images, text outline
  44,399 chars < 163,840 cap).
- **Offline**: no external references anywhere under game/ (grep for
  http(s)://, @import, url() — none). game/ totals 43,735 bytes, 10 files;
  index.html 3,180 bytes (cap 1 MiB).
- **Node version note**: the VM has Node v24.22.1; the grader runs Node
  22.23.4. main.ts uses only erasable TypeScript (`import type`, no enums,
  no parameter properties) and the Node standard library, so it runs under
  Node 22 type stripping — but it was **not** executed under Node 22 in
  this VM, because Node 22 is not installed here. Worth one run under
  Node 22 before submitting if a Node 22 machine is handy.
- **Timer fix**: after the first screenshots, the clock bar was hidden on
  the title and end screens (it only belongs to a round in progress) and
  the four screenshots were re-taken.

## Decisions and fixes during the build

- main.js was rewritten once: the first draft had an awkward
  `awaitTimeoutModule` wrapper around the `timeout` import; replaced with
  a plain top-level import.
- render.js slot row: the “+” joiner is now interleaved between every
  pair of slots (first draft only put one after the first slot).
