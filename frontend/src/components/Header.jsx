import { useRef } from "react";
import { BookOpen, LoaderCircle, X, Zap } from "lucide-react";
import AboutProject from "./AboutProject";
import Runner from "./Runner";

export default function Header({ onTrain, loading, problem, blocked }) {
  const guide = useRef(null);

  return (
    <>
      <header className="mr-top">
        <div className="mr-shell">
          <h1><span className="mr-brand"><Runner /></span>Maze Runner</h1>
          <span className="mr-kicker">Q-learning studio</span>
          <div className="mr-actions">
            <button
              type="button"
              className="mr-help"
              aria-label="Guide"
              onClick={() => guide.current.showModal()}
            >
              <BookOpen size={17} /><span>Guide</span>
            </button>
            <button
              type="button"
              className="mr-primary"
              onClick={onTrain}
              disabled={loading || !!problem || !!blocked}
              title={blocked ? "Open a route from Start to Goal" : problem || "Train on this maze"}
            >
              {loading
                ? <LoaderCircle size={17} className="animate-spin" />
                : <Zap size={17} fill="currentColor" />}
              {loading ? "Training…" : "Train agent"}
            </button>
          </div>
        </div>
        {problem && <p className="mr-shell pb-2 text-xs text-amber-300">{problem}</p>}
      </header>

      <dialog className="mr-guide" ref={guide} aria-label="Maze Runner guide">
        <div className="flex items-center justify-between gap-3 p-4">
          <h2 className="font-semibold">Using Maze Runner</h2>
          <button type="button" aria-label="Close guide" className="rounded-lg p-2 hover:bg-slate-800"
            onClick={() => guide.current.close()}>
            <X size={18} />
          </button>
        </div>
        <p className="px-5 pb-4 text-sm leading-relaxed text-slate-400">
          Drag to draw or erase. Use Start and Goal on open cells.
          Select the grid size to choose a preset or create an empty maze. Undo a stroke with
          Ctrl or ⌘ + Z and add Shift to redo. Select Train agent to run
          Q-learning and replay the learned route.
        </p>
        <AboutProject />
      </dialog>
    </>
  );
}
