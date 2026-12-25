
import {
  ChevronDown,
  Zap,
  Scale,
  Compass,
  BrainCircuit,
  CheckCircle2,
} from "lucide-react";

import {
  TRAINING_PRESETS,
} from "../constants/presets";

const ICONS = {
  quick: Zap,
  balanced: Scale,
  exploration: Compass,
  planning: BrainCircuit,
};

const COLORS = {
  quick: "text-yellow-400",
  balanced: "text-blue-400",
  exploration: "text-purple-400",
  planning: "text-emerald-400",
};

export default function TrainingPresets({
  params,
  setParams,
  loading,
}) {
  const activePreset = TRAINING_PRESETS.find(
    (preset) =>
      Object.entries(preset.params).every(
        ([key, value]) => params[key] === value
      )
  );

  return (
    <details className="group mb-4 border-b border-slate-800 pb-4">
      <summary className="flex cursor-pointer list-none items-center gap-2 rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm">
        <span className="text-slate-400">Preset</span>
        <span className="ml-auto text-right">{activePreset?.name ?? "Custom"}</span>
        <ChevronDown size={15} className="shrink-0 group-open:rotate-180" />
      </summary>

      <div className="mt-3 grid grid-cols-2 gap-2">
        {TRAINING_PRESETS.map((preset) => {
          const Icon = ICONS[preset.id];

          const isActive =
            activePreset?.id === preset.id;

          return (
            <button
              key={preset.id}
              type="button"
              disabled={loading}
              aria-pressed={isActive}
              onClick={() =>
                setParams({ ...preset.params })
              }
              className={`rounded-lg border p-3 text-left transition-colors disabled:opacity-50 ${
                isActive
                  ? "border-blue-500 bg-blue-500/10"
                  : "border-slate-700 bg-slate-800/50 hover:border-slate-500"
              }`}
            >
              <div className="mb-2 flex items-center justify-between">
                <Icon
                  size={20}
                  className={COLORS[preset.id]}
                />

                {isActive && (
                  <CheckCircle2
                    size={14}
                    className="text-blue-400"
                  />
                )}
              </div>

              <p className="text-xs font-semibold">
                {preset.name}
              </p>

              <p className="mt-1 text-[11px] leading-relaxed text-slate-400">
                {preset.description}
              </p>
            </button>
          );
        })}
      </div>

      <p className="mt-3 text-xs text-slate-500">
        Select a preset or customize the
        parameters below.
      </p>
    </details>
  );
}
