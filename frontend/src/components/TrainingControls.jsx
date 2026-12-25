import { ChevronDown, RotateCcw, SlidersHorizontal } from "lucide-react";
import TrainingPresets from "./TrainingPresets";

const controls = [
  {
    key: "episodes",
    label: "Episodes",
    description: "Number of learning attempts",
    min: 100,
    max: 10000,
    step: 100,
  },
  {
    key: "max_steps",
    label: "Steps per episode",
    description: "Step limit per episode",
    min: 10,
    max: 1000,
    step: 10,
  },
  {
    key: "alpha",
    label: "Learning rate α",
    description: "How quickly Q-values are updated",
    min: 0.01,
    max: 1,
    step: 0.01,
  },
  {
    key: "gamma",
    label: "Discount factor γ",
    description: "Importance of future rewards",
    min: 0,
    max: 1,
    step: 0.01,
  },
  {
    key: "epsilon",
    label: "Initial exploration ε",
    description: "Initial exploration probability",
    min: 0,
    max: 1,
    step: 0.01,
  },
  {
    key: "epsilon_min",
    label: "Minimum ε",
    description: "Minimum exploration probability",
    min: 0,
    max: 1,
    step: 0.01,
  },
  {
    key: "epsilon_decay",
    label: "Exploration decay",
    description: "Exploration decay per episode",
    min: 0.9,
    max: 1,
    step: 0.001,
  },
];

const basicKeys = ["episodes", "alpha", "gamma"];
const basic = controls.filter(({ key }) => basicKeys.includes(key));
const advanced = controls.filter(({ key }) => !basicKeys.includes(key));

function ParameterSlider({ control, value, onChange }) {
  const { key, label, min, max, step, description } = control;
  const progress = ((value - min) / (max - min)) * 100;
  const display = step >= 1
    ? value.toLocaleString("en-US")
    : value.toFixed(step === 0.001 ? 3 : 2);

  return (
    <div className="mr-slider" title={description}>
      <div className="flex items-center justify-between gap-3">
        <label htmlFor={key}>{label}</label>
        <output htmlFor={key}>{display}</output>
      </div>
      <input
        type="range"
        id={key}
        min={min}
        max={max}
        step={step}
        value={value}
        aria-describedby={key + "-info"}
        style={{ "--progress": progress + "%" }}
        onChange={(event) => onChange(key, event.target.valueAsNumber)}
      />
      <span className="sr-only" id={key + "-info"}>{description}</span>
    </div>
  );
}

export default function TrainingControls({
  params, setParams, workload, problem, onReset, loading, settingsChanged,
}) {
  function updateValue(key, value) {
    setParams((previous) => ({ ...previous, [key]: value }));
  }

  function slider(control) {
    return (
      <ParameterSlider
        key={control.key}
        control={control}
        value={params[control.key]}
        onChange={updateValue}
      />
    );
  }

  return (
    <section className="mr-panel mr-setup" aria-labelledby="training-title">
      <div className="flex items-center justify-between gap-2 mb-3">
        <h2 id="training-title" className="flex items-center gap-2 text-base font-semibold">
          <SlidersHorizontal size={18} className="text-blue-400" />
          Training setup
        </h2>
        <button
          type="button"
          onClick={onReset}
          disabled={loading}
          aria-label="Reset training settings"
          title="Reset training settings"
          className="rounded-lg p-2 text-slate-400 enabled:hover:bg-slate-800 disabled:opacity-50"
        >
          <RotateCcw size={16} />
        </button>
      </div>

      <fieldset disabled={loading} className="min-w-0 disabled:opacity-60">
        <TrainingPresets params={params} setParams={setParams} loading={loading} />
        {basic.map(slider)}

        <details className="mr-advanced">
          <summary>
            Advanced settings
            <ChevronDown size={16} aria-hidden="true" />
          </summary>
          {advanced.map(slider)}
          <div className="mt-4 text-xs text-slate-400">
            <label htmlFor="training-budget">Maximum workload</label>
            <progress
              className="mt-2 block h-2 w-full accent-blue-500"
              id="training-budget"
              max={1000000}
              value={Math.min(workload, 1000000)}
            />
            <p className="mt-2">{workload.toLocaleString("en-US")} / 1,000,000 steps</p>
          </div>
        </details>
      </fieldset>

      {problem && (
        <p role="alert" className="mt-3 text-xs leading-relaxed text-rose-300">
          {problem} Check Advanced settings.
        </p>
      )}
      {settingsChanged && (
        <p className="mt-3 text-xs leading-relaxed text-amber-200">
          Settings changed. Train again to update results.
        </p>
      )}
    </section>
  );
}
