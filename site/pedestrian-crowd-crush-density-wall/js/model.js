export function walkSpeedMs(rho) {
  const r = Math.max(0.1, rho);
  if (r >= 5.4) return 0;
  return Math.max(0, 1.34 * (1 - Math.exp(-1.913 * (1 / r - 1 / 5.4))));
}
export function flowRate(rho) { return Math.max(0.1, rho) * walkSpeedMs(rho); }
