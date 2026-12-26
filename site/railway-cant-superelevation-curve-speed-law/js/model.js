export function equilibriumCantMm(vKmh, rM, gaugeMm = 1435) {
  const v = vKmh / 3.6;
  return (gaugeMm * v * v) / (9.80665 * Math.max(10, rM));
}
export function maxSafeSpeedKmh(rM, maxCantMm = 150, cantDefMm = 100, gaugeMm = 1435) {
  const effMm = maxCantMm + cantDefMm;
  const v = Math.sqrt((effMm * 9.80665 * Math.max(10, rM)) / gaugeMm);
  return v * 3.6;
}
