export function cyclingWatts(vKmh, gradePct = 0, massKg = 85, cdA = 0.32, crr = 0.005, rho = 1.225) {
  const v = vKmh / 3.6;
  const g = 9.80665;
  const grade = gradePct / 100;
  const pRoll = crr * massKg * g * v;
  const pGrav = massKg * g * grade * v;
  const pAero = 0.5 * rho * cdA * v * v * v;
  return { pRoll, pGrav, pAero, total: pRoll + pGrav + pAero };
}
