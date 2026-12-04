// Word Alchemy — staged scenes for the screenshots.
// Each scene is a real game state (built by the same createGame the player
// gets), frozen in place: no clock, no auto-advance. The seed keeps the
// rounds and tiles identical every time the scene is shot.

import { createGame, currentRound } from "./state.js";

export function stageShot(name, seed) {
  const state = createGame(seed);
  // A lived-in best score, so the title screen shows one.
  state.best = 740;

  if (name === "play") {
    // Mid-game: third round, one correct part already in the first slot.
    state.screen = "play";
    state.roundIndex = 2;
    state.score = 250;
    state.timeLeft = 18;
    const round = currentRound(state);
    state.slots = [round.tiles.indexOf(round.parts[0])];
    return { state, frozen: true };
  }

  if (name === "brew") {
    // The moment a brew lands: both parts in the slots, banner up.
    state.screen = "play";
    state.roundIndex = 1;
    state.score = 425;
    state.timeLeft = 24;
    const round = currentRound(state);
    state.slots = round.parts.map((part) => round.tiles.indexOf(part));
    state.feedback = { tone: "good", text: `BREWED! ${round.word.toUpperCase()}  +175` };
    state.pending = "advance";
    return { state, frozen: true };
  }

  if (name === "end") {
    // The end of a run: score, rank and the words that were brewed.
    state.screen = "end";
    state.score = 940;
    state.brewed = ["sunflower", "moonlight", "firefly", "notebook", "rainbow", "jack-o-lantern"];
    state.flasks = 1;
    return { state, frozen: true };
  }

  // 'start' or anything else: the title screen, rules and all.
  return { state, frozen: true };
}
