function smooth(lo, hi, x) {
  const t = Math.max(0, Math.min(1, (x - lo) / (hi - lo)))
  return t * t * (3 - 2 * t)
}

// Distance is the clock. Stopping, reversing and deep links need no separate timers.
export function daylight(position) {
  const angle = ((position + 1) * Math.PI) / 4
  const elevation = Math.cos(angle)
  return { angle, elevation, day: smooth(0, 0.85, elevation), night: 1 - smooth(-0.63, 0.04, elevation) }
}
