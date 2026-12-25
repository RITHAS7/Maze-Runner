import numpy as np
import time
from .agent import update_q_table, choose_action
from .environment import position_to_state, step, actions

def train_agent(
        maze,
        start,
        goal,
        episodes=2000,
        max_steps=100,
        alpha=0.1,
        gamma=0.9,
        epsilon=1.0,
        epsilon_min=0.05,
        epsilon_decay=0.995,
):
    start_time = time.perf_counter()

    q_table = np.zeros((maze.size, len(actions)))

    episode_rewards = []
    episode_steps = []
    successes = []

    for episode in range(episodes):
        position = start

        total_reward = 0
        reached_goal = False

        for step_number in range(max_steps):
            state = position_to_state(position, maze)

            action = choose_action(
                q_table, state, epsilon
            )

            next_position, reward, done = step(
                maze, position, action, goal
            )

            next_state = position_to_state(
                next_position, maze
            )

            update_q_table(
                q_table,
                state,
                action,
                reward,
                next_state,
                done,
                alpha,
                gamma
            )

            position = next_position
            total_reward += reward

            if done:
                reached_goal = True
                break

        episode_rewards.append(total_reward)
        episode_steps.append(step_number + 1)
        successes.append(reached_goal)

        epsilon = max(
            epsilon_min,
            epsilon * epsilon_decay
        )

    training_time = time.perf_counter() - start_time

    return {
        "q_table": q_table,
        "episode_rewards": episode_rewards,
        "episode_steps": episode_steps,
        "successes": successes,
        "final_epsilon": epsilon,
        "training_time": training_time
    }
