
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
  // Scale each sign separately so zero stays neutral on every maze.
  const amount = value < 0 && min < 0 ? value / min :
    value > 0 && max > 0 ? value / max : 0;
  const neutral = [35, 43, 60];
  const end = value < 0 ? [154, 52, 79] : [6, 114, 106];
  const rgb = neutral.map((channel, i) =>
    Math.round(channel + amount * (end[i] - channel))
  );
  return "rgb(" + rgb.join(", ") + ")";
}

// Compare the raw values, not the rounded labels. Zero alone cannot prove
// whether the agent visited a state.
export function describeActions(values) {
  const best = Math.max(...values);
  const winners = values.flatMap((value, index) => value === best ? [index] : []);
  return {
    best,
    winners,
    tied: winners.length > 1,
    allZero: values.every((value) => value === 0),
  };
}
