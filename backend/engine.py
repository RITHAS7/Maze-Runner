import numpy as np

from .train import train_agent
from .evaluate import (
    evaluate_agent,
    get_policy,
    get_state_values
)


def run_experiment(
    maze,
    start,
    goal,
    episodes=2000,
    max_steps=100,
    alpha=0.1,
    gamma=0.9,
    epsilon=1.0,
    epsilon_min=0.05,
    epsilon_decay=0.995
):
    maze = np.array(maze, dtype=int)

    start = tuple(start)
    goal = tuple(goal)

    training = train_agent(
        maze=maze,
        start=start,
        goal=goal,
        episodes=episodes,
        max_steps=max_steps,
        alpha=alpha,
        gamma=gamma,
        epsilon=epsilon,
        epsilon_min=epsilon_min,
        epsilon_decay=epsilon_decay
    )

    q_table = training["q_table"]

    evaluation = evaluate_agent(
        q_table,
        maze,
        start,
        goal,
        max_steps=max_steps
    )

    policy = get_policy(q_table, maze, goal)

    state_values = get_state_values(q_table, maze)

    return {
        "maze": maze.tolist(),
        "start": list(start),
        "goal": list(goal),

        "q_table": q_table.tolist(),
        "policy": policy.tolist(),
        "state_values": state_values.tolist(),

        "path": [
            list(position)
            for position in evaluation["path"]
        ],

        "steps": evaluation["steps"],
        "total_reward": evaluation["total_reward"],
        "reached_goal": evaluation["reached_goal"],

        "episode_rewards": training["episode_rewards"],
        "episode_steps": training["episode_steps"],
        "successes": training["successes"],

        "success_rate": float(
            np.mean(training["successes"][-100:]) * 100
        ),

        "average_reward": float(
            np.mean(training["episode_rewards"][-100:])
        ),

        "final_epsilon": training["final_epsilon"],
        "training_time": training["training_time"]
    }
