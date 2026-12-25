import { useEffect, useRef } from "react";

// A fast pointer can move several squares between browser events.
function paintBetween(previous, next, paint) {
  const [row, col] = next;
  if (!previous) {
    paint(row, col);
    return;
  }

  const dr = row - previous[0];
  const dc = col - previous[1];
  const steps = Math.max(Math.abs(dr), Math.abs(dc));

  // Skip the previous cell. A stationary pointer makes zero calls.
  for (let i = 1; i <= steps; i++) {
    paint(
      Math.round(previous[0] + dr * i / steps),
      Math.round(previous[1] + dc * i / steps)
    );
  }
}

export default function useMazeDrawing(rows, cols, gap, tool, onCellClick) {
  const stroke = useRef(null);
  const drawingTool = tool === "wall" || tool === "erase";

  useEffect(() => {
    function cancel() {
      const active = stroke.current;
      stroke.current = null;
      if (active?.grid.hasPointerCapture(active.id)) {
        active.grid.releasePointerCapture(active.id);
      }
    }

    window.addEventListener("blur", cancel);
    return () => {
      window.removeEventListener("blur", cancel);
      cancel();
    };
  }, [rows, cols, tool]);

  function visit(event) {
    const active = stroke.current;
    if (!active || active.id !== event.pointerId) return;

    const box = active.grid.getBoundingClientRect();
    const x = event.clientX - box.left;
    const y = event.clientY - box.top;
    const outside = x < 0 || y < 0 || x >= box.width || y >= box.height;
    if (outside && !active.last) return;

    // Split the CSS gap evenly between neighboring tiles.
    function index(offset, size, count) {
      const cell = Math.floor((offset + gap / 2) * count / (size + gap));
      return Math.max(0, Math.min(count - 1, cell));
    }

    const next = [index(y, box.height, rows), index(x, box.width, cols)];
    paintBetween(active.last, next, (row, col) => {
      onCellClick(row, col, active.token);
    });
    // Paint to the edge on exit, then start fresh on re-entry.
    active.last = outside ? null : next;
  }

  function begin(event) {
    if (!event.isPrimary || event.button !== 0 || stroke.current) return;
    const grid = event.currentTarget;
    if (grid.closest("fieldset:disabled")) return;

    event.preventDefault();
    event.target.closest("button")?.focus({ preventScroll: true });
    grid.setPointerCapture(event.pointerId);
    stroke.current = { id: event.pointerId, grid, last: null, token: Symbol("stroke") };
    visit(event);
  }

  function finish(event) {
    const active = stroke.current;
    if (!active || active.id !== event.pointerId) return;
    if (event.type === "pointerup") visit(event);
    stroke.current = null;
    if (active.grid.hasPointerCapture(active.id)) {
      active.grid.releasePointerCapture(active.id);
    }
  }

  const gridEvents = drawingTool ? {
    onPointerDown: begin,
    onPointerMove(event) {
      if (event.pointerType === "mouse" && !(event.buttons & 1)) {
        finish(event);
      } else {
        visit(event);
      }
    },
    onPointerUp: finish,
    onPointerCancel: finish,
    onLostPointerCapture: finish,
  } : {};

  function handleClick(event, row, col) {
    // Pointer strokes already paint on press. Keep keyboard activation
    // and ordinary clicks for Start and Goal.
    if (!drawingTool || event.detail === 0) onCellClick(row, col);
  }

  return { gridEvents, handleClick, drawingTool, stroke };
}
