import { useMemo, useReducer, useState } from "react";

import useWorkspaceLayout from "./hooks/useWorkspaceLayout";
import Header from "./components/Header";
import StatsCards from "./components/StatsCards";
import MazeGrid from "./components/MazeGrid";
import TrainingControls from "./components/TrainingControls";
import TrainingCharts from "./components/TrainingCharts";
import TrainingStatus from "./components/TrainingStatus";
import PlaybackControls from "./components/PlaybackControls";
import usePathAnimation from "./hooks/usePathAnimation";
import StateInspector from "./components/StateInspector";


import {
  DEFAULT_MAZE,
  DEFAULT_START,
  DEFAULT_GOAL,
  DEFAULT_PARAMS,
} from "./constants/defaults";

import {
  shortestDistance,
  samePosition,
  cloneMaze,
  createEmptyMaze,
} from "./utils/maze";

import { createHistory, mazeHistory } from "./utils/mazeHistory";
import { trainAgent } from "./services/api";

const EMPTY_PATH = [];

function defaultBoard() {
  return {
    maze: cloneMaze(DEFAULT_MAZE),
    start: [...DEFAULT_START],
    goal: [...DEFAULT_GOAL],
  };
}

export default function App() {
  const [history, dispatch] = useReducer(
    mazeHistory, null, () => createHistory(defaultBoard())
  );
  const { maze, start, goal } = history.present;

  const distance = useMemo(() => shortestDistance(history.present), [history.present]);

  const [tool, setTool] = useState("wall");

  const [params, setParams] = useState({
    ...DEFAULT_PARAMS,
  });

  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [view, setView] = useState("editor");
  const [selectedCell, setSelectedCell] = useState(null);
  // Keep the previous run visible while configuring the next experiment.
  const [trainedParams, setTrainedParams] = useState(null);
  const settingsChanged = Boolean(results && trainedParams &&
    Object.keys(params).some((key) => params[key] !== trainedParams[key]));
  const inspecting = view === "heatmap" || view === "policy";

  const { boardRef, sidebarRef, compact } = useWorkspaceLayout(Boolean(results));
  const animation = usePathAnimation(
    results?.path ?? EMPTY_PATH
  );

  function changeView(next) {
    if (loading || next === view || (!results && next !== "editor")) return;
    if (view === "playback") animation.pause();
    setView(next);
  }

  function invalidateResults() {
    setView("editor");
    setSelectedCell(null);
    setResults(null);
    setError(null);
  }

  function changeHistory(type) {
    if (loading) return;
    if (type === "undo" && !history.past.length) return;
    if (type === "redo" && !history.future.length) return;
    dispatch({ type });
    invalidateResults();
  }

  function replaceBoard(board) {
    dispatch({ type: "replace", board });
    invalidateResults();
  }

  function handleCellClick(row, col, stroke) {
    if (loading) return;

    const position = [row, col];

    const isStart = samePosition(position, start);
    const isGoal = samePosition(position, goal);

    if (tool === "wall" || tool === "erase") {
      if (isStart || isGoal) return;

      const value = tool === "wall" ? 1 : 0;

      if (maze[row][col] === value) return;

      dispatch({ type: "paint", row, col, value, stroke });

      invalidateResults();
      return;
    }

    if (maze[row][col] === 1) return;

    if (tool === "start" && !isGoal && !isStart) {
      replaceBoard({ maze, start: position, goal });
    }

    if (tool === "goal" && !isStart && !isGoal) {
      replaceBoard({ maze, start, goal: position });
    }
  }

  function loadPreset(layout) {
    if (loading) return;
    replaceBoard({
      maze: cloneMaze(layout.maze),
      start: [...layout.start],
      goal: [...layout.goal],
    });
    setTool("wall");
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

    setTool("wall");
    replaceBoard({
      maze: createEmptyMaze(rows, cols),
      start: [0, 0],
      goal: [rows - 1, cols - 1],
    });
  }

  function clearMaze() {
    if (loading || !maze.some((row) => row.includes(1))) return;
    replaceBoard({
      maze: createEmptyMaze(maze.length, maze[0].length),
      start,
      goal,
    });
  }

  function resetMaze() {
    if (loading) return;
    replaceBoard(defaultBoard());
    setTool("wall");
  }

  function updateParams(updater) {
    if (loading) return;

    setParams(updater);
    setError(null);
  }

  function resetParams() {
    updateParams({ ...DEFAULT_PARAMS });
  }

  // Both the header and the settings panel use the same validation rules.
  const workload = params.episodes * params.max_steps;
  const problem = params.epsilon_min > params.epsilon
    ? "Minimum epsilon cannot exceed initial epsilon."
    : workload > 1000000
    ? "Training workload is too large. Reduce episodes or maximum steps."
    : "";

  async function handleTrain() {
    if (loading || problem || distance === null) return;

    invalidateResults();

    setLoading(true);

    try {
      const payload = {
        maze,
        start,
        goal,
        ...params,
      };

      const data = await trainAgent(payload);

      setTrainedParams({ ...params });
      setResults(data);
      setSelectedCell(start);
      setView("playback");

      console.log("Training results:", data);
    } catch (err) {
      setError(err.message || "Training failed. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <Header onTrain={handleTrain} loading={loading} problem={problem}
        blocked={distance === null} />
      <main className="mr-shell mr-workspace" data-compact={compact}>
        <div ref={boardRef} className="min-w-0 space-y-4">
          {(loading || error) && (
            <TrainingStatus loading={loading} error={error} />
          )}

          <fieldset
            disabled={loading}
            className="min-w-0 disabled:opacity-70"
          >

            <MazeGrid
              key={maze.length + "x" + maze[0].length}
              view={view}
              onViewChange={changeView}
              results={results}
              selectedCell={selectedCell}
              onSelect={setSelectedCell}
              canUndo={!loading && history.past.length > 0}
              canRedo={!loading && history.future.length > 0}
              onHistory={changeHistory}
              maze={maze}
              start={start}
              goal={goal}
              tool={tool}
              setTool={setTool}
              onCellClick={handleCellClick}
              onReset={resetMaze}
              onResize={resizeMaze}
              onPreset={loadPreset}
              solvable={distance !== null}
              onClear={clearMaze}
              playbackControls={
                <PlaybackControls animation={animation} />
              }
              agentPosition={
                results ? animation.agentPosition : null
              }
              visitedCells={
                results ? animation.visitedCells : EMPTY_PATH
              }
            />
          </fieldset>

        </div>

        <aside ref={sidebarRef} className="min-w-0 space-y-4" aria-label="Agent and training settings">
          {inspecting && results && (
            <StateInspector results={results} selectedCell={selectedCell} />
          )}
          <TrainingControls
            params={params}
            setParams={updateParams}
            onReset={resetParams}
            loading={loading}
            settingsChanged={settingsChanged}
            workload={workload}
            problem={problem}
          />
          {results && (
            <StatsCards results={results} settingsChanged={settingsChanged} distance={distance} />
          )}
        </aside>

        {results && (
          <div className="mr-history-panel col-span-full min-w-0">
            <TrainingCharts results={results} />
          </div>
        )}
      </main>
    </>
  );
}
