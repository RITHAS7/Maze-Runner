
export function samePosition(a, b) {
  return a[0] === b[0] && a[1] === b[1];
}

export function cloneMaze(maze) {
  return maze.map((row) => [...row]);
}

export function createEmptyMaze(rows, cols) {
  return Array.from(
    { length: rows },
    () => Array(cols).fill(0)
  );
}

export function updateCell(maze, row, col, value) {
  return maze.map((currentRow, r) =>
    r === row
      ? currentRow.map((cell, c) =>
          c === col ? value : cell
        )
      : currentRow
  );
}
