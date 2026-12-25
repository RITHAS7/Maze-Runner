import {
  Play,
  Settings2,
  RotateCcw,
  LoaderCircle,
} from "lucide-react";

import TrainingPresets from "./TrainingPresets";

const controls = [
  {
    key: "episodes",
    label: "Training Episodes",
    description: "Number of learning attempts",
    min: 100,
    max: 10000,
    step: 100,
  },
  {
    key: "max_steps",
    label: "Maximum Steps",
    description: "Step limit per episode",
    min: 10,
    max: 1000,
    step: 10,
  },
  {
    key: "alpha",
    label: "Learning Rate (α)",
    description: "How quickly Q-values are updated",
    min: 0.01,
    max: 1,
    step: 0.01,
  },
  {
    key: "gamma",
    label: "Discount Factor (γ)",
    description: "Importance of future rewards",
    min: 0,
    max: 1,
    step: 0.01,
  },
  {
    key: "epsilon",
    label: "Initial Epsilon (ε)",
    description: "Initial exploration probability",
    min: 0,
    max: 1,
    step: 0.01,
  },
  {
    key: "epsilon_min",
    label: "Minimum Epsilon",
    description: "Minimum exploration probability",
    min: 0,
    max: 1,
    step: 0.01,
  },
  {
    key: "epsilon_decay",
    label: "Epsilon Decay",
    description: "Exploration decay per episode",
    min: 0.9,
    max: 1,
    step: 0.001,
  },
];

export default function TrainingControls({
  params,
  setParams,
  onTrain,
  onReset,
  loading,
}) {
  const workload = params.episodes * params.max_steps;

  const exceedsLimit = workload > 1000000;

  const invalidEpsilon = params.epsilon_min > params.epsilon;

  const canTrain = !loading && !exceedsLimit && !invalidEpsilon;

  return (
    <section className="rounded-xl border border-slate-800 bg-slate-900 p-5">
      <div className="mb-6 flex items-center gap-2">
        <Settings2 size={20} className="text-blue-400" />
        <h2 className="text-lg font-semibold">
          Training Configuration
        </h2>
      </div>

      <TrainingPresets params={params} setParams={setParams} loading={loading} />

      <div className="space-y-5">
        {controls.map((control) => (
          <div key={control.key}>
            <div className="flex items-center justify-between gap-2">
              <label
                htmlFor={control.key}
                className="text-sm font-medium"
              >
                {control.label}
              </label>

              <span className="rounded bg-slate-800 px-2 py-1 font-mono text-xs text-blue-400">
                {params[control.key]}
              </span>
            </div>

            <input
              id={control.key}
              type="range"
              min={control.min}
              max={control.max}
              step={control.step}
              value={params[control.key]}
              onChange={(event) =>
                setParams((previous) => ({
                  ...previous,
                  [control.key]: Number(event.target.value),
                }))
              }
              disabled={loading}
              className="mt-2"
            />

            <p className="mt-1 text-xs text-slate-500">
              {control.description}
            </p>
          </div>
        ))}
      </div>

      
      <div className="mb-4 rounded-lg border border-slate-800 bg-slate-950/40 p-3">
        <div className="mb-2 flex items-center justify-between">
            <span className="text-xs text-slate-400">
            Maximum Workload
            </span>

            <span
            className={`font-mono text-xs ${
                exceedsLimit
                ? "text-red-400"
                : "text-slate-300"
            }`}
            >
            {workload.toLocaleString()}
            </span>
        </div>

        <div className="h-2 overflow-hidden rounded-full bg-slate-800">
            <div
            className={`h-full rounded-full transition-all ${
                exceedsLimit
                ? "bg-red-500"
                : workload >= 800000
                ? "bg-amber-500"
                : "bg-blue-500"
            }`}
            style={{
                width: `${Math.min(
                (workload / 1000000) * 100,
                100
                )}%`,
            }}
            />
        </div>

        <p className="mt-2 text-xs text-slate-500">
            Limit: 1,000,000 potential training steps
        </p>

        {exceedsLimit && (
            <p className="mt-2 text-xs text-red-400">
            Reduce episodes or maximum steps.
            </p>
        )}

        {invalidEpsilon && (
            <p className="mt-2 text-xs text-red-400">
            Minimum epsilon cannot exceed initial
            epsilon.
            </p>
        )}
      </div>

      <button
        onClick={onTrain}
        disabled={!canTrain}
        className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 py-3 font-semibold hover:bg-blue-500 disabled:opacity-50"
      >
        {loading ? (
            <LoaderCircle size={18} className="animate-spin" />
        ) : (
            <Play size={18} />
        )}

        {loading ? "Training Agent..." : "Train Agent"}
      </button>


      <button
        onClick={onReset}
        disabled={loading}
        className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg border border-slate-700 py-2 text-sm text-slate-400 hover:bg-slate-800"
      >
        <RotateCcw size={14} />
        Reset Parameters
      </button>
    </section>
  );
}
