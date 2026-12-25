export function speedAtDensity(k, vf, kj) {
  return Math.max(0, vf * (1 - k / kj));
}
export function flowAtDensity(k, vf, kj) {
  return k * speedAtDensity(k, vf, kj);
}
export function maxFlow(vf, kj) {
  return 0.25 * vf * kj;
}
