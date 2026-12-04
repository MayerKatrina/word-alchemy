// Word Alchemy — the rules, as pure functions over a plain state object.
// Nothing here touches the DOM, so the same code can be tested in Node.
// Screens: 'title' | 'play' | 'end'.

import {
  FLASKS,
  POINTS_BREW,
  POINTS_PER_SECOND,
  ROUNDS_THREE_PART,
  ROUNDS_TWO_PART,
  TIME_THREE_PART,
  TIME_TWO_PART,
} from "./config.js";
import { createRandom, draw, shuffle } from "./random.js";
import { RANKS, THREE_PART_ROUNDS, TWO_PART_ROUNDS } from "./words.js";

/** Build a fresh game: five two-part rounds, then three three-part rounds. */
export function createGame(seed) {
  const random = createRandom(seed);
  const picked = [
    ...draw(TWO_PART_ROUNDS, ROUNDS_TWO_PART, random),
    ...draw(THREE_PART_ROUNDS, ROUNDS_THREE_PART, random),
  ];
  const rounds = picked.map((round) => {
    const slots = round.parts.length;
    return {
      ...round,
      tiles: shuffle([...round.parts, ...round.decoys], random),
      slots,
      time: slots === 2 ? TIME_TWO_PART : TIME_THREE_PART,
    };
  });
  return {
    screen: "title",
    roundIndex: 0,
    rounds,
    score: 0,
    flasks: FLASKS,
    brewed: [],
    slots: [],
    feedback: null,
    timeLeft: rounds[0].time,
    failedThisRound: false,
    pending: null, // 'advance' | 'over' | null — set after a brew or a timeout
    best: 0,
  };
}

export function currentRound(state) {
  return state.rounds[state.roundIndex];
}

function sameParts(a, b) {
  if (a.length !== b.length) return false;
  const sortedA = [...a].sort();
  const sortedB = [...b].sort();
  return sortedA.every((value, i) => value === sortedB[i]);
}

/**
 * What a pick of parts brews. Order never matters: the parts are what counts.
 * - 'correct': the clue's word.
 * - 'falseTriple': a whole three-part word that is real but not the answer.
 * - 'falseFriend': two of the picked parts brew a real word, but not the answer.
 * - 'smoke': no word at all.
 */
export function checkBrew(round, picked) {
  if (sameParts(picked, round.parts)) return { kind: "correct", word: round.word };
  for (const triple of round.falseTriples ?? []) {
    if (sameParts(picked, triple.parts)) return { kind: "falseTriple", word: triple.word };
  }
  for (let i = 0; i < picked.length; i += 1) {
    for (let j = i + 1; j < picked.length; j += 1) {
      const pair = [picked[i], picked[j]];
      for (const friend of round.falseFriends) {
        if (sameParts(pair, friend.parts)) return { kind: "falseFriend", word: friend.word };
      }
    }
  }
  return { kind: "smoke", word: null };
}

/** The hint shown after a failed brew on this round. */
export function hintFor(round) {
  const letters = round.word.replace(/-/g, "");
  return `Hint: it starts with “${round.word[0].toUpperCase()}” and has ${letters.length} letters.`;
}

/** The rank a final score earns. */
export function rankFor(score) {
  for (const rank of RANKS) {
    if (score >= rank.min) return rank;
  }
  return RANKS[RANKS.length - 1];
}

/** Put a tile (by its index in the round's tiles) into the next free slot. */
export function placeTile(state, tileIndex) {
  const round = currentRound(state);
  if (state.screen !== "play" || state.pending !== null) return false;
  if (state.slots.length >= round.slots) return false;
  if (state.slots.includes(tileIndex)) return false;
  state.slots.push(tileIndex);
  return true;
}

/** Take a tile back out of a slot (by the slot's position). */
export function removeSlot(state, slotIndex) {
  if (state.screen !== "play" || state.pending !== null) return false;
  if (slotIndex < 0 || slotIndex >= state.slots.length) return false;
  state.slots.splice(slotIndex, 1);
  return true;
}

/** Empty every slot. */
export function clearSlots(state) {
  if (state.screen !== "play" || state.pending !== null) return false;
  state.slots = [];
  return true;
}

/**
 * Brew what is in the slots. Returns false when the slots are not full.
 * On a correct brew the score grows and the game waits to advance; on a wrong
 * brew a flask is lost and the player may try the round again.
 */
export function brew(state) {
  const round = currentRound(state);
  if (state.screen !== "play" || state.pending !== null) return false;
  if (state.slots.length < round.slots) return false;
  const picked = state.slots.map((tileIndex) => round.tiles[tileIndex]);
  const result = checkBrew(round, picked);
  if (result.kind === "correct") {
    const points = POINTS_BREW + POINTS_PER_SECOND * Math.ceil(state.timeLeft);
    state.score += points;
    state.brewed.push(round.word);
    state.feedback = { tone: "good", text: `BREWED! ${round.word.toUpperCase()}  +${points}` };
    state.pending = "advance";
    return true;
  }
  state.flasks -= 1;
  state.failedThisRound = true;
  state.slots = [];
  if (result.kind === "falseTriple" || result.kind === "falseFriend") {
    state.feedback = {
      tone: "bad",
      text: `“${result.word}” is a real word — but not the one the clue wants!  −1 flask`,
    };
  } else {
    state.feedback = { tone: "bad", text: "That brews nothing but smoke.  −1 flask" };
  }
  if (state.flasks <= 0) state.pending = "over";
  return true;
}

/** The clock ran out on this round: lose a flask, show the answer, move on. */
export function timeout(state) {
  const round = currentRound(state);
  if (state.screen !== "play" || state.pending !== null) return false;
  state.flasks -= 1;
  state.feedback = {
    tone: "info",
    text: `Time's up! The word was ${round.word.toUpperCase()}.  −1 flask`,
  };
  state.pending = state.flasks <= 0 ? "over" : "advance";
  return true;
}

/** Move to the next round, or to the end screen when the run is done. */
export function advance(state) {
  state.pending = null;
  state.feedback = null;
  state.slots = [];
  state.failedThisRound = false;
  state.roundIndex += 1;
  if (state.roundIndex >= state.rounds.length) {
    state.screen = "end";
    return;
  }
  state.timeLeft = currentRound(state).time;
}

/** End the game right away (no flasks left). */
export function gameOver(state) {
  state.pending = null;
  state.screen = "end";
}

/** Start a fresh run from the title screen. */
export function startRun(state) {
  const fresh = createGame((Math.random() * 0xffffffff) | 0);
  fresh.best = state.best;
  Object.assign(state, fresh, { screen: "play" });
}
