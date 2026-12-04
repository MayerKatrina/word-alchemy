// Word Alchemy — boot. Reads ?shot= for the screenshot scenes (frozen, so a
// frame never changes), otherwise starts a fresh random run. The clock ticks
// on requestAnimationFrame; a brew or a timeout waits a beat, then advances.

import { BEST_KEY, BREW_PAUSE_MS, TIMEOUT_PAUSE_MS } from "./config.js";
import { attachInput } from "./input.js";
import { renderAll, renderTimer } from "./render.js";
import { advance, createGame, gameOver, timeout } from "./state.js";
import { stageShot } from "./shots.js";

const params = new URLSearchParams(location.search);
const shot = params.get("shot");
const seed = Number(params.get("seed") ?? "1") || 1;

let state;
let frozen = false;
if (shot) {
  const staged = stageShot(shot, seed);
  state = staged.state;
  frozen = staged.frozen;
} else {
  state = createGame((Math.random() * 0xffffffff) | 0);
}

try {
  state.best = Number(localStorage.getItem(BEST_KEY) ?? "0") || 0;
} catch {
  state.best = 0;
}

function saveBest() {
  if (state.score > state.best) {
    state.best = state.score;
    try {
      localStorage.setItem(BEST_KEY, String(state.best));
    } catch {
      // Private browsing or storage blocked: the best score just does not persist.
    }
  }
}

let advanceTimer = null;
function scheduleAdvance(delayMs) {
  if (frozen) return;
  clearTimeout(advanceTimer);
  advanceTimer = setTimeout(() => {
    if (state.pending === "advance") {
      advance(state);
      if (state.screen === "end") saveBest();
      renderAll(state);
    } else if (state.pending === "over") {
      saveBest();
      gameOver(state);
      renderAll(state);
    }
  }, delayMs);
}

attachInput(state, {
  onChange() {
    renderAll(state);
  },
  onBrew() {
    renderAll(state);
    if (state.pending === "advance" || state.pending === "over") {
      scheduleAdvance(BREW_PAUSE_MS);
    }
  },
});

renderAll(state);

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.1, (now - last) / 1000);
  last = now;
  if (!frozen && state.screen === "play" && state.pending === null) {
    state.timeLeft -= dt;
    if (state.timeLeft <= 0) {
      state.timeLeft = 0;
      if (timeout(state)) {
        renderAll(state);
        scheduleAdvance(TIMEOUT_PAUSE_MS);
      }
    } else {
      renderTimer(state);
    }
  }
  requestAnimationFrame(frame);
}

requestAnimationFrame(frame);
