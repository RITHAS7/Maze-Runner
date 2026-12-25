
import numpy as np

from backend.train import train_agent

from backend.evaluate import (
    evaluate_agent,
    get_policy,
    get_state_values
)

maze = np.array([
    [0, 0, 1, 0, 0],
    [1, 0, 1, 0, 1],
    [0, 0, 0, 0, 0],
    [0, 1, 1, 1, 0],
    [0, 0, 0, 0, 0]
])

start = (0, 0)
goal = (4, 4)

results = train_agent(maze, start, goal)

print("Training complete!")

print("Q-table shape:", results["q_table"].shape)

print("Episodes:", len(results["episode_rewards"]))

print(
    "Final success rate:",
    np.mean(results["successes"][-100:]) * 100
)

print(
    "Average reward (last 100):",
    np.mean(results["episode_rewards"][-100:])
)

print("Final epsilon:", results["final_epsilon"])

print(
    f"Training time: {results['training_time']:.3f}s"
)


q_table = results["q_table"]

evaluation = evaluate_agent(
    q_table, maze, start, goal
)

print("\nEvaluation results:")
print("Reached goal:", evaluation["reached_goal"])
print("Steps:", evaluation["steps"])
print("Total reward:", evaluation["total_reward"])
print("Path:", evaluation["path"])

policy = get_policy(q_table, maze, goal)

print("\nLearned policy:")
print(policy)

state_values = get_state_values(q_table, maze)

print("\nState values:")
print(np.round(state_values, 2))

print("\nState values shape:", state_values.shape)
