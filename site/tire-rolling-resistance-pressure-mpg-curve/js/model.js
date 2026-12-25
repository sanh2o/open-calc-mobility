export function crrAtPsi(baseCrr, basePsi, psi, exp = 0.45) {
  return baseCrr * Math.pow(basePsi / Math.max(10, psi), exp);
}
export function rollingPowerKw(massKg, crr, kmh) {
  return (crr * massKg * 9.81 * (kmh / 3.6)) / 1000;
}
export function rollingWhPerKm(massKg, crr) {
  return (crr * massKg * 9.81) / 3.6;
}
