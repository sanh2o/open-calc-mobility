export function dwellTime(pax, doors, secPerPax, overheadSec = 5) {
  return overheadSec + (pax * secPerPax) / Math.max(1, doors);
}
export function routeAvgSpeed(stopSpacingM, cruiseKmh, dwellSec) {
  const cruiseMs = cruiseKmh / 3.6;
  const runSec = stopSpacingM / cruiseMs + 8; // 8s accel/decel penalty
  return (stopSpacingM / (runSec + dwellSec)) * 3.6;
}
