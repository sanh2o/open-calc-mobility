export function flowVehHr(k, vf = 100, kj = 140) {
  const kc = Math.max(0, Math.min(kj, k));
  return vf * kc * (1 - kc / kj);
}
export function shockwaveKmh(k1, k2 = 140, vf = 100, kj = 140) {
  if (Math.abs(k2 - k1) < 1e-6) return 0;
  return (flowVehHr(k2, vf, kj) - flowVehHr(k1, vf, kj)) / (k2 - k1);
}
