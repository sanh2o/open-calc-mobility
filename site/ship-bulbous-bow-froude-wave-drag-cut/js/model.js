export function froudeNumber(knots, lengthM) {
  const v = knots * 0.514444;
  return v / Math.sqrt(9.80665 * Math.max(1, lengthM));
}
export function kelvinWavelengthM(knots) {
  const v = knots * 0.514444;
  return (2 * Math.PI * v * v) / 9.80665;
}
// Illustrative wave-cancellation net fuel change (%) peaked around Fn = 0.26
export function bulbFuelDeltaPct(fn) {
  const waveSave = 15 * Math.exp(-Math.pow((fn - 0.26) / 0.08, 2));
  return 2.5 - waveSave; // negative = fuel saved
}
