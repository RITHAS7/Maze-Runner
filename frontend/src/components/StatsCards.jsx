import { Activity } from "lucide-react";

export default function StatsCards({ results, settingsChanged, distance }) {
  const { reached_goal, steps, total_reward, success_rate, training_time } = results;
  // Only completed routes have a meaningful path efficiency.
  const efficiency = reached_goal && distance > 0 && steps >= distance
    ? (100 * distance / steps).toFixed(1) + "%"
    : null;
  const count = Math.min(100, results.successes.length);

  return (
    <section className="mr-panel mr-report" aria-label="Last run">
      <h2><Activity size={18} /> Last run</h2>
      {settingsChanged && <p className="text-amber-200">Previous training settings</p>}
      <div className="mr-outcome">
        <span>Greedy evaluation</span>
        <strong className={reached_goal ? "text-emerald-300" : "text-amber-300"}>
          {reached_goal ? "Goal reached" : "Goal missed"}
        </strong>
      </div>
      <dl>
        <div><dt>Steps taken</dt><dd>{steps}</dd></div>
        <div><dt>Reward</dt><dd>{total_reward}</dd></div>
        <div><dt>Training success</dt><dd>{success_rate.toFixed(1)}%</dd></div>
        <div><dt>Train time</dt><dd>{training_time.toFixed(3)}s</dd></div>
      </dl>
      {efficiency && (
        <div className="mr-efficiency" title="Shortest route length divided by evaluation steps">
          <span>Path efficiency</span><strong>{efficiency}</strong>
        </div>
      )}
      <p>Success covers the last {count} training episodes. Steps and reward
        describe one full evaluation with ε = 0.</p>
    </section>
  );
}
