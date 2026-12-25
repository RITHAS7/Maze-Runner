
import { BrainCircuit, FlaskConical } from "lucide-react";

export default function Header() {
  return (
    <header className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-6">
      <div className="flex items-center gap-4">
        <div className="rounded-xl bg-blue-600 p-3">
          <BrainCircuit size={28} />
        </div>

        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            Maze Runner{" "}
            <span className="text-blue-400">2.0</span>
          </h1>

          <p className="mt-1 text-sm text-slate-400">
            Interactive Reinforcement Learning Playground
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 rounded-full border border-slate-700 px-4 py-2 text-xs text-slate-400">
        <FlaskConical size={14} />
        Q-Learning Experiment
      </div>
    </header>
  );
}
