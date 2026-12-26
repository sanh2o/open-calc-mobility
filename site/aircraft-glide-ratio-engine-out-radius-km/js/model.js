export function glideRangeKm(altKm, ld) {
  return Math.max(0, altKm) * Math.max(0, ld);
}
export function glideAreaKm2(altKm, ld) {
  const r = glideRangeKm(altKm, ld);
  return Math.PI * r * r;
}
export function glideAngleDeg(ld) {
  return (Math.atan(1 / Math.max(0.1, ld)) * 180) / Math.PI;
}
