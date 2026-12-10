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
    elif position == goal:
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

q_table = np.zeros((maze.size,len(actions)))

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