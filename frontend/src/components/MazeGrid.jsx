import { useEffect, useState } from "react";

import {
  Pencil,
  Eraser,
  MapPin,
  Flag,
  RotateCcw,
  Undo2,
  Redo2,
  Trash2,
  ChevronDown,
  Grid2X2,
} from "lucide-react";

import useMazeDrawing from "../hooks/useMazeDrawing";
import Runner from "./Runner";
import PathTrail from "./PathTrail";

function Finish() {
  return (
    <svg aria-hidden="true" className="mr-flag" viewBox="0 0 32 32">
      <path fill="currentColor" d="M6 3h3v23h5v3H2v-3h4zM10 4h9v2h10v13H19v-2h-9z"/>
      <path fill="#624209" d="M11 5h4v4h-4zm4 4h4v4h-4zm-4 4h4v3h-4zm8-6h5v4h-5zm5 4h4v4h-4zm-5 4h5v3h-5z"/>
    </svg>
  );
}

const tools = [
  { id: "wall", label: "Wall", icon: Pencil },
  { id: "erase", label: "Erase", icon: Eraser },
  { id: "start", label: "Start", icon: MapPin },
  { id: "goal", label: "Goal", icon: Flag },
];

const toolInstructions = {
  wall: "Click or drag to draw walls.",
  erase: "Click or drag to erase walls.",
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
  canUndo,
  canRedo,
  onHistory,
  agentPosition = null,
  visitedCells = [],
}) {
  const [sizing, setSizing] = useState(false);
  const [rows, setRows] = useState(maze.length);
  const [cols, setCols] = useState(maze[0].length);

  // Use the live board size, not the pending values in the resize controls.
  const height = maze.length;
  const width = maze[0].length;
  // Only the painted tile is inset. The buttons share edges, with no CSS gap.
  const { gridEvents, handleClick, drawingTool, stroke } = useMazeDrawing(
    height, width, 0, tool, onCellClick
  );

  useEffect(() => {
    function handleShortcut(event) {
      if (event.defaultPrevented || event.altKey || event.isComposing) return;
      if (!(event.ctrlKey || event.metaKey)) return;
      if (event.target.closest?.("input, select, textarea, [contenteditable]")) return;

      const key = event.key.toLowerCase();
      if (key !== "z" && key !== "y") return;

      event.preventDefault();
      if (stroke.current || event.repeat) return;
      const redo = key === "y" || event.shiftKey;
      if (redo ? canRedo : canUndo) onHistory(redo ? "redo" : "undo");
    }

    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, [canUndo, canRedo, onHistory, stroke]);

  const [agentRow, agentCol] = agentPosition ?? start;

  const dimensions = Array.from(
    { length: 19 },
    (_, i) => i + 2
  );

  const wallCount = maze
    .flat()
    .filter((cell) => cell === 1).length;

  function handleReset() {
    onReset();
    setRows(5);
    setCols(5);
  }

  return (
    <section className="mr-panel overflow-hidden">
      <div className="flex min-h-14 items-center justify-between border-b border-slate-800 px-4">
        <h2 className="flex items-center gap-2 text-sm font-semibold text-blue-400">
          <Pencil size={16} /> Editor
        </h2>
        <button
          type="button"
          onClick={() => setSizing(!sizing)}
          aria-expanded={sizing}
          aria-controls="maze-size"
          title="Resize maze"
          className="flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 font-mono text-xs"
        >
          <Grid2X2 size={15} />
          {maze.length} × {maze[0].length}
          <ChevronDown size={14} className={sizing ? "rotate-180" : ""} />
        </button>
      </div>

      <div id="maze-size" hidden={!sizing}>
      <div className="mx-4 mt-3 flex flex-wrap items-end gap-3 rounded-lg border border-slate-800 bg-slate-950/40 p-3">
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
          onClick={() => { onResize(rows, cols); setSizing(false); }}
          className="flex items-center gap-2 rounded-md bg-slate-800 px-3 py-2 text-sm hover:bg-slate-700"
        >
          <Grid2X2 size={16} />
          Resize
        </button>
      </div>

      </div>

      {/* Editing toolbar */}

      <div className="flex flex-wrap gap-2 px-4 py-3">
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
          type="button"
          disabled={!canUndo}
          onClick={() => { if (!stroke.current) onHistory("undo"); }}
          title="Undo (Ctrl/⌘ Z)"
          aria-label="Undo"
          className="rounded-lg bg-slate-800 p-2 text-slate-300 enabled:hover:bg-slate-700 disabled:opacity-40"
        >
          <Undo2 size={18} />
        </button>

        <button
          type="button"
          disabled={!canRedo}
          onClick={() => { if (!stroke.current) onHistory("redo"); }}
          title="Redo (Ctrl/⌘ Shift Z)"
          aria-label="Redo"
          className="rounded-lg bg-slate-800 p-2 text-slate-300 enabled:hover:bg-slate-700 disabled:opacity-40"
        >
          <Redo2 size={18} />
        </button>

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

      {/* Every button occupies one entire grid square. */}
      <div className="mr-stage">
        <div
          {...gridEvents}
          className="mr-grid"
          data-brush={tool}
          style={{
            gridTemplateColumns: `repeat(${width}, minmax(0, 1fr))`,
            gridTemplateRows: `repeat(${height}, minmax(0, 1fr))`,
            aspectRatio: width + " / " + height,
            "--cell-limit": width * 86 + "px",
            "--small-board": width * 25 + "px",
            "--height-limit": (54 * width / height) + "svh",
            touchAction: drawingTool ? "none" : "auto",
          }}
        >
          {maze.map((row, r) =>
            row.map((cell, c) => {
              const isStart = r === start[0] && c === start[1];
              const isGoal = r === goal[0] && c === goal[1];
              const isAgent = r === agentRow && c === agentCol;
              const kind = isStart ? "start" : isGoal ? "goal" : cell ? "wall" : "open";
              const label = `Row ${r}, column ${c}: ${kind}${isAgent ? ", agent" : ""}`;

              return (
                <button
                  key={`${r}-${c}`}
                  type="button"
                  className="mr-cell"
                  data-kind={kind}
                  data-agent={isAgent ? "yes" : undefined}
                  onClick={(event) => handleClick(event, r, c)}
                  title={label}
                  aria-label={label}
                >
                  {isAgent ? <Runner /> : isGoal ? <Finish /> :
                    isStart ? <span className="mr-launch" aria-hidden="true" /> : null}
                </button>
              );
            })
          )}
          <PathTrail path={visitedCells} rows={height} cols={width} />
        </div>
      </div>
      <p className="px-4 pt-3 text-xs text-slate-400">
        {toolInstructions[tool]}
      </p>

      {/* Legend */}

      <div className="my-4 flex flex-wrap justify-center gap-4 px-3 text-xs text-slate-400">
        {[
          ["Start", "bg-blue-600"],
          ["Goal", "bg-[#ffd472]"],
          ["Wall", "bg-[#607696]"],
          ["Empty", "bg-[#1b2638]"],
          ["Path", "bg-[#63c6ff]"],
        ].map(([label, color]) => (
          <div key={label} className="flex items-center gap-2">
            <span className={`h-3 w-3 rounded-sm ${color}`} />
            {label}
          </div>
        ))}
      </div>

      {/* Environment statistics */}

      <div className="mt-5 grid grid-cols-3 gap-2 border-t border-slate-800 py-4 text-center">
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
