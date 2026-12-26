export function totalConflicts(crossing, merge, diverge) {
  return crossing + merge + diverge;
}
export function weightedSeverity(crossing, merge, diverge, speedKmh = 30) {
  // Crossing impacts weight 3x, merge 1.5x, diverge 1x, scaled by kinetic energy (v/30)^2
  const keFactor = Math.pow(Math.max(10, speedKmh) / 30, 2);
  return (crossing * 3 + merge * 1.5 + diverge * 1) * keFactor;
}
