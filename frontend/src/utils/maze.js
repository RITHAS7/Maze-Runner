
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

// Every legal move costs one step. BFS visits cells in increasing distance.
// Only the length is returned. Training never receives the solution.
export function shortestDistance({ maze, start, goal }) {
  const queue = [[...start, 0]];
  const seen = maze.map((row) => row.map(() => false));
  seen[start[0]][start[1]] = true;
  const moves = [[-1, 0], [1, 0], [0, -1], [0, 1]];

  for (let head = 0; head < queue.length; head++) {
    const [row, col, distance] = queue[head];
    if (row === goal[0] && col === goal[1]) return distance;

    for (const [dr, dc] of moves) {
      const r = row + dr;
      const c = col + dc;
      if (maze[r]?.[c] !== 0 || seen[r][c]) continue;
      seen[r][c] = true;
      queue.push([r, c, distance + 1]);
    }
  }
  return null;
}
