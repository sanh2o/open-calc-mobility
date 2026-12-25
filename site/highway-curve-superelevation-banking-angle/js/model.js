export function maxCurveSpeedKmh(radiusM, bankSlope, friction = 0) {
  const g = 9.81;
  const v = Math.sqrt(Math.max(0, g * radiusM * (bankSlope + friction) / (1 - bankSlope * friction)));
  return v * 3.6;
}
export function requiredFriction(speedKmh, radiusM, bankSlope) {
  const v = speedKmh / 3.6, g = 9.81;
  const lat = (v * v) / (g * radiusM);
  return (lat - bankSlope) / (1 + lat * bankSlope);
}
