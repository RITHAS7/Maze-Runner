
import { useState } from "react";

import {
  BrainCircuit,
  Flame,
  Compass,
  Flag,
} from "lucide-react";

import {
  ACTION_ARROWS,
  ACTION_NAMES,
  getValueRange,
  getHeatmapColor,
} from "../utils/visualization";

import StateInspector from "./StateInspector";

export default function AgentIntelligence({
  results,
}) {
  const [mode, setMode] = useState("heatmap");
  const [selectedCell, setSelectedCell] = useState(null);

  const {
    maze,
    start,
    goal,
    state_values: stateValues,
    policy,
  } = results;

  const { min, max } = getValueRange(
    maze,
    stateValues,
    goal
  );

  const showNumbers =
    Math.max(maze.length, maze[0].length) <= 10;

  return (
    <section className="rounded-xl border border-slate-800 bg-slate-900 p-5">

      {/* Header */}

      <div className="mb-5 flex items-start gap-3">
        <BrainCircuit
          size={22}
          className="mt-1 text-purple-400"
        />

        <div>
          <h2 className="text-lg font-semibold">
            Agent Intelligence
          </h2>

          <p className="text-sm text-slate-400">
            Explore what your agent has learned
          </p>
        </div>
      </div>

      {/* Visualization mode */}

      <div className="mb-5 flex flex-wrap gap-2">
        {[
          {
            id: "heatmap",
            label: "Q-value Heatmap",
            icon: Flame,
          },
          {
            id: "policy",
            label: "Learned Policy",
            icon: Compass,
          },
        ].map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setMode(id)}
            aria-pressed={mode === id}
            className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm transition ${
              mode === id
                ? "bg-purple-600 text-white"
                : "bg-slate-800 text-slate-400 hover:bg-slate-700"
            }`}
          >
            <Icon size={16} />
            {label}
          </button>
        ))}
      </div>

      {/* Explanation */}

      <p className="mb-5 text-sm text-slate-400">
        {mode === "heatmap"
          ? "Each cell displays the maximum Q-value across its four possible actions."
          : "Each arrow indicates the action with the highest learned Q-value."}
      </p>

      {/* Visualization grid */}

      <div
        className="mx-auto grid w-full"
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
            const isWall = cell === 1;

            const isStart =
              r === start[0] && c === start[1];

            const isGoal =
              r === goal[0] && c === goal[1];

            const isSelected = selectedCell !== null && selectedCell[0] === r && selectedCell[1] === c;

            const value = stateValues[r][c];
            const action = policy[r][c];

            let background = "#1e293b";

            if (mode === "heatmap") {
              background = getHeatmapColor(
                value,
                min,
                max
              );
            }

            if (isWall) background = "#475569";
            if (isGoal) background = "#059669";

            const tooltip = isWall
              ? "Wall"
              : isGoal
              ? "Terminal goal"
              : `State (${r}, ${c}) | Max Q: ${value.toFixed(
                  3
                )} | Action: ${
                  ACTION_NAMES[action] ?? "None"
                }`;

            return (
              
            <button
            type="button"
            key={`${r}-${c}`}
            title={tooltip}
            disabled={isWall || isGoal}
            aria-pressed={isSelected}
            onClick={() => setSelectedCell([r, c])}
            className={`relative flex aspect-square min-w-0 items-center justify-center overflow-hidden rounded-md border transition-all ${
                isSelected
                ? "border-2 border-purple-400 ring-2 ring-purple-500/50"
                : isStart
                ? "border-2 border-blue-400"
                : "border-white/5"
            } ${
                isWall || isGoal
                ? "cursor-default"
                : "cursor-pointer hover:brightness-125"
            }`}
            style={{ backgroundColor: background }}
            >
                {isStart && (
                  <span className="absolute left-1 top-0 text-[9px] font-bold text-blue-200">
                    S
                  </span>
                )}

                {isGoal ? (
                  <Flag
                    size={showNumbers ? 20 : 12}
                  />
                ) : isWall ? null : mode === "heatmap" ? (
                  showNumbers && (
                    <span className="font-mono text-xs font-medium text-white sm:text-sm">
                      {value.toFixed(2)}
                    </span>
                  )
                ) : (
                  <span
                    className="font-bold leading-none text-purple-300"
                    style={{
                      fontSize: `${Math.max(
                        10,
                        Math.min(
                          30,
                          220 / Math.max(
                            maze.length,
                            maze[0].length
                          )
                        )
                      )}px`,
                    }}
                  >
                    {ACTION_ARROWS[action] ?? ""}
                  </span>
                )}
              </button>
            );
          })
        )}
      </div>

      {/* Legend */}

      {mode === "heatmap" ? (
        <div className="mx-auto mt-6 max-w-sm">
          <div className="h-3 rounded-full bg-gradient-to-r from-red-600 via-slate-800 to-green-600" />

          <div className="mt-2 flex justify-between font-mono text-xs text-slate-400">
            <span>{min.toFixed(2)}</span>
            <span>0.00</span>
            <span>{max.toFixed(2)}</span>
          </div>

          <div className="mt-2 flex justify-between text-xs text-slate-500">
            <span>Negative</span>
            <span>Neutral</span>
            <span>Positive</span>
          </div>
        </div>
      ) : (
        <div className="mt-6 flex flex-wrap justify-center gap-5 text-sm text-slate-400">
          {ACTION_ARROWS.map((arrow, i) => (
            <span key={i}>
              <span className="mr-1 text-lg text-purple-300">
                {arrow}
              </span>
              {ACTION_NAMES[i]}
            </span>
          ))}
        </div>
      )}

      {/* Educational note */}

      <div className="mt-5 rounded-lg border border-slate-800 bg-slate-950/40 p-3 text-xs leading-relaxed text-slate-400">
        {mode === "heatmap"
          ? "Q-values represent estimated discounted returns, not probabilities. Zero may also indicate an unexplored state."
          : "Arrows represent greedy actions according to the learned Q-table. They are not guaranteed to form an optimal or successful path."}
      </div>

      <StateInspector results={results} selectedCell={selectedCell} />

    </section>
  );
}
