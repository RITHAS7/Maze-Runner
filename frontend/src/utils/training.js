export function buildChartData(results) {
  if (!results) return [];

  const rewards = results.episode_rewards;
  const steps = results.episode_steps;
  const successes = results.successes;

  const batchSize = Math.max(
    1,
    Math.ceil(rewards.length / 100)
  );

  const data = [];

  for (let i = 0; i < rewards.length; i += batchSize) {
    const rewardBatch = rewards.slice(i, i + batchSize);
    const stepBatch = steps.slice(i, i + batchSize);
    const successBatch = successes.slice(i, i + batchSize);

    const averageReward =
      rewardBatch.reduce((sum, value) => sum + value, 0) /
      rewardBatch.length;

    const averageSteps =
      stepBatch.reduce((sum, value) => sum + value, 0) /
      stepBatch.length;

    const successRate =
      (successBatch.filter(Boolean).length /
        successBatch.length) * 100;

    data.push({
      firstEpisode: i + 1,
      episode: i + rewardBatch.length,
      reward: Number(averageReward.toFixed(2)),
      steps: Number(averageSteps.toFixed(2)),
      successRate: Number(successRate.toFixed(2)),
    });
  }

  return data;
}
