"use client";

import { useState, useSyncExternalStore } from "react";

const VIDEO_SRC = "/hero-field.mp4";

const WIDE_SCREEN = "(min-width: 768px)";
const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

function shouldPlayVideo(): boolean {
  const saveData =
    (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData ===
    true;
  return (
    window.matchMedia(WIDE_SCREEN).matches &&
    !window.matchMedia(REDUCED_MOTION).matches &&
    !saveData
  );
}

function subscribe(onChange: () => void) {
  const queries = [window.matchMedia(WIDE_SCREEN), window.matchMedia(REDUCED_MOTION)];
  queries.forEach((q) => q.addEventListener("change", onChange));
  return () => queries.forEach((q) => q.removeEventListener("change", onChange));
}

/**
 * Background field video for the hero. It is a 12-second, ~3 MB silent clip, and only loads on
 * tablet/desktop screens, and not when the visitor asks for reduced motion or
 * reduced data use. Everyone else keeps the still hero image underneath.
 */
export default function HeroVideo() {
  const enabled = useSyncExternalStore(subscribe, shouldPlayVideo, () => false);
  const [playing, setPlaying] = useState(false);

  if (!enabled) return null;

  return (
    <video
      src={VIDEO_SRC}
      autoPlay
      muted
      loop
      playsInline
      aria-hidden="true"
      onPlaying={() => setPlaying(true)}
      className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
        playing ? "opacity-100" : "opacity-0"
      }`}
    />
  );
}
