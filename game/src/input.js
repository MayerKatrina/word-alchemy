// Word Alchemy — mouse and keyboard input, wired to the state's actions.
// Every control is a button, so the game is fully playable by mouse alone;
// the number keys pick tiles, Enter brews, Backspace clears the slots.

import { brew, clearSlots, placeTile, removeSlot, startRun } from "./state.js";

export function attachInput(state, hooks) {
  const app = document.getElementById("app");

  app.addEventListener("click", (event) => {
    const target = event.target.closest("button");
    if (!target) return;
    if (target.id === "start-button") {
      startRun(state);
      hooks.onChange();
      return;
    }
    if (target.id === "again-button") {
      startRun(state);
      hooks.onChange();
      return;
    }
    if (target.id === "brew-button") {
      if (brew(state)) hooks.onBrew();
      return;
    }
    if (target.id === "clear-button") {
      if (clearSlots(state)) hooks.onChange();
      return;
    }
    if (target.dataset.tile !== undefined) {
      if (placeTile(state, Number(target.dataset.tile))) hooks.onChange();
      return;
    }
    if (target.dataset.slot !== undefined) {
      if (removeSlot(state, Number(target.dataset.slot))) hooks.onChange();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (state.screen === "title" && (event.key === "Enter" || event.key === " ")) {
      event.preventDefault();
      startRun(state);
      hooks.onChange();
      return;
    }
    if (state.screen === "end" && event.key === "Enter") {
      startRun(state);
      hooks.onChange();
      return;
    }
    if (state.screen !== "play") return;
    if (event.key >= "1" && event.key <= "9") {
      const index = Number(event.key) - 1;
      if (placeTile(state, index)) hooks.onChange();
      return;
    }
    if (event.key === "Enter") {
      if (brew(state)) hooks.onBrew();
      return;
    }
    if (event.key === "Backspace") {
      event.preventDefault();
      if (clearSlots(state)) hooks.onChange();
    }
  });
}
