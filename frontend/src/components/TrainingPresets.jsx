import { TRAINING_PRESETS } from "../constants/presets";

export default function TrainingPresets({ params, setParams, loading }) {
  // The selected name always reflects all seven current values.
  const active = TRAINING_PRESETS.find((preset) =>
    Object.entries(preset.params).every(([key, value]) => params[key] === value)
  );

  function choosePreset(event) {
    const preset = TRAINING_PRESETS.find((item) => item.id === event.target.value);
    if (preset) setParams({ ...preset.params });
  }

  return (
    <label className="mr-field">
      Preset
      <select
        value={active?.id ?? "custom"}
        onChange={choosePreset}
        disabled={loading}
        title={active?.description ?? "Custom training settings"}
      >
        {!active && <option value="custom" disabled>Custom</option>}
        {TRAINING_PRESETS.map(({ id, name, description }) => (
          <option key={id} value={id} title={description}>{name}</option>
        ))}
      </select>
    </label>
  );
}
