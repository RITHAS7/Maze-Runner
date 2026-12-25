
export const DEFAULT_MAZE = [
  [0, 0, 1, 0, 0],
  [1, 0, 1, 0, 1],
  [0, 0, 0, 0, 0],
  [0, 1, 1, 1, 0],
  [0, 0, 0, 0, 0],
];

export const DEFAULT_START = [0, 0];
export const DEFAULT_GOAL = [4, 4];

export const DEFAULT_PARAMS = {
  episodes: 2000,
  max_steps: 100,
  alpha: 0.1,
  gamma: 0.9,
  epsilon: 1.0,
  epsilon_min: 0.05,
  epsilon_decay: 0.995,
};

export const DEFAULT_RESULTS = {
  success_rate: 100,
  steps: 8,
  total_reward: 3,
  training_time: 0.172,
};

export const DEMO_CHART_DATA = [
  { episode: 100, reward: -48 },
  { episode: 200, reward: -22 },
  { episode: 300, reward: -12 },
  { episode: 400, reward: -5 },
  { episode: 500, reward: -1 },
  { episode: 600, reward: 1.2 },
  { episode: 800, reward: 2.1 },
  { episode: 1000, reward: 2.4 },
  { episode: 1200, reward: 2.2 },
  { episode: 1400, reward: 2.5 },
  { episode: 1600, reward: 2.3 },
  { episode: 1800, reward: 2.4 },
  { episode: 2000, reward: 2.44 },
];
