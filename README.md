# Maze Runner

[**Try the live demo**](https://maze-runner-rithas.onrender.com/) · [Run with Docker](#run-with-docker) · [Explore the learning code](backend/agent.py)

Draw a maze, train a Q-learning agent, then select any open cell to see why it chose a move. I implemented tabular Q-learning from scratch in Python and NumPy and built a React interface to explore the learned values.

![An eight-move route through the default maze and the four action values at row 1, column 1](docs/learned-route.svg)

## Try an experiment

1. Keep the default 5 × 5 maze and select **Train agent**. Watch **Playback** to see how the agent navigates without random exploration.
2. Open **Heatmap** and select row 1, column 1. Compare the four action values in the state inspector. Switch to **Policy** to see which move won.
3. In **Editor**, draw a wall immediately to the right of the start. The cell below the start is already blocked, so the maze becomes unsolvable. Select **Undo** to reopen the route.

The demo may take a moment to wake up after inactivity.

<!-- gallery -->

## What the agent learned

In one live run with the Balanced preset, the agent trained for 2,000 episodes. It reached the goal in all of the last 100 training episodes, averaging 8.42 steps and a reward of 2.40. In a separate greedy evaluation it reached the goal in **8 steps** for a **reward of 3**.

Eight moves is optimal here. The goal is four rows down and four columns across, so any route needs at least eight moves. Seven ordinary moves cost one point each and the final move earns ten.

**Why can training succeed while playback fails?** During training, the agent sometimes tries a random action. That can get it out of a loop. Playback sets ε to zero, so a poor policy can keep returning to the same cells. Results vary across runs.

## How learning works

Breadth-first search checks whether a route exists. The agent learns its own route through trial and error. Each cell has a row in the Q-table with one value for each action (up, down, left and right). A collision costs two points and leaves the agent in place.

After taking action $a$ in state $s$, the agent updates one entry.

$$
Q(s,a) \leftarrow Q(s,a) + \alpha \left[r + \gamma \max_{a'} Q(s',a') - Q(s,a)\right]
$$

The learning rate $\alpha$ controls how much of the correction to apply. The discount factor $\gamma$ controls how much future rewards matter. At the goal, the future term is zero.

For example, a move straight into the goal is worth +10. With $\gamma = 0.9$, a normal move leading to that cell has a target of $-1 + 0.9 \times 10 = 8$. The heatmap shows the largest learned Q-value in each cell. Policy arrows show which action achieves it.

## Run with Docker

Install Docker with BuildKit and run these commands from a terminal.

```bash
git clone https://github.com/RITHAS7/Maze-Runner.git
cd Maze-Runner
docker build -f deploy/maze.Dockerfile -t maze-runner:1.0 .
docker run --rm -p 127.0.0.1:10000:10000 maze-runner:1.0
```

Open [Maze Runner](http://127.0.0.1:10000), [API docs](http://127.0.0.1:10000/api/docs) or the [health check](http://127.0.0.1:10000/healthz). Press Ctrl+C to stop the container.

The [Dockerfile](deploy/maze.Dockerfile) builds the React frontend with Node.js 24. The Python 3.12 image serves the compiled site and mounts FastAPI under `/api`. Render uses the repository root as the build context and [serve.py](deploy/serve.py) reads the port from `PORT`.

## Develop locally

From the repository root, start FastAPI in one terminal.

```bash
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r backend/requirements.txt
python -m uvicorn backend.main:app --reload
```

In another terminal, start Vite from the repository root.

```bash
cd frontend
npm ci
npm run dev
```

Open [the development site](http://localhost:5173). The frontend defaults to `http://127.0.0.1:8000`. Set `VITE_API_URL` in `frontend/.env` to use a different API.

| Task | Local FastAPI | Docker and Render |
| --- | --- | --- |
| Check maze solvability | `POST /validate` | `POST /api/validate` |
| Train and evaluate | `POST /train` | `POST /api/train` |
| Explore request schemas | `/docs` | `/api/docs` |

Run the backend tests from the root with the virtual environment active.

```bash
python -m unittest discover -s tests -v
```

## Where to look in the code

- [Environment](backend/environment.py) handles movement, collisions and rewards.
- [Training](backend/train.py) and [evaluation](backend/evaluate.py) separate exploration from greedy playback.
- [Validation](backend/validation.py) checks the maze before training.
- [React components](frontend/src/components) render the editor, playback, inspector and Recharts graphs.