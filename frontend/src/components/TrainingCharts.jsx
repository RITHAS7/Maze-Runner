import { memo } from "react";
import { Activity } from "lucide-react";
import {
  AreaChart, Area, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis,
} from "recharts";
import { buildChartData } from "../utils/training";

const metrics = [
  ["reward", "Mean reward", "#76b4ff"],
  ["steps", "Mean steps", "#bc9cff"],
  ["successRate", "Success", "#59dfb7"],
];

function format(value, key) {
  return key === "successRate" ? value.toFixed(1) + "%" : value.toFixed(2);
}

function BatchTooltip({ active, payload, metric, label }) {
  const batch = payload?.[0]?.payload;
  if (!active || !batch) return null;
  return (
    <div className="rounded-lg border border-slate-700 bg-slate-950 p-3 text-xs">
      Episodes {batch.firstEpisode}–{batch.episode}
      <div>{label} {format(batch[metric], metric)}</div>
    </div>
  );
}

// The result object stays the same while the timeline advances.
const TrainingCharts = memo(function TrainingCharts({ results }) {
  const data = buildChartData(results);
  if (!data.length) return null;
  const count = results.episode_rewards.length;
  const recent = Math.min(count, 100);
  function mean(values) {
    return values.slice(-recent).reduce((total, n) => total + n, 0) / recent;
  }
  const summary = {
    reward: mean(results.episode_rewards),
    steps: mean(results.episode_steps),
    successRate: results.success_rate,
  };

  return (
    <section className="mr-panel mr-report">
      <h2><Activity size={18} /> Training history</h2>
      <p>Episodes 1–{count.toLocaleString()}. Each point summarizes up to {data[0].episode} consecutive
        episodes. The headings summarize the last {recent} episodes.</p>
      <div className="mr-trends">
        {metrics.map(([key, label, color]) => (
          <figure key={key} className="min-w-0">
            <figcaption><span>{label}</span><strong style={{ color }}>{format(summary[key], key)}</strong></figcaption>
            <ResponsiveContainer width="100%" height={166}>
              <AreaChart data={data} syncId="training" margin={{ top: 10, right: 12, bottom: 0, left: 0 }}>
                <CartesianGrid vertical={false} stroke="#303949" strokeDasharray="3 4" />
                <XAxis dataKey="episode" minTickGap={26} tickLine={false} axisLine={false}
                  tick={{ fontSize: 11, fill: "#a3afc2" }} />
                <YAxis width={48} tickLine={false} axisLine={false}
                  domain={key === "successRate" ? [0, 100] : ["auto", "auto"]}
                  unit={key === "successRate" ? "%" : ""}
                  tick={{ fontSize: 11, fill: "#a3afc2" }} />
                <Tooltip content={<BatchTooltip metric={key} label={label} />} />
                <Area type="linear" dataKey={key} name={label} stroke={color} fill={color}
                  fillOpacity={0.09} strokeWidth={2} dot={data.length === 1} isAnimationActive={false} />
              </AreaChart>
            </ResponsiveContainer>
          </figure>
        ))}
      </div>
    </section>
  );
});

export default TrainingCharts;
