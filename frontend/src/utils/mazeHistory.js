import { samePosition, updateCell } from "./maze.js";

const LIMIT = 80;

export function createHistory(present) {
  return { past: [], present, future: [], stroke: null };
}

function sameBoard(a, b) {
  return samePosition(a.start, b.start) &&
    samePosition(a.goal, b.goal) &&
    a.maze.length === b.maze.length &&
    a.maze[0].length === b.maze[0].length &&
    a.maze.every((row, r) =>
      row.every((cell, c) => cell === b.maze[r][c])
    );
}

export function mazeHistory(state, action) {
  const { past, present, future } = state;

  if (action.type === "undo") {
    if (!past.length) return state;
    return {
      past: past.slice(0, -1),
      present: past.at(-1),
      future: [...future, present],
      stroke: null,
    };
  }

  if (action.type === "redo") {
    if (!future.length) return state;
    return {
      past: [...past, present],
      present: future.at(-1),
      future: future.slice(0, -1),
      stroke: null,
    };
  }

  let next;
  if (action.type === "paint") {
    const { row, col, value } = action;
    if (present.maze[row][col] === value) return state;
    next = {
      ...present,
      maze: updateCell(present.maze, row, col, value),
    };
  } else if (action.type === "replace") {
    next = action.board;
    if (sameBoard(present, next)) return state;
  } else {
    return state;
  }

  // All changed cells in one drag share a token. Save only its first snapshot.
  const stroke = action.stroke ?? null;
  const continuing = stroke !== null && stroke === state.stroke;
  return {
    past: continuing ? past : [...past, present].slice(-LIMIT),
    present: next,
    future: [],
    stroke,
  };
}
