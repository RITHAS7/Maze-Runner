import numpy as np
import matplotlib.pyplot as plt

print("Maze Runner environment is ready!")

maze = np.array([
    [0, 0, 1, 0, 0],
    [1, 0, 1, 0, 1],
    [0, 0, 0, 0, 0],
    [0, 1, 1, 1, 0],
    [0, 0, 0, 0, 0]
])

start = (0,0)
goal = (4,4)

print("Maze:")
print(maze)



print("Starting position: ",start)
print("Goal: ", goal)
print("Maze dimensions: ", maze.shape)

UP = 0
DOWN = 1
LEFT = 2
RIGHT = 3

actions = {
    UP: (-1,0),
    DOWN: (1,0),
    LEFT: (0,-1),
    RIGHT: (0,1)
}

def move_agent(maze,position,action):
    row,col = position

    row_change, col_change = actions[action]

    new_row = row + row_change
    new_col = col + col_change

    if not (0 <= new_row < maze.shape[0]):
        return position, False

    if not (0 <= new_col < maze.shape[1]):
        return position, False

    if maze[new_row,new_col] == 1:
        return position, False

    new_position = (new_row,new_col)

    return new_position, True

def step(maze,position,action,goal):
    if position == goal:
        return position,0, True

    new_pos, moved = move_agent(maze, position, action)

    if not moved:
        reward = -2
        done = False
    elif new_pos == goal:
        reward = 10
        done = True
    else:
        reward = -1
        done = False

    return new_pos, reward, done

def position_to_state(position,maze):
    row,col = position
    width = maze.shape[1]

    return row*width + col

def update_q_table(q_table,state,action,reward,next_state,done,alpha=0.1,gamma=0.9):
    current_q = q_table[state,action]

    if done:
        future_q = 0
    else:
        future_q = np.max(q_table[next_state])

    target = reward + gamma * future_q

    new_q = current_q + alpha * (target - current_q)

    q_table[state,action] = new_q

    return new_q

def choose_action(q_table, state, epsilon=1.0):
    if np.random.random() < epsilon:
        return np.random.randint(q_table.shape[1])

    values = q_table[state]

    best_actions = np.flatnonzero(values == np.max(values))

    return int(np.random.choice(best_actions))


#training loop

episodes = 2000
max_steps = 100

alpha = 0.1
gamma = 0.9

epsilon = 1.0
epsilon_min = 0.05
epsilon_decay = 0.995

q_table = np.zeros((maze.size, len(actions)))

episode_rewards = []
episode_steps = []
successes = []

for episode in range(episodes):
    position = start

    total_reward = 0
    reached_goal = 0

    for step_number in range(max_steps):
        state = position_to_state(position,maze)

        action = choose_action(q_table,state,epsilon)

        next_position,reward,done = step(maze, position,action,goal)

        next_state = position_to_state(next_position,maze)

        update_q_table(q_table,state,action,reward,next_state,done,alpha,gamma)

        position = next_position

        total_reward += reward

        if done:
            reached_goal = True
            break

    episode_rewards.append(total_reward)
    episode_steps.append(step_number + 1)
    successes.append(reached_goal)

    epsilon = max(epsilon_min,epsilon * epsilon_decay)

    if (episode + 1) % 100 == 0:
        success_rate = np.mean(successes[-100:]) * 100

        print("Episode: ", episode + 1)
        print(f"Success rate: {success_rate:.1f}%")
        print(f"Epsilon: {epsilon:.3f}")

    
print("Training Complete")



position = start
path = [position]
total_reward = 0
reached_goal = False

for step_number in range(100):
    state = position_to_state(position, maze)

    action = choose_action(q_table, state, epsilon=0.0)

    next_position, reward, done = step(
        maze, position, action, goal
    )

    position = next_position
    path.append(position)
    total_reward += reward

    if done:
        reached_goal = True
        break

print("Reached goal:", reached_goal)
print("Steps:", len(path) - 1)
print("Total reward:", total_reward)
print("Path:", path)

import matplotlib.pyplot as plt

rows = [position[0] for position in path]
cols = [position[1] for position in path]

fig, ax = plt.subplots(figsize=(6, 6))

ax.imshow(maze, cmap="Greys", origin="upper")

ax.plot(cols, rows, marker="o", linewidth=2)

ax.scatter(start[1], start[0], s=180, marker="s", label="Start")
ax.scatter(goal[1], goal[0], s=180, marker="*", label="Goal")

ax.set_xticks(range(maze.shape[1]))
ax.set_yticks(range(maze.shape[0]))
ax.set_xticks([x - 0.5 for x in range(1, maze.shape[1])], minor=True)
ax.set_yticks([y - 0.5 for y in range(1, maze.shape[0])], minor=True)
ax.grid(which="minor", linewidth=1)

ax.set_title("Learned Q-learning Path")
ax.legend()
plt.show()



window = 100

average_rewards = [
    np.mean(episode_rewards[i:i + window])
    for i in range(
        len(episode_rewards) - window + 1
    )
]

plt.figure(figsize=(10, 5))

plt.plot(average_rewards)

plt.xlabel("Episode")
plt.ylabel("Average reward")
plt.title("Maze Runner: Learning Progress")

plt.grid(True)
plt.show()

def get_policy(q_table, maze, goal):
    policy = np.full(maze.shape, -1)

    for row in range(maze.shape[0]):
        for col in range(maze.shape[1]):

            
            if maze[row, col] == 1:
                continue

            if (row, col) == goal:
                continue

            state = position_to_state((row, col), maze)

            
            policy[row, col] = np.argmax(q_table[state])

    return policy

def visualize_policy(maze, policy, start, goal):

    arrows = {
        0: "↑",
        1: "↓",
        2: "←",
        3: "→"
    }

    fig, ax = plt.subplots(figsize=(7, 7))

    ax.imshow(maze, cmap="Greys", origin="upper")

    for row in range(maze.shape[0]):
        for col in range(maze.shape[1]):

            if maze[row, col] == 1:
                continue

            if (row, col) == start:
                label = "S"
            elif (row, col) == goal:
                label = "G"
            else:
                action = policy[row, col]
                label = arrows.get(action, "?")

            ax.text(
                col, row, label,
                ha="center",
                va="center",
                fontsize=20,
                color="red"
            )

    ax.set_title("Learned Q-learning Policy")
    ax.set_xticks(range(maze.shape[1]))
    ax.set_yticks(range(maze.shape[0]))

    plt.show()


policy = get_policy(q_table, maze, goal)

print("Learned policy:")
print(policy)


visualize_policy(maze, policy, start, goal)

