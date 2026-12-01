// Volume pumped through the flowcell, in millilitres.
// flowRate is in millilitres per minute, seconds is the pumping time.
export function pumpedVolume(flowRate, seconds) {
  if (flowRate < 0 || seconds < 0) throw new RangeError("negative input")
  const minutes = seconds / 60
  return (flowRate * minutes) / 60
}
