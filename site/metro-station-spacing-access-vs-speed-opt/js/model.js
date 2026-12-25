export function optimalSpacingM(tripM, tStopSec, walkMs = 1.25) {
  return Math.sqrt(4 * walkMs * tripM * tStopSec);
}
export function totalTripMin(spacingM, tripM, tStopSec, walkMs = 1.25, cruiseMs = 18) {
  const walkSec = (spacingM / 4) / walkMs * 2; // origin + destination avg walk ≈ S/4 each
  const stopPenalty = (tripM / spacingM) * tStopSec;
  const runSec = tripM / cruiseMs;
  return (walkSec + stopPenalty + runSec) / 60;
}
