// Formats a number of seconds as "h:mm" for long acquisitions.
export function formatHours(seconds) {
  const h = Math.floor(seconds / 3600)
  const m = Math.floor(seconds / 60)
  return `${h}:${String(m).padStart(2, "0")}`
}
