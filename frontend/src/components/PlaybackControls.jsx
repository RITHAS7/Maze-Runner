
import {
  Play,
  Pause,
  RotateCcw,
  Gauge,
  CheckCircle2,
} from "lucide-react";

export default function PlaybackControls({
  animation,
  reachedGoal,
}) {
  const {
    pathIndex,
    totalSteps,
    isPlaying,
    isFinished,
    speed,
    setSpeed,
    play,
    pause,
    replay,
  } = animation;

  const progress =
    totalSteps > 0
      ? (pathIndex / totalSteps) * 100
      : 100;

  return (
    <section className="rounded-xl border border-slate-800 bg-slate-900 p-5">
      <div className="mb-4 flex items-center justify-between gap-2">
        <h2 className="text-lg font-semibold">
          Agent Playback
        </h2>

        <span className="font-mono text-sm text-slate-400">
          Step {pathIndex} / {totalSteps}
        </span>
      </div>

      <div className="h-2 overflow-hidden rounded-full bg-slate-800">
        <div
          className="h-full rounded-full bg-blue-500 transition-all duration-150"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <button
          onClick={isPlaying ? pause : play}
          className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium hover:bg-blue-500"
        >
          {isPlaying ? (
            <Pause size={16} />
          ) : (
            <Play size={16} />
          )}

          {isPlaying
            ? "Pause"
            : isFinished
            ? "Play Again"
            : "Play"}
        </button>

        <button
          onClick={replay}
          className="flex items-center gap-2 rounded-lg bg-slate-800 px-4 py-2 text-sm hover:bg-slate-700"
        >
          <RotateCcw size={16} />
          Replay
        </button>

        <div className="ml-auto flex items-center gap-2">
          <Gauge size={16} className="text-slate-400" />

          <select
            aria-label="Playback speed"
            value={speed}
            onChange={(e) =>
              setSpeed(Number(e.target.value))
            }
            className="rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-sm"
          >
            <option value={0.5}>0.5×</option>
            <option value={1}>1×</option>
            <option value={2}>2×</option>
            <option value={4}>4×</option>
          </select>
        </div>
      </div>

      {isFinished && (
        <div
          className={`mt-4 flex items-center gap-2 text-sm ${
            reachedGoal
              ? "text-emerald-400"
              : "text-amber-400"
          }`}
        >
          {reachedGoal && <CheckCircle2 size={16} />}

          {reachedGoal
            ? `Goal reached in ${totalSteps} steps!`
            : "Playback finished. Agent did not reach the goal."}
        </div>
      )}
    </section>
  );
}
