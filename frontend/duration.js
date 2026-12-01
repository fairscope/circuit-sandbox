// Formats a number of seconds as "m:ss" for the acquisition timer.
export function formatDuration(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) throw new RangeError("invalid duration")
  const whole = Math.floor(seconds)
  const m = Math.floor(whole / 60)
  const s = whole % 60
  return `${m}:${String(s).padStart(2, "0")}`
}
