export default function PathTrail({
  path,
  rows,
  cols,
  gap = 5,
}) {
  if (!path || path.length < 2) {
    return null;
  }

  function getCoordinate(index, count) {
    const percentage =
      ((index + 0.5) / count) * 100;

    const offset =
      gap * ((index + 0.5) / count - 0.5);

    return `calc(${percentage}% + ${offset}px)`;
  }

  return (
    <svg
      className="pointer-events-none absolute inset-0 z-10 h-full w-full overflow-visible"
      aria-hidden="true"
    >
      {path.slice(1).map((position, i) => {
        const previous = path[i];

        return (
          <line
            key={i}
            x1={getCoordinate(previous[1], cols)}
            y1={getCoordinate(previous[0], rows)}
            x2={getCoordinate(position[1], cols)}
            y2={getCoordinate(position[0], rows)}
            stroke="#60a5fa"
            strokeWidth="3"
            strokeLinecap="round"
            opacity="0.85"
          />
        );
      })}
    </svg>
  );
}
