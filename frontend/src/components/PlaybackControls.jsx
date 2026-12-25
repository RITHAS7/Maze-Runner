import { Play, Pause, RotateCcw } from "lucide-react";

const speeds = [0.5, 1, 2, 4, 8];

export default function PlaybackControls({ animation }) {
  const {
    pathIndex, totalSteps, isPlaying, isFinished,
    speed, setSpeed, play, pause, replay, seek,
  } = animation;

  const disabled = totalSteps === 0;
  const progress = disabled ? 0 : (pathIndex / totalSteps) * 100;
  const action = isPlaying ? "Pause" : isFinished ? "Play from start" : "Play";

  return (
    <div className="mr-playback" role="group" aria-label="Playback controls">
      <button
        type="button"
        aria-label={action}
        title={action}
        disabled={disabled}
        onClick={isPlaying ? pause : play}
      >
        {isPlaying ? <Pause size={17} /> : <Play size={17} />}
      </button>
      <button
        type="button"
        aria-label="Replay from the beginning"
        title="Replay from the beginning"
        disabled={disabled}
        onClick={replay}
      >
        <RotateCcw size={17} />
      </button>
      <input
        type="range"
        aria-label="Playback step"
        aria-valuetext={`Step ${pathIndex} of ${totalSteps}`}
        min={0}
        max={totalSteps}
        step={1}
        value={pathIndex}
        disabled={disabled}
        style={{ "--progress": progress + "%" }}
        onPointerDown={pause}
        onChange={(event) => seek(event.target.valueAsNumber)}
      />
      <span className="mr-step-count" style={{ minWidth: (String(totalSteps).length * 2 + 3) + "ch" }}>{pathIndex} / {totalSteps}</span>
      <select
        aria-label="Playback speed"
        value={speed}
        disabled={disabled}
        onChange={(event) => setSpeed(Number(event.target.value))}
      >
        {speeds.map((rate) => (
          <option key={rate} value={rate}>{rate}×</option>
        ))}
      </select>
    </div>
  );
}
