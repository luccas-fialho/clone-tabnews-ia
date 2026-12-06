"use client";

import { useState, useCallback, useSyncExternalStore } from "react";
import Confetti from "react-confetti";

const subscribeToResize = (callback) => {
  window.addEventListener("resize", callback, { passive: true });
  return () => window.removeEventListener("resize", callback);
};

const getWindowWidth = () => window.innerWidth;
const getWindowHeight = () => window.innerHeight;
const getServerDimension = () => 0;

export default function ConfettiAnimation() {
  const width = useSyncExternalStore(
    subscribeToResize,
    getWindowWidth,
    getServerDimension,
  );
  const height = useSyncExternalStore(
    subscribeToResize,
    getWindowHeight,
    getServerDimension,
  );
  const [isComplete, setIsComplete] = useState(false);

  const handleComplete = useCallback(() => {
    setIsComplete(true);
  }, []);

  if (width === 0 || height === 0 || isComplete) {
    return null;
  }

  return (
    <Confetti
      width={width}
      height={height}
      recycle={false}
      numberOfPieces={350}
      gravity={0.18}
      onConfettiComplete={handleComplete}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: 9999,
      }}
    />
  );
}
