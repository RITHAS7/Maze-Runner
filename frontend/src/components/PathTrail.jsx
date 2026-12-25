export default function PathTrail({ path, rows, cols }) {
  if (!path || path.length < 2) return null;

  // Each square spans one SVG unit. SVG uses x, y rather than row, column.
  const points = path
    .map(([row, col]) => (col + 0.5) + "," + (row + 0.5))
    .join(" ");

  return (
    <svg
      className="mr-trace"
      aria-hidden="true"
      viewBox={`0 0 ${cols} ${rows}`}
      preserveAspectRatio="none"
    >
      <polyline
        points={points}
        fill="none"
        stroke="currentColor"
        strokeWidth={0.095}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
