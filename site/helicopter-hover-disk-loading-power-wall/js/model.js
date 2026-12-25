export function hoverPower(massKg, diskAreaM2, rho = 1.225, fm = 0.72) {
  const T = massKg * 9.81;
  const idealW = Math.pow(T, 1.5) / Math.sqrt(2 * rho * Math.max(0.01, diskAreaM2));
  const realW = idealW / fm;
  const diskLoadingKgM2 = massKg / Math.max(0.01, diskAreaM2);
  const wPerKg = realW / massKg;
  return { T, idealW, realW, diskLoadingKgM2, wPerKg };
}
