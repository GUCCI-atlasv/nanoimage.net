// Integer arithmetic avoids rounding a neutral grey one step down at a boundary.
export function tone(r: number, g: number, b: number) {
  return Math.floor((299 * r + 587 * g + 114 * b) / 1000)
}

export function thresholdRange(ink: number, paper: number) {
  // The editor turns values strictly below the threshold black.
  const low = Math.max(20, ink + 1)
  const high = Math.min(235, paper)
  return low <= high ? { low, high, middle: Math.floor((low + high) / 2) } : null
}
