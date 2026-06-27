/**
 * Lightweight mutable bridge between the DOM scroll/pointer world and the
 * WebGL render loop. Both sides read/write plain objects so we never trigger
 * React re-renders inside the 60fps loop — the canvas just samples these.
 */

export const scrollState = {
  // Normalised progress through the whole document (0 → 1).
  progress: 0,
  // Raw scroll offset in pixels.
  scroll: 0,
  // Lenis velocity — drives shader distortion + chromatic aberration.
  velocity: 0,
};

export const pointerState = {
  // Raw pixel position.
  x: 0,
  y: 0,
  // Normalised device coords (-1 → 1), y up.
  nx: 0,
  ny: 0,
  // Smoothed values, lerped in the render loop for buttery parallax.
  sx: 0,
  sy: 0,
};

// Damped linear interpolation helper used across the WebGL layer.
export const damp = (current, target, lambda, dt) =>
  current + (target - current) * (1 - Math.exp(-lambda * dt));

export const clamp = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v));

export const mapRange = (value, inMin, inMax, outMin, outMax) =>
  outMin + ((value - inMin) * (outMax - outMin)) / (inMax - inMin);
