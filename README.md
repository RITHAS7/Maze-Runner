# Maze Runner 2.0

An interactive reinforcement learning playground that allows users to design custom mazes, train Q-learning agents and visualize learned navigation strategies.

The reinforcement learning algorithm is implemented from scratch using Python and NumPy.

## Features

- Interactive maze editor with customizable dimensions, walls, start and goal positions
- BFS-based maze solvability validation
- Tabular Q-learning implemented from scratch
- Adjustable hyperparameters and training presets
- Animated greedy evaluation with playback controls
- Q-value heatmaps and learned policy visualization
- Interactive state-action value inspector
- Training reward, episode length and success rate graphs
- Responsive web interface

## How the Agent Learns

The maze is modeled as a reinforcement learning environment.

- **States:** Positions within the maze
- **Actions:** Up, Down, Left and Right
- **Policy:** Epsilon-greedy during training and greedy during evaluation
- **Learning algorithm:** Tabular Q-learning

### Reward System

| Event | Reward |
|---|---:|
| Valid non-terminal movement | -1 |
| Invalid movement | -2 |
| Reaching the goal | +10 |

The agent updates its Q-table using the Bellman-based Q-learning update:

```text
Q(s,a) = Q(s,a) + alpha * [r + gamma * max Q(s',a') - Q(s,a)]
```

For terminal transitions, the future reward contribution is zero.

### Training and Evaluation

During training, the agent balances exploration and exploitation using an epsilon-greedy strategy.

During evaluation, it selects actions greedily from the learned Q-table.

A high training success rate does not necessarily guarantee successful greedy evaluation, since exploration can help the agent escape poorly learned policies.

## Technology Stack

| Layer | Technology |
|---|---|
| Machine Learning | Python, NumPy |
| Backend | FastAPI, Pydantic |
| Frontend | React, Vite |
| Styling | Tailwind CSS |
| Data Visualization | Recharts |
| Icons | Lucide React |


## Architecture

```text
React Frontend
      |
      | REST API / JSON
      v
FastAPI Backend
      |
      v
Maze Validation (BFS)
      |
      v
Q-learning Engine
      |
      v
Training Metrics and Greedy Evaluation
```

## Project Structure

```text
maze-runner/
├── backend/
│   ├── environment.py
│   ├── agent.py
│   ├── train.py
│   ├── evaluate.py
│   ├── engine.py
│   ├── validation.py
│   ├── schemas.py
│   ├── main.py
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── constants/
│   │   ├── hooks/
│   │   ├── services/
│   │   └── utils/
│   └── package.json
├── tests/
└── README.md
```

## Running Locally

### Backend

From the project root:

```bash
python -m venv .venv
source .venv/bin/activate
pip install -r backend/requirements.txt
python -m uvicorn backend.main:app --reload
```

The backend runs at http://127.0.0.1:8000.

API documentation is available at http://127.0.0.1:8000/docs.

### Frontend

In a separate terminal:

```bash
cd frontend
npm install
```

Create a `.env` file inside the frontend directory:

```env
VITE_API_URL=http://127.0.0.1:8000
```

Start the frontend:

```bash
npm run dev
```

Open http://localhost:5173.

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | / | Backend health check |
| POST | /validate | Validate maze and solvability |
| POST | /train | Train and evaluate a Q-learning agent |

## Testing

```bash
python -m unittest discover -s tests -v
```

## Limitations

- Larger mazes may require additional training and exploration.
- Training outcomes vary because of stochastic action selection.
- The learned policy is not guaranteed to produce an optimal path.
- Training is limited to one million potential environment steps per request.
- The application uses tabular reinforcement learning rather than deep reinforcement learning.

## Learning Outcomes

This project explores:

- Markov decision processes
- Reward engineering
- Temporal difference learning
- Exploration versus exploitation
- Bellman-based Q-learning updates
- Hyperparameter experimentation
- Policy evaluation and interpretability
- Integration of machine learning models into web applications

## Future Improvements

- Procedural maze generation
- Comparison with classical pathfinding algorithms
- SARSA and other reinforcement learning algorithms
- Experiment history and reproducible random seeds
- Deep Q-learning for larger environments

## Author

Developed as a hands-on machine learning and reinforcement learning project.