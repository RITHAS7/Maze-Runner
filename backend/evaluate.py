import numpy as np

from .environment import step, position_to_state


def evaluate_agent(
    q_table,
    maze,
    start,
    goal,
    max_steps=100
):
    position = start
    path = [position]
    total_reward = 0
    reached_goal = position == goal

    for _ in range(max_steps):
        if reached_goal:
            break

        state = position_to_state(position, maze)

        action = int(np.argmax(q_table[state]))

        next_position, reward, done = step(
            maze, position, action, goal
        )

        position = next_position
        path.append(position)

        total_reward += reward

        if done:
            reached_goal = True
            break

    return {
        "path": path,
        "steps": len(path) - 1,
        "total_reward": total_reward,
        "reached_goal": reached_goal
    }


def get_policy(q_table, maze, goal):
    policy = np.full(maze.shape, -1)

    for row in range(maze.shape[0]):
        for col in range(maze.shape[1]):

            if maze[row, col] == 1:
                continue

            if (row, col) == goal:
                continue

            state = position_to_state(
                (row, col), maze
            )

            policy[row, col] = np.argmax(
                q_table[state]
            )

    return policy


def get_state_values(q_table, maze):
    state_values = np.max(q_table, axis=1)

    state_values = state_values.reshape(
        maze.shape
    )

    return state_values
