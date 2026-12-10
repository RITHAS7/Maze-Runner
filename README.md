# Maze Runner using Reinforcement Learning with Q-Learning

## Project Overview

Maze Runner is a reinforcement learning project in which an intelligent agent learns to navigate a grid-based maze using the Q-learning algorithm.

The agent learns through interaction with its environment, receiving rewards and penalties based on its actions.

## Objectives

- Understand reinforcement learning fundamentals.
- Implement Q-learning from scratch using NumPy.
- Develop an agent that learns to navigate a maze.
- Visualize the learned policy.
- Evaluate the agent's performance.

## Technologies

- Python
- NumPy
- Matplotlib

## Algorithm

The project uses Q-learning, a model-free reinforcement learning algorithm.

The agent maintains a Q-table containing estimated action values for each state.

The Q-learning update equation is:

\[
Q(s,a) \leftarrow Q(s,a)+\alpha[r+\gamma\max_{a'}Q(s',a')-Q(s,a)]
\]

## Features

- Grid-based maze environment.
- Four-directional agent movement.
- Reward and penalty system.
- Q-table implementation.
- Epsilon-greedy action selection.
- Training and evaluation.
- Learned-policy visualization.

## How to Run

Clone the repository:

    git clone git@github.com:RITHAS7/Maze-Runner.git

Navigate to the project:

    cd Maze-Runner

Create a virtual environment:

    python3 -m venv .venv

Activate it:

    source .venv/bin/activate

Install dependencies:

    python -m pip install -r requirements.txt

Run:

    python main.py


## Results

Add your actual training results, evaluation metrics and policy visualization here.