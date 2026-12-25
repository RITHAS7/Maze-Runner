
UP = 0
DOWN = 1
LEFT = 2
RIGHT = 3

actions = {
    UP: (-1, 0),
    DOWN: (1, 0),
    LEFT: (0, -1),
    RIGHT: (0, 1)
}


def move_agent(maze, position, action):
    row, col = position

    row_change, col_change = actions[action]

    new_row = row + row_change
    new_col = col + col_change

    if not (0 <= new_row < maze.shape[0]):
        return position, False

    if not (0 <= new_col < maze.shape[1]):
        return position, False

    if maze[new_row, new_col] == 1:
        return position, False

    return (new_row, new_col), True


def step(maze, position, action, goal):
    if position == goal:
        return position, 0, True

    new_pos, moved = move_agent(
        maze, position, action
    )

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


def position_to_state(position, maze):
    row, col = position
    width = maze.shape[1]

    return row * width + col
