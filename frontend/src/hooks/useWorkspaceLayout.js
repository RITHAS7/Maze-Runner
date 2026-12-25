import { useLayoutEffect, useRef, useState } from "react";

// Only measure the two top panels. Chart height must not affect the decision.
export default function useWorkspaceLayout(hasResults) {
  const boardRef = useRef(null);
  const sidebarRef = useRef(null);
  const [tallSidebar, setTallSidebar] = useState(false);

  useLayoutEffect(() => {
    const board = boardRef.current;
    const sidebar = sidebarRef.current;
    if (!hasResults || !board || !sidebar) return;

    function measure() {
      // Keep full-width charts when the panels differ by only a few pixels.
      setTallSidebar(sidebar.offsetHeight > board.offsetHeight + 16);
    }

    measure();
    if (typeof ResizeObserver === "undefined") {
      window.addEventListener("resize", measure);
      sidebar.addEventListener("toggle", measure, true);
      return () => {
        window.removeEventListener("resize", measure);
        sidebar.removeEventListener("toggle", measure, true);
      };
    }

    const observer = new ResizeObserver(measure);
    observer.observe(board);
    observer.observe(sidebar);
    return () => observer.disconnect();
  }, [hasResults]);

  return { boardRef, sidebarRef, compact: hasResults && tallSidebar };
}
