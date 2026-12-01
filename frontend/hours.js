// Formats a number of seconds as "h:mm" for long acquisitions.
export function formatHours(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) throw new RangeError("invalid duration")
  const totalMinutes = Math.floor(seconds / 60)
  const h = Math.floor(totalMinutes / 60)
  const m = totalMinutes % 60
  return `${h}:${String(m).padStart(2, "0")}`
}
