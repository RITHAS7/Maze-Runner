import { DEFAULT_MAZE, DEFAULT_START, DEFAULT_GOAL } from "./defaults.js";

export const layouts = {
  Classic: { maze: DEFAULT_MAZE, start: DEFAULT_START, goal: DEFAULT_GOAL },
  Circuit: {
    maze: [
      "000100010000",
      "000101000110",
      "110001011100",
      "000101000001",
      "011100110100",
      "000110010000",
      "010000000100",
    ].map((row) => Array.from(row, Number)),
    start: [1, 0],
    goal: [5, 11],
  },
};
