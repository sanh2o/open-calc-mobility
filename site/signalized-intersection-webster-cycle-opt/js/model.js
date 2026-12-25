export function websterCycle(lostSec, sumY) {
  return (1.5 * lostSec + 5) / Math.max(0.05, 1 - sumY);
}
export function effectiveGreen(cycle, lostSec) {
  return Math.max(0, cycle - lostSec);
}
export function greenEfficiency(cycle, lostSec) {
  return effectiveGreen(cycle, lostSec) / Math.max(1, cycle);
}
