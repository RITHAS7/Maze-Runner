
from collections import deque

from .environment import actions


def validate_maze(maze, start, goal):
    if not maze or not maze[0]:
        raise ValueError("Maze cannot be empty")

    rows = len(maze)
    cols = len(maze[0])

    if not (2 <= rows <= 20 and 2 <= cols <= 20):
        raise ValueError(
            "Maze dimensions must be between 2 and 20"
        )

    if any(len(row) != cols for row in maze):
        raise ValueError("Maze must be rectangular")

    if any(
        cell not in (0, 1)
        for row in maze
        for cell in row
    ):
        raise ValueError(
            "Maze cells must contain only 0 or 1"
        )

    for name, position in [
        ("Start", start),
        ("Goal", goal)
    ]:
        row, col = position

        if not (0 <= row < rows and 0 <= col < cols):
            raise ValueError(
                f"{name} is outside the maze"
            )

        if maze[row][col] == 1:
            raise ValueError(
                f"{name} cannot be inside a wall"
            )

    if start == goal:
        raise ValueError(
            "Start and goal must be different"
        )

    if not is_solvable(maze, start, goal):
        raise ValueError(
            "No valid path exists between start and goal"
        )


def is_solvable(maze, start, goal):
    rows = len(maze)
    cols = len(maze[0])

    start = tuple(start)
    goal = tuple(goal)

    queue = deque([start])
    visited = {start}

    while queue:
        row, col = queue.popleft()

        if (row, col) == goal:
            return True

        for dr, dc in actions.values():
            nr = row + dr
            nc = col + dc

            if (
                0 <= nr < rows
                and 0 <= nc < cols
                and maze[nr][nc] == 0
                and (nr, nc) not in visited
            ):
                visited.add((nr, nc))
                queue.append((nr, nc))

    return False
