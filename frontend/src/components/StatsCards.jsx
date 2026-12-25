
import {
  Target,
  Footprints,
  Trophy,
  Timer,
} from "lucide-react";

export default function StatsCards({ results }) {
  const stats = [
    {
      label: "Training Success",
      value: results
        ? `${results.success_rate.toFixed(1)}%`
        : "—",
      icon: Target,
      color: "text-emerald-400",
    },
    {
    label: "Greedy Evaluation",
    value: results
        ? results.reached_goal
        ? `${results.steps} steps`
        : "Not reached"
        : "—",
    icon: Footprints,
    color:
        results && !results.reached_goal
        ? "text-red-400"
        : "text-blue-400",
    },
    {
      label: "Total Reward",
      value: results
        ? results.total_reward
        : "—",
      icon: Trophy,
      color: "text-amber-400",
    },
    {
      label: "Training Time",
      value: results
        ? `${results.training_time.toFixed(3)}s`
        : "—",
      icon: Timer,
      color: "text-purple-400",
    },
  ];

  return (
    <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {stats.map(({ label, value, icon: Icon, color }) => (
        <div
          key={label}
          className="rounded-xl border border-slate-800 bg-slate-900 p-4 sm:p-5"
        >
          <div className="flex items-center justify-between gap-2">
            <p className="text-sm text-slate-400">
              {label}
            </p>

            <Icon size={18} className={color} />
          </div>

          <p className={`mt-3 text-2xl font-bold ${color}`}>
            {value}
          </p>
        </div>
      ))}
    </section>
  );
}
