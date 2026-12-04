// Every tuning number in one place: rounds, clocks, points and colours.
// Nothing here depends on the screen size; the layout scales to the window.

// How a game is built: five two-part rounds, then three three-part rounds.
export const ROUNDS_TWO_PART = 5;
export const ROUNDS_THREE_PART = 3;
export const TOTAL_ROUNDS = ROUNDS_TWO_PART + ROUNDS_THREE_PART;

// Flasks are lives: a wrong brew or a timeout costs one.
export const FLASKS = 3;

// Seconds on the clock for each kind of round.
export const TIME_TWO_PART = 30;
export const TIME_THREE_PART = 45;

// Points: a flat 100 for a correct brew, plus 5 for every second left.
export const POINTS_BREW = 100;
export const POINTS_PER_SECOND = 5;

// Milliseconds the "brewed!" banner stays up before the next round.
export const BREW_PAUSE_MS = 1500;
export const TIMEOUT_PAUSE_MS = 1800;

export const BEST_KEY = "word-alchemy.best";

export const PALETTE = {
  backdrop: "#17122b",
  panel: "#241d3f",
  panelEdge: "#4a3d75",
  gold: "#f2c94c",
  goldDim: "#c9a227",
  cream: "#f7ead1",
  ink: "#241d3f",
  text: "#f2ecff",
  muted: "#a99ecf",
  good: "#7ee787",
  bad: "#ff7b72",
  flask: "#e5534b",
  flaskEmpty: "#3a3355",
  slot: "#2e2650",
  slotEdge: "#6b5b9e",
};

export const FONT_BODY = 'system-ui, -apple-system, "Segoe UI", sans-serif';
export const FONT_DISPLAY = 'Georgia, "Times New Roman", serif';
