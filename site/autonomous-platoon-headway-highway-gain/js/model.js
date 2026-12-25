export function laneCapacityHr(speedKmh, tauSec, vehLenM = 4.5, gapM = 2.0) {
  const v = speedKmh / 3.6;
  const headway = tauSec + (vehLenM + gapM) / Math.max(1, v);
  return 3600 / headway;
}
export function spacingM(speedKmh, tauSec, gapM = 2.0) {
  return (speedKmh / 3.6) * tauSec + gapM;
}
