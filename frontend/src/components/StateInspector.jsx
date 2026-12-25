import { Search, AlertTriangle } from "lucide-react";

import {
  ACTION_NAMES,
  ACTION_ARROWS,
} from "../utils/visualization";

const ACTION_DELTAS = [
  [-1, 0],
  [1, 0],
  [0, -1],
  [0, 1],
];

export default function StateInspector({
  results,
  selectedCell,
}) {
  if (!selectedCell) {
    return (
      <div className="mt-6 rounded-lg border border-slate-800 bg-slate-950/40 p-5 text-center">
        <Search
          size={24}
          className="mx-auto mb-3 text-slate-500"
        />

        <p className="text-sm text-slate-400">
          Click any free cell to inspect its Q-values.
        </p>
      </div>
    );
  }

  const { maze, q_table, policy } = results;

  const [row, col] = selectedCell;

  const stateIndex =
    row * maze[0].length + col;

  const qValues = q_table[stateIndex];

  const maxQ = Math.max(...qValues);

  const bestAction = policy[row][col];

  const maxAbs = Math.max(
    ...qValues.map(Math.abs),
    0.000001
  );

  const tiedActions = qValues.filter(
    (value) => value === maxQ
  ).length;

  function isValidAction(action) {
    const [dr, dc] = ACTION_DELTAS[action];

    const newRow = row + dr;
    const newCol = col + dc;

    return (
      newRow >= 0 &&
      newRow < maze.length &&
      newCol >= 0 &&
      newCol < maze[0].length &&
      maze[newRow][newCol] !== 1
    );
  }

  const invalidBestAction =
    !isValidAction(bestAction);

  return (
    <div className="mt-6 rounded-xl border border-slate-700 bg-slate-950/40 p-5">
      <div className="mb-5 flex items-center gap-2">
        <Search
          size={18}
          className="text-purple-400"
        />

        <h3 className="font-semibold">
          State Inspector
        </h3>
      </div>

      {/* State information */}

      <div className="mb-6 grid grid-cols-3 gap-3">
        {[
          ["Position", `(${row}, ${col})`],
          ["State Index", stateIndex],
          ["Maximum Q", maxQ.toFixed(3)],
        ].map(([label, value]) => (
          <div
            key={label}
            className="rounded-lg bg-slate-800/60 p-3"
          >
            <p className="text-xs text-slate-400">
              {label}
            </p>

            <p className="mt-1 font-mono text-sm font-semibold">
              {value}
            </p>
          </div>
        ))}
      </div>

      {/* Individual Q-values */}

      <div className="space-y-4">
        {qValues.map((value, action) => {
          const isBest = action === bestAction;
          const valid = isValidAction(action);

          const width =
            (Math.abs(value) / maxAbs) * 50;

          const color = isBest
            ? "bg-emerald-500"
            : value < 0
            ? "bg-red-500"
            : "bg-blue-500";

          return (
            <div key={action}>
              <div className="mb-1 flex items-center justify-between text-sm">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={
                      isBest
                        ? "font-medium text-emerald-400"
                        : "text-slate-300"
                    }
                  >
                    {ACTION_ARROWS[action]}{" "}
                    {ACTION_NAMES[action]}
                  </span>

                  {!valid && (
                    <span className="text-xs text-amber-400">
                      Blocked
                    </span>
                  )}

                  {isBest && (
                    <span className="text-xs text-emerald-400">
                      Greedy
                    </span>
                  )}
                </div>

                <span className="font-mono text-slate-300">
                  {value.toFixed(3)}
                </span>
              </div>

              <div className="relative h-4 overflow-hidden rounded bg-slate-800">
                <div
                  className={`absolute top-0 h-full rounded ${color}`}
                  style={{
                    width: `${width}%`,
                    left:
                      value >= 0
                        ? "50%"
                        : `${50 - width}%`,
                  }}
                />

                <div className="absolute left-1/2 top-0 h-full w-px bg-slate-400" />
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-2 grid grid-cols-3 font-mono text-xs text-slate-500">
        <span>{(-maxAbs).toFixed(2)}</span>
        <span className="text-center">0</span>
        <span className="text-right">
          {maxAbs.toFixed(2)}
        </span>
      </div>

      {/* Greedy action */}

      <div className="mt-5 flex items-center justify-between border-t border-slate-800 pt-4">
        <span className="text-sm text-slate-400">
          Greedy Action
        </span>

        <span className="font-semibold text-emerald-400">
          {ACTION_NAMES[bestAction]}{" "}
          {ACTION_ARROWS[bestAction]}
        </span>
      </div>

      {/* Diagnostic warnings */}

      {invalidBestAction && (
        <div className="mt-4 flex items-start gap-2 rounded-lg border border-amber-500/20 bg-amber-500/5 p-3 text-xs text-amber-300">
          <AlertTriangle
            size={16}
            className="shrink-0"
          />

          The greedy action is blocked. The agent
          may repeatedly attempt an invalid move
          during evaluation.
        </div>
      )}

      {tiedActions > 1 && (
        <div className="mt-3 rounded-lg border border-slate-700 p-3 text-xs text-slate-400">
          {tiedActions} actions share the highest
          Q-value. Evaluation uses deterministic
          tie-breaking.
        </div>
      )}

      {qValues.every((value) => value === 0) && (
        <div className="mt-3 rounded-lg border border-slate-700 p-3 text-xs text-slate-400">
          All Q-values are zero. This state may
          not have been sufficiently explored.
        </div>
      )}
    </div>
  );
}
