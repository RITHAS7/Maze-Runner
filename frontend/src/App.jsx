import { useState } from "react";

import Header from "./components/Header";
import StatsCards from "./components/StatsCards";
import MazeGrid from "./components/MazeGrid";
import TrainingControls from "./components/TrainingControls";
import TrainingCharts from "./components/TrainingCharts";
import TrainingStatus from "./components/TrainingStatus";
import PlaybackControls from "./components/PlaybackControls";
import usePathAnimation from "./hooks/usePathAnimation";
import AgentIntelligence from "./components/AgentIntelligence";
import AboutProject from "./components/AboutProject";

import {
  DEFAULT_MAZE,
  DEFAULT_START,
  DEFAULT_GOAL,
  DEFAULT_PARAMS,
} from "./constants/defaults";

import {
  samePosition,
  cloneMaze,
  createEmptyMaze,
  updateCell,
} from "./utils/maze";

import { buildChartData } from "./utils/training";
import { trainAgent } from "./services/api";

const EMPTY_PATH = [];

export default function App() {
  const [maze, setMaze] = useState(
    () => cloneMaze(DEFAULT_MAZE)
  );

  const [start, setStart] = useState([...DEFAULT_START]);
  const [goal, setGoal] = useState([...DEFAULT_GOAL]);

  const [tool, setTool] = useState("wall");

  const [params, setParams] = useState({
    ...DEFAULT_PARAMS,
  });

  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const animation = usePathAnimation(
    results?.path ?? EMPTY_PATH
  );

  const chartData = buildChartData(results);

  function invalidateResults() {
    setResults(null);
    setError(null);
  }

  function handleCellClick(row, col) {
    if (loading) return;

    const position = [row, col];

    const isStart = samePosition(position, start);
    const isGoal = samePosition(position, goal);

    if (tool === "wall" || tool === "erase") {
      if (isStart || isGoal) return;

      const value = tool === "wall" ? 1 : 0;

      if (maze[row][col] === value) return;

      setMaze((previous) =>
        updateCell(previous, row, col, value)
      );

      invalidateResults();
      return;
    }

    if (maze[row][col] === 1) return;

    if (tool === "start" && !isGoal && !isStart) {
      setStart(position);
      invalidateResults();
    }

    if (tool === "goal" && !isStart && !isGoal) {
      setGoal(position);
      invalidateResults();
    }
  }

  function resizeMaze(rows, cols) {
    if (loading) return;

    if (
      !Number.isInteger(rows) ||
      !Number.isInteger(cols) ||
      rows < 2 ||
      rows > 20 ||
      cols < 2 ||
      cols > 20
    ) {
      return;
    }

    setMaze(createEmptyMaze(rows, cols));
    setStart([0, 0]);
    setGoal([rows - 1, cols - 1]);

    invalidateResults();
  }

  function clearMaze() {
    if (loading) return;

    setMaze(
      createEmptyMaze(maze.length, maze[0].length)
    );

    invalidateResults();
  }

  function resetMaze() {
    if (loading) return;

    setMaze(cloneMaze(DEFAULT_MAZE));
    setStart([...DEFAULT_START]);
    setGoal([...DEFAULT_GOAL]);
    setTool("wall");

    invalidateResults();
  }

  function updateParams(updater) {
    if (loading) return;

    setParams(updater);
    invalidateResults();
  }

  function resetParams() {
    if (loading) return;

    setParams({ ...DEFAULT_PARAMS });
    invalidateResults();
  }

  async function handleTrain() {
    if (loading) return;

    setError(null);
    setResults(null);

    if (params.epsilon_min > params.epsilon) {
      setError(
        "Minimum epsilon cannot exceed initial epsilon."
      );
      return;
    }

    if (params.episodes * params.max_steps > 1000000) {
      setError(
        "Training workload is too large. Reduce episodes or maximum steps."
      );
      return;
    }

    setLoading(true);

    try {
      const payload = {
        maze,
        start,
        goal,
        ...params,
      };

      const data = await trainAgent(payload);

      setResults(data);

      console.log("Training results:", data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-8">
      <Header />

      <TrainingStatus
        loading={loading}
        error={error}
        results={results}
      />

      <StatsCards results={results} />

      <div className="grid items-start gap-6 lg:grid-cols-3">
        <div className="min-w-0 space-y-6 lg:col-span-2">
          <fieldset
            disabled={loading}
            className="min-w-0 disabled:opacity-70"
          >
            
          <MazeGrid
            maze={maze}
            start={start}
            goal={goal}
            tool={tool}
            setTool={setTool}
            onCellClick={handleCellClick}
            onReset={resetMaze}
            onResize={resizeMaze}
            onClear={clearMaze}
            agentPosition={
              results ? animation.agentPosition : null
            }
            visitedCells={
              results ? animation.visitedCells : EMPTY_PATH
            }
          />
          </fieldset>

          {results && (
            <PlaybackControls
              animation={animation}
              reachedGoal={results.reached_goal}
            />
          )}

          {results ? (
            <TrainingCharts data={chartData} results={results} />
          ) : (
            <section className="flex min-h-56 items-center justify-center rounded-xl border border-slate-800 bg-slate-900 p-6 text-center text-sm text-slate-400">
              {loading
                ? "Waiting for training results..."
                : "Train your agent to visualize its learning performance."}
            </section>
          )}

          {results && (
            <AgentIntelligence results={results} />
          )}
        </div>

        <TrainingControls
          params={params}
          setParams={updateParams}
          onTrain={handleTrain}
          onReset={resetParams}
          loading={loading}
        />
      </div>
      
      <AboutProject />

      <footer className="border-t border-slate-800 py-5 text-center text-xs text-slate-500">
        Maze Runner 2.0 · Built with React, FastAPI and NumPy
      </footer>
    </main>
  );
}
