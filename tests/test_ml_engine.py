
import unittest
import numpy as np

from backend.environment import (
    move_agent,
    step,
    position_to_state,
)

from backend.validation import is_solvable


class TestMLEngine(unittest.TestCase):

    def setUp(self):
        self.maze = np.array([
            [0, 0, 1],
            [1, 0, 0],
        ])

        self.start = (0, 0)
        self.goal = (1, 2)

    def test_valid_movement(self):
        position, moved = move_agent(
            self.maze, self.start, 3
        )

        self.assertEqual(position, (0, 1))
        self.assertTrue(moved)

    def test_wall_collision(self):
        position, moved = move_agent(
            self.maze, self.start, 1
        )

        self.assertEqual(position, self.start)
        self.assertFalse(moved)

    def test_boundary_collision(self):
        position, moved = move_agent(
            self.maze, self.start, 0
        )

        self.assertEqual(position, self.start)
        self.assertFalse(moved)

    def test_rectangular_state_index(self):
        state = position_to_state(
            (1, 2), self.maze
        )

        self.assertEqual(state, 5)

    def test_goal_reward(self):
        position, reward, done = step(
            self.maze, (1, 1), 3, self.goal
        )

        self.assertEqual(position, self.goal)
        self.assertEqual(reward, 10)
        self.assertTrue(done)

    def test_invalid_move_reward(self):
        position, reward, done = step(
            self.maze, self.start, 0, self.goal
        )

        self.assertEqual(position, self.start)
        self.assertEqual(reward, -2)
        self.assertFalse(done)

    def test_solvable_maze(self):
        self.assertTrue(
            is_solvable(
                self.maze.tolist(),
                self.start,
                self.goal,
            )
        )

    def test_unsolvable_maze(self):
        maze = [
            [0, 1],
            [1, 0],
        ]

        self.assertFalse(
            is_solvable(maze, (0, 0), (1, 1))
        )


if __name__ == "__main__":
    unittest.main()
