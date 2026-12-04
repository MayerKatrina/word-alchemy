// Word Alchemy — everything the player sees, drawn from the state.
// renderAll redraws the screens; renderTimer only moves the clock, so the
// animation loop can call it every frame without rebuilding the page.

import { currentRound, hintFor, rankFor } from "./state.js";

function el(id) {
  return document.getElementById(id);
}

function flaskDots(state) {
  let dots = "";
  for (let i = 0; i < 3; i += 1) {
    dots += `<span class="flask${i < state.flasks ? " full" : ""}"></span>`;
  }
  return dots;
}

function renderTitle(state) {
  el("best-score").textContent = state.best > 0 ? `Best score: ${state.best}` : "No best score yet — be the first alchemist.";
}

function renderPlay(state) {
  const round = currentRound(state);
  el("hud-round").textContent = `Round ${state.roundIndex + 1} / ${state.rounds.length}`;
  el("hud-score").textContent = `Score ${state.score}`;
  el("hud-flasks").innerHTML = flaskDots(state);

  el("clue-text").textContent = round.clue;
  const hint = el("hint-text");
  if (state.failedThisRound) {
    hint.textContent = hintFor(round);
    hint.hidden = false;
  } else {
    hint.hidden = true;
  }

  const slots = el("slots");
  slots.innerHTML = "";
  for (let i = 0; i < round.slots; i += 1) {
    if (i > 0) {
      const joiner = document.createElement("span");
      joiner.className = "slot-join";
      joiner.textContent = "+";
      slots.appendChild(joiner);
    }
    const tileIndex = state.slots[i];
    const slot = document.createElement("button");
    slot.className = "slot" + (tileIndex === undefined ? " empty" : " filled");
    slot.type = "button";
    slot.textContent = tileIndex === undefined ? "?" : round.tiles[tileIndex];
    slot.title = tileIndex === undefined ? "Empty slot" : "Click to take the part back";
    slot.dataset.slot = String(i);
    slots.appendChild(slot);
  }

  const tiles = el("tiles");
  tiles.innerHTML = "";
  round.tiles.forEach((part, index) => {
    const tile = document.createElement("button");
    tile.className = "tile" + (state.slots.includes(index) ? " used" : "");
    tile.type = "button";
    tile.textContent = part;
    tile.dataset.tile = String(index);
    const key = document.createElement("span");
    key.className = "tile-key";
    key.textContent = String(index + 1);
    tile.appendChild(key);
    tiles.appendChild(tile);
  });

  el("brew-button").disabled = state.slots.length < round.slots || state.pending !== null;
  el("clear-button").disabled = state.slots.length === 0 || state.pending !== null;

  const feedback = el("feedback");
  if (state.feedback) {
    feedback.textContent = state.feedback.text;
    feedback.className = `feedback ${state.feedback.tone}`;
    feedback.hidden = false;
  } else {
    feedback.hidden = true;
  }
  renderTimer(state);
}

function renderEnd(state) {
  const rank = rankFor(state.score);
  el("final-score").textContent = String(state.score);
  el("final-rank").textContent = rank.title;
  el("final-blurb").textContent = rank.blurb;
  el("end-best").textContent = state.best > 0 ? `Best score: ${state.best}` : "";
  const list = el("brewed-list");
  list.innerHTML = "";
  if (state.brewed.length === 0) {
    const item = document.createElement("li");
    item.textContent = "No words brewed this time — the cauldron only smoked.";
    list.appendChild(item);
  } else {
    for (const word of state.brewed) {
      const item = document.createElement("li");
      item.textContent = word;
      list.appendChild(item);
    }
  }
  el("hud-round").textContent = "Game over";
  el("hud-score").textContent = `Score ${state.score}`;
  el("hud-flasks").innerHTML = flaskDots(state);
}

export function renderAll(state) {
  el("screen-title").hidden = state.screen !== "title";
  el("screen-play").hidden = state.screen !== "play";
  el("screen-end").hidden = state.screen !== "end";
  // The clock only belongs to a round in progress.
  el("timer").hidden = state.screen !== "play";
  if (state.screen === "title") renderTitle(state);
  if (state.screen === "play") renderPlay(state);
  if (state.screen === "end") renderEnd(state);
}

/** Move the clock bar only; called every animation frame while playing. */
export function renderTimer(state) {
  const round = currentRound(state);
  const fraction = Math.max(0, Math.min(1, state.timeLeft / round.time));
  const fill = el("timer-fill");
  fill.style.width = `${(fraction * 100).toFixed(1)}%`;
  fill.classList.toggle("low", state.timeLeft <= 10);
  el("timer-text").textContent = `${Math.ceil(state.timeLeft)}s`;
}
