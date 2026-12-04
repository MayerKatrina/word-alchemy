# Word Alchemy

Brew compound words from word parts — in the cauldron, not the dictionary.

An original browser word game built for the make.fun bounty
**“Build a Word Game People Want to Play”**
(`u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01`).

## How it plays

Each round gives you a **clue** (a definition) and 6–7 word-part tiles.
Combine 2 parts (3 parts in the last three rounds) to brew the target
compound word, then press **BREW**.

The twist: some part pairs brew a **real word that is not the answer**
— a *false friend* (sun + light = “sunlight”, but the clue wanted
“sunflower”). Brewing a false friend costs one of your 3 flasks, and the
game tells you what happened. A wrong brew or a timeout costs a flask too;
lose all 3 and the cauldron cools.

- 8 rounds per game: rounds 1–5 are two-part (30 s each), rounds 6–8 are
  three-part (45 s each). The three-part words are hyphenated compounds
  like jack-o-lantern and forget-me-not.
- Correct brew: 100 points + 5 points per second left on the clock.
- After a failed brew the game gives a hint (first letter + letter count).
- End screen: final score, a rank (Puddle Stirrer → Apprentice Alchemist →
  Journeyman Brewer → Master Brewer → Grand Word Alchemist), the words you
  brewed, and your best score (kept in localStorage).
- Controls: click tiles, or keys 1–7 to pick parts, Enter to brew,
  Backspace to clear. Click a filled slot to take its part back.

## How to test

Node **22** or later is required (the grader runs Node 22.23.4; the entry
program uses only the Node standard library and erasable TypeScript).

### Play it in a browser

```sh
node serve.ts
# open http://localhost:8080
```

Or open `game/index.html` directly in desktop Chrome — the game is fully
offline, every reference is a file inside `game/`.

### Run the entry program

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
# writes out/game/, out/screenshots/ and out/dossier.json
```

Running it twice produces byte-identical output (deterministic: no clock,
no randomness, no network).

### Screenshot scenes

`shots.json` lists the four staged scenes, each a real game state frozen
in place (`?shot=start|play|brew|end&seed=1`):

| shot | shows |
| --- | --- |
| `1-start.jpg` | title screen with the rules |
| `2-play.jpg` | a round in progress, one part placed |
| `3-brew.jpg` | the moment a brew lands, banner up |
| `4-end.jpg` | the end screen: score, rank, brewed words |

## Layout

```
main.ts            entry program (Node 22, stdlib only)
serve.ts           tiny local static server for game/
LICENSE            MIT
README.md          this file
SUBMIT.md          submission checklist
BUILDLOG.md        build log
shots.json         screenshot scenes
vendor/
  makefun-game.ts  vendored make.fun library, exactly as provided by the kit
game/
  index.html       the page
  style.css        the look
  src/
    words.js       30 rounds of word data (24 two-part + 6 three-part),
                   each with decoys and hand-verified false friends
    config.js      tuning: rounds, clocks, points, palette
    random.js      seeded random (mulberry32) + shuffle/draw
    state.js       the rules, as pure functions (DOM-free, testable in Node)
    render.js      everything the player sees, drawn from the state
    input.js       mouse + keyboard input
    shots.js       staged scenes for the screenshots
    main.js        boot, clock, advance-after-brew timing
screenshots/      4 real renders of the game (first by name is the cover)
```

## Notes

- No network at runtime: no fonts, no images, no requests — the only
  artwork is an inline SVG flask and CSS.
- The game code was written fresh for this bounty. It does not reuse the
  kit starter's Block Dodger game, and it does not copy any commercial game.
