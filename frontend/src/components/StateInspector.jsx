import { Crosshair } from "lucide-react";
import { ACTION_NAMES, ACTION_ARROWS, describeActions } from "../utils/visualization";

const deltas = [[-1, 0], [1, 0], [0, -1], [0, 1]];

export default function StateInspector({ results, selectedCell }) {
  if (!selectedCell) return <p className="mr-panel p-4">Select an open cell.</p>;

  const [r, c] = selectedCell;
  const { maze, policy, q_table } = results;
  const index = r * maze[0].length + c;
  const values = q_table[index];
  const chosen = policy[r][c];
  const { best, winners, tied, allZero } = describeActions(values);
  const scale = Math.max(...values.map(Math.abs)) || 1;

  function blocked(action) {
    const [dr, dc] = deltas[action];
    return maze[r + dr]?.[c + dc] !== 0;
  }

  return (
    <section className="mr-panel mr-report" aria-label="State inspector">
      <h2><Crosshair size={18} /> State inspector</h2>
      <div className="mr-outcome">
        <strong>State {index}</strong><span>Row {r} · Col {c}</span>
      </div>
      {values.map((value, action) => (
        <div className="mr-estimate" key={action} data-chosen={chosen === action}>
          <span>{ACTION_ARROWS[action]} {ACTION_NAMES[action]}</span>
          <small>{blocked(action) ? "Blocked" : chosen === action ? "Policy" :
            winners.includes(action) ? "Tied" : ""}</small>
          <strong title={String(value)}>{value.toFixed(3)}</strong>
          <div className="mr-balance" aria-hidden="true">
            <i style={{
              width: (50 * Math.abs(value) / scale) + "%",
              [value < 0 ? "right" : "left"]: "50%",
              background: value < 0 ? "#fc8297" : "#59dfb7",
            }} />
          </div>
        </div>
      ))}
      <p>Max Q {best.toFixed(3)} · Policy {ACTION_NAMES[chosen]}. Bars start at zero in the center.</p>
      {allZero ? (
        <p>All four estimates are zero. No action ranks higher. Visit counts are unavailable.</p>
      ) : tied && (
        <p>{winners.map(i => ACTION_NAMES[i]).join(", ")} tie for best. The arrow shows one of them.</p>
      )}
      {blocked(chosen) && <p className="text-amber-200">The policy points into a wall or boundary.</p>}
    </section>
  );
}
