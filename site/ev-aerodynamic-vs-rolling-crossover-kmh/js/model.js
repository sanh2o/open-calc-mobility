export function rollingForceN(massKg, crr) {
  return crr * massKg * 9.80665;
}
export function aeroForceN(speedKmh, cda, rho = 1.225) {
  const v = speedKmh / 3.6;
  return 0.5 * rho * cda * v * v;
}
export function crossoverSpeedKmh(massKg, crr, cda, rho = 1.225) {
  const v = Math.sqrt((2 * rollingForceN(massKg, crr)) / (rho * cda));
  return v * 3.6;
}
export function whPerKm(speedKmh, massKg, crr, cda, eff = 0.88) {
  const f = rollingForceN(massKg, crr) + aeroForceN(speedKmh, cda);
  // 1 N * 1000 m = 1000 J = 1000/3600 Wh
  return (f / 3.6) / eff;
}
