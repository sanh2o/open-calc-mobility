export function hullSpeedKnots(lwlM) {
  return 2.43 * Math.sqrt(Math.max(0, lwlM));
}
export function froudeNumber(speedKn, lwlM) {
  const v = speedKn * 0.514444;
  return v / Math.sqrt(9.80665 * Math.max(0.1, lwlM));
}
export function hullSpeedKmh(lwlM) {
  return hullSpeedKnots(lwlM) * 1.852;
}
