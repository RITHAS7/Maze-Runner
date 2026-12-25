
import { useState, useEffect } from "react";

export default function usePathAnimation(path) {
  const [pathIndex, setPathIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);

  const totalSteps = Math.max(0, path.length - 1);

  const currentIndex = Math.min(
    pathIndex,
    totalSteps
  );

  const agentPosition = path[currentIndex] ?? null;

  const visitedCells = path.slice(
    0,
    currentIndex + 1
  );

  const isFinished =
    path.length > 0 && currentIndex === totalSteps;

  // Reset whenever a new training path arrives.
  useEffect(() => {
    setPathIndex(0);
    setIsPlaying(path.length > 1);
  }, [path]);

  // Advance the agent one step at a time.
  useEffect(() => {
    if (!isPlaying || currentIndex >= totalSteps) {
      return;
    }

    const timer = setTimeout(() => {
      setPathIndex((previous) =>
        Math.min(previous + 1, totalSteps)
      );
    }, 250 / speed);

    return () => clearTimeout(timer);
  }, [isPlaying, currentIndex, totalSteps, speed]);

  // Stop playback when the path ends.
  useEffect(() => {
    if (isFinished) {
      setIsPlaying(false);
    }
  }, [isFinished]);

  function play() {
    if (path.length <= 1) return;

    if (isFinished) {
      setPathIndex(0);
    }

    setIsPlaying(true);
  }

  function pause() {
    setIsPlaying(false);
  }

  // Step zero is the start. Scrubbing always leaves playback paused.
  function seek(step) {
    if (!Number.isFinite(step)) return;
    setIsPlaying(false);
    setPathIndex(Math.max(0, Math.min(Math.round(step), totalSteps)));
  }

  function replay() {
    setPathIndex(0);
    setIsPlaying(path.length > 1);
  }

  function reset() {
    setIsPlaying(false);
    setPathIndex(0);
  }

  return {
    pathIndex: currentIndex,
    totalSteps,
    agentPosition,
    visitedCells,
    isPlaying,
    isFinished,
    speed,
    setSpeed,
    play,
    pause,
    seek,
    replay,
    reset,
  };
}
