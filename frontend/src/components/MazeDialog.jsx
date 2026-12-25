import { useState } from "react";
import { X } from "lucide-react";
import { layouts } from "../constants/layouts";

const sizes = Array.from({ length: 19 }, (_, index) => index + 2);

export default function MazeDialog({ modal, height, width, onPreset, onResize }) {
  const [rows, setRows] = useState(height);
  const [cols, setCols] = useState(width);

  function choose(layout) {
    modal.current.close();
    onPreset(layout);
  }

  function create() {
    modal.current.close();
    onResize(rows, cols);
  }

  return (
    <dialog ref={modal} className="mr-guide mr-chooser" aria-labelledby="maze-title">
      <div className="flex items-center justify-between">
        <h2 id="maze-title" className="font-semibold">Choose a maze</h2>
        <button type="button" className="rounded-lg p-2 hover:bg-slate-800"
          aria-label="Close" onClick={() => modal.current.close()}>
          <X size={18} />
        </button>
      </div>

      {Object.entries(layouts).map(([name, layout]) => (
        <button type="button" key={name} className="mr-layout" onClick={() => choose(layout)}>
          <span aria-hidden="true" className="mr-mini" style={{
            gridTemplateColumns: "repeat(" + layout.maze[0].length + ", 1fr)",
            aspectRatio: layout.maze[0].length + " / " + layout.maze.length,
          }}>
            {layout.maze.flat().map((cell, i) => <i key={i} data-wall={cell} />)}
          </span>
          {name}
          <small>{layout.maze.length} × {layout.maze[0].length}</small>
        </button>
      ))}

      <div className="my-4 grid grid-cols-2 gap-3">
        <label className="mr-field">Rows
          <select value={rows} onChange={(e) => setRows(Number(e.target.value))}>
            {sizes.map((n) => <option key={n}>{n}</option>)}
          </select>
        </label>
        <label className="mr-field">Columns
          <select value={cols} onChange={(e) => setCols(Number(e.target.value))}>
            {sizes.map((n) => <option key={n}>{n}</option>)}
          </select>
        </label>
      </div>
      <button type="button" onClick={create}
        className="w-full rounded-lg bg-blue-600 py-3 text-sm font-semibold text-white hover:bg-blue-500">
        Create empty maze
      </button>
      <p className="mt-3 text-xs text-slate-400">
        Choosing a maze replaces this board. Undo restores your previous layout.
      </p>
    </dialog>
  );
}
