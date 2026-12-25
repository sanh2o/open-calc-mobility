// v in m/s, tsfc in g/(kN*s) -> 1e-6 kg/(N*s)
export function breguetRangeKm(v, ld, tsfcG, fuelFrac) {
  const g = 9.80665;
  const c = tsfcG * 1e-6; // kg/(N*s)
  const massRatio = 1 / Math.max(0.05, 1 - fuelFrac);
  const meters = (v / (g * c)) * ld * Math.log(massRatio);
  return meters / 1000;
}
export function fuelFractionForRange(targetKm, v, ld, tsfcG) {
  const g = 9.80665, c = tsfcG * 1e-6;
  const expTerm = (targetKm * 1000 * g * c) / (v * ld);
  return 1 - Math.exp(-expTerm);
}
