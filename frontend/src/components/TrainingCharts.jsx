import { useState } from "react";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";

import {
  ChartNoAxesCombined,
  TrendingUp,
  Footprints,
  Target,
} from "lucide-react";

const METRICS = [
  {
    id: "reward",
    label: "Reward",
    title: "Average Episode Reward",
    color: "#60a5fa",
    icon: TrendingUp,
    description:
      "An increasing reward generally indicates that the agent is learning better behavior.",
  },
  {
    id: "steps",
    label: "Steps",
    title: "Average Episode Steps",
    color: "#c084fc",
    icon: Footprints,
    description:
      "Fewer steps alongside a high success rate indicate more efficient navigation.",
  },
  {
    id: "successRate",
    label: "Success Rate",
    title: "Training Success Rate",
    color: "#34d399",
    icon: Target,
    description:
      "The percentage of episodes in each batch where the agent reached the goal during training.",
  },
];

export default function TrainingCharts({
  data,
  results,
}) {
  const [activeMetric, setActiveMetric] =
    useState("reward");

  const metric = METRICS.find(
    (item) => item.id === activeMetric
  );

  if (!data || data.length === 0 || !results) {
    return null;
  }

  const recentRewards =
    results.episode_rewards.slice(-100);

  const recentSteps =
    results.episode_steps.slice(-100);

  const recentSuccesses =
    results.successes.slice(-100);

  function average(values) {
    return (
      values.reduce(
        (sum, value) => sum + value,
        0
      ) / values.length
    );
  }

  const averageReward = average(recentRewards);
  const averageSteps = average(recentSteps);

  const successRate =
    average(recentSuccesses.map(Number)) * 100;

  const summary = [
    {
      label: "Average Reward",
      value: averageReward.toFixed(2),
      color: "text-blue-400",
    },
    {
      label: "Average Steps",
      value: averageSteps.toFixed(1),
      color: "text-purple-400",
    },
    {
      label: "Training Success",
      value: `${successRate.toFixed(1)}%`,
      color: "text-emerald-400",
    },
  ];

  return (
    <section className="rounded-xl border border-slate-800 bg-slate-900 p-5">

      {/* Header */}

      <div className="mb-5 flex items-start gap-3">
        <ChartNoAxesCombined
          size={22}
          className="mt-1 text-blue-400"
        />

        <div>
          <h2 className="text-lg font-semibold">
            Training Performance
          </h2>

          <p className="text-sm text-slate-400">
            Analyze your agent's learning progress
          </p>
        </div>
      </div>

      {/* Summary statistics */}

      <p className="mb-2 text-xs text-slate-500">
        Last {recentRewards.length} episodes
      </p>

      <div className="mb-6 grid grid-cols-3 gap-3">
        {summary.map(({ label, value, color }) => (
          <div
            key={label}
            className="rounded-lg bg-slate-800/60 p-3"
          >
            <p className="text-xs text-slate-400">
              {label}
            </p>

            <p
              className={`mt-2 font-mono text-lg font-bold ${color}`}
            >
              {value}
            </p>
          </div>
        ))}
      </div>

      {/* Metric selection */}

      <div className="mb-5 flex flex-wrap gap-2">
        {METRICS.map(
          ({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setActiveMetric(id)}
              aria-pressed={activeMetric === id}
              className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm transition-colors ${
                activeMetric === id
                  ? "bg-blue-600 text-white"
                  : "bg-slate-800 text-slate-400 hover:bg-slate-700"
              }`}
            >
              <Icon size={15} />
              {label}
            </button>
          )
        )}
      </div>

      <h3 className="mb-4 text-sm font-medium text-slate-300">
        {metric.title}
      </h3>

      {/* Learning curve */}

      <div className="h-64 w-full sm:h-80">
        <ResponsiveContainer
          width="100%"
          height="100%"
        >
          <AreaChart
            data={data}
            margin={{
              top: 10,
              right: 10,
              left: -15,
              bottom: 15,
            }}
          >
            <defs>
              <linearGradient
                id={`gradient-${activeMetric}`}
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop
                  offset="0%"
                  stopColor={metric.color}
                  stopOpacity={0.3}
                />

                <stop
                  offset="100%"
                  stopColor={metric.color}
                  stopOpacity={0}
                />
              </linearGradient>
            </defs>

            <CartesianGrid
              stroke="#334155"
              strokeDasharray="3 3"
              vertical={false}
            />

            <XAxis
              dataKey="episode"
              type="number"
              domain={["dataMin", "dataMax"]}
              stroke="#94a3b8"
              fontSize={11}
              tickLine={false}
              label={{
                value: "Episode",
                position: "insideBottom",
                offset: -10,
                fill: "#94a3b8",
                fontSize: 11,
              }}
            />

            <YAxis
              stroke="#94a3b8"
              fontSize={11}
              tickLine={false}
              domain={
                activeMetric === "successRate"
                  ? [0, 100]
                  : activeMetric === "steps"
                  ? [0, "auto"]
                  : ["auto", "auto"]
              }
              tickFormatter={(value) =>
                activeMetric === "successRate"
                  ? `${value}%`
                  : value
              }
            />

            <Tooltip
              contentStyle={{
                backgroundColor: "#0f172a",
                border: "1px solid #334155",
                borderRadius: "8px",
                fontSize: "12px",
              }}
              labelStyle={{
                color: "#94a3b8",
              }}
              labelFormatter={(value) =>
                `Episode ${value}`
              }
              formatter={(value) => [
                activeMetric === "successRate"
                  ? `${Number(value).toFixed(1)}%`
                  : Number(value).toFixed(2),
                metric.title,
              ]}
            />

            {activeMetric === "reward" && (
              <ReferenceLine
                y={0}
                stroke="#64748b"
                strokeDasharray="5 5"
              />
            )}

            {activeMetric === "steps" &&
              results.reached_goal && (
                <ReferenceLine
                  y={results.steps}
                  stroke="#34d399"
                  strokeDasharray="5 5"
                  label={{
                    value: "Greedy path",
                    fill: "#34d399",
                    fontSize: 10,
                    position: "insideTopRight",
                  }}
                />
              )}

            <Area
              type="linear"
              dataKey={activeMetric}
              stroke={metric.color}
              strokeWidth={2}
              fill={`url(#gradient-${activeMetric})`}
              isAnimationActive={false}
              activeDot={{ r: 4 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Chart explanation */}

      <div className="mt-4 rounded-lg border border-slate-800 bg-slate-950/40 p-3 text-xs leading-relaxed text-slate-400">
        {metric.description}
      </div>

      <p className="mt-3 text-xs text-slate-500">
        Showing {data.length} averaged data points
        across {results.episode_rewards.length} episodes.
      </p>

    </section>
  );
}
