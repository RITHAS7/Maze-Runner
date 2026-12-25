
export const ACTION_ARROWS = ["↑", "↓", "←", "→"];

export const ACTION_NAMES = [
  "Up",
  "Down",
  "Left",
  "Right",
];

export function getValueRange(maze, stateValues, goal) {
  const values = [];

  maze.forEach((row, r) => {
    row.forEach((cell, c) => {
      const isGoal =
        r === goal[0] && c === goal[1];

      if (cell !== 1 && !isGoal) {
        values.push(stateValues[r][c]);
      }
    });
  });

  return {
    min: Math.min(0, ...values),
    max: Math.max(0, ...values),
  };
}

export function getHeatmapColor(value, min, max) {
  if (value === 0) {
    return "#1e293b";
  }

  if (value > 0) {
    const intensity = max > 0 ? value / max : 0;

    return `hsl(145, ${35 + intensity * 40}%, ${
      18 + intensity * 20
    }%)`;
  }

  const intensity = min < 0 ? value / min : 0;

  return `hsl(0, ${35 + intensity * 40}%, ${
    18 + intensity * 20
  }%)`;
}
