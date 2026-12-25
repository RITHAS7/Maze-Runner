import { useState } from "react";

import {
  Pencil,
  Eraser,
  MapPin,
  Flag,
  RotateCcw,
  Bot,
  Trash2,
  Grid2X2,
} from "lucide-react";

import PathTrail from "./PathTrail";

const tools = [
  { id: "wall", label: "Wall", icon: Pencil },
  { id: "erase", label: "Erase", icon: Eraser },
  { id: "start", label: "Start", icon: MapPin },
  { id: "goal", label: "Goal", icon: Flag },
];

const toolInstructions = {
  wall: "Click empty cells to place walls.",
  erase: "Click walls to remove them.",
  start: "Click an empty cell to move the agent's start.",
  goal: "Click an empty cell to move the goal.",
};

export default function MazeGrid({
  maze,
  start,
  goal,
  tool,
  setTool,
  onCellClick,
  onReset,
  onResize,
  onClear,
  agentPosition = null,
  visitedCells = [],
}) {
  const [rows, setRows] = useState(maze.length);
  const [cols, setCols] = useState(maze[0].length);

  const dimensions = Array.from(
    { length: 19 },
    (_, i) => i + 2
  );

  const iconSize = Math.max(
    10,
    Math.min(24, 130 / Math.max(
      maze.length,
      maze[0].length
    ))
  );

  const wallCount = maze
    .flat()
    .filter((cell) => cell === 1).length;

  const visitedSet = new Set(
    visitedCells.map(([r, c]) => `${r}-${c}`)
    );

  function handleReset() {
    onReset();
    setRows(5);
    setCols(5);
  }

  return (
    <section className="rounded-xl border border-slate-800 bg-slate-900 p-5">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold">
            Maze Environment
          </h2>
          <p className="text-sm text-slate-400">
            Design your agent's world
          </p>
        </div>

        <span className="rounded-md bg-slate-800 px-3 py-1 text-xs text-slate-400">
          {maze.length} × {maze[0].length}
        </span>
      </div>

      {/* Dimension controls */}

      <div className="mb-5 flex flex-wrap items-end gap-3 rounded-lg border border-slate-800 bg-slate-950/40 p-3">
        <div>
          <label
            htmlFor="maze-rows"
            className="mb-1 block text-xs text-slate-400"
          >
            Rows
          </label>

          <select
            id="maze-rows"
            value={rows}
            onChange={(e) =>
              setRows(Number(e.target.value))
            }
            className="rounded-md border border-slate-700 bg-slate-800 px-3 py-2 text-sm"
          >
            {dimensions.map((size) => (
              <option key={size} value={size}>
                {size}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="maze-cols"
            className="mb-1 block text-xs text-slate-400"
          >
            Columns
          </label>

          <select
            id="maze-cols"
            value={cols}
            onChange={(e) =>
              setCols(Number(e.target.value))
            }
            className="rounded-md border border-slate-700 bg-slate-800 px-3 py-2 text-sm"
          >
            {dimensions.map((size) => (
              <option key={size} value={size}>
                {size}
              </option>
            ))}
          </select>
        </div>

        <button
          onClick={() => onResize(rows, cols)}
          className="flex items-center gap-2 rounded-md bg-slate-800 px-3 py-2 text-sm hover:bg-slate-700"
        >
          <Grid2X2 size={16} />
          Resize
        </button>
      </div>

      {/* Editing toolbar */}

      <div className="mb-3 flex flex-wrap gap-2">
        {tools.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setTool(id)}
            aria-pressed={tool === id}
            className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm transition ${
              tool === id
                ? "bg-blue-600 text-white"
                : "bg-slate-800 text-slate-400 hover:bg-slate-700"
            }`}
          >
            <Icon size={16} />
            {label}
          </button>
        ))}

        <button
          onClick={handleReset}
          title="Restore original maze"
          aria-label="Restore original maze"
          className="rounded-lg bg-slate-800 p-2 text-slate-400 hover:bg-slate-700"
        >
          <RotateCcw size={18} />
        </button>

        <button
          onClick={onClear}
          title="Clear all walls"
          className="flex items-center gap-2 rounded-lg bg-slate-800 px-3 py-2 text-sm text-slate-400 hover:bg-slate-700"
        >
          <Trash2 size={16} />
          Clear
        </button>
      </div>

      <p className="mb-5 text-xs text-slate-400">
        {toolInstructions[tool]}
      </p>

      {/* Maze grid */}

      <div
        className="relative mx-auto grid w-full select-none"
        style={{
          gridTemplateColumns: `repeat(${maze[0].length}, minmax(0, 1fr))`,
          maxWidth: `${Math.min(
            560,
            maze[0].length * 90
          )}px`,
          gap: maze[0].length > 12 ? "2px" : "5px",
        }}
      >
        
        {maze.map((row, r) =>
        row.map((cell, c) => {
            const isStart =
            r === start[0] && c === start[1];

            const isGoal =
            r === goal[0] && c === goal[1];

            const isAgent =
            agentPosition !== null &&
            r === agentPosition[0] &&
            c === agentPosition[1];

            const isVisited = visitedSet.has(`${r}-${c}`);

            let color =
            "bg-slate-800 hover:bg-slate-700";

            if (isVisited) color = "bg-blue-900";
            if (cell === 1) color = "bg-slate-600";
            if (isStart) color = "bg-blue-600";
            if (isGoal) color = "bg-emerald-600";

            return (
            <button
                key={`${r}-${c}`}
                onClick={() => onCellClick(r, c)}
                title={`Row ${r}, Column ${c}`}
                aria-label={`Cell ${r}, ${c}: ${
                isAgent
                    ? "agent"
                    : isStart
                    ? "start"
                    : isGoal
                    ? "goal"
                    : cell === 1
                    ? "wall"
                    : isVisited
                    ? "visited"
                    : "empty"
                }`}
                className={`relative flex aspect-square min-w-0 items-center justify-center overflow-hidden rounded-md border border-white/5 transition-colors ${color}`}
            >
                {isAgent ? (
                <div className="realative z-20 flex h-[75%] w-[75%] items-center justify-center rounded-full bg-blue-500 ring-2 ring-blue-300">
                    <Bot
                    size={iconSize}
                    className="text-white"
                    />
                </div>
                ) : isGoal ? (
                <Flag size={iconSize} />
                ) : isStart ? (
                agentPosition ? (
                    <MapPin size={iconSize} />
                ) : (
                    <Bot size={iconSize} />
                )
                ) : null}
            </button>
            );
        })
        )}

        <PathTrail path={visitedCells} rows={maze.length} cols={maze[0].length} gap={maze[0].length > 12 ? 2 : 5} />
      </div>

      {/* Legend */}

      <div className="mt-6 flex flex-wrap justify-center gap-4 text-xs text-slate-400">
        {[
          ["Start", "bg-blue-600"],
          ["Goal", "bg-emerald-600"],
          ["Wall", "bg-slate-600"],
          ["Empty", "bg-slate-800"],
          ["Visited", "bg-blue-900"],
        ].map(([label, color]) => (
          <div key={label} className="flex items-center gap-2">
            <span className={`h-3 w-3 rounded-sm ${color}`} />
            {label}
          </div>
        ))}
      </div>

      {/* Environment statistics */}

      <div className="mt-5 grid grid-cols-3 gap-2 border-t border-slate-800 pt-4 text-center">
        <div>
          <p className="text-xs text-slate-500">
            Total States
          </p>
          <p className="mt-1 font-mono text-sm">
            {maze.length * maze[0].length}
          </p>
        </div>

        <div>
          <p className="text-xs text-slate-500">
            Walls
          </p>
          <p className="mt-1 font-mono text-sm">
            {wallCount}
          </p>
        </div>

        <div>
          <p className="text-xs text-slate-500">
            Free Cells
          </p>
          <p className="mt-1 font-mono text-sm">
            {maze.length * maze[0].length - wallCount}
          </p>
        </div>
      </div>
    </section>
  );
}
