export function kineticWh(massKg, vKmh) {
  const v = vKmh / 3.6;
  return (0.5 * massKg * v * v) / 3600;
}
export function recoveredWh(massKg, vKmh, oneWayEff = 0.80) {
  return kineticWh(massKg, vKmh) * oneWayEff;
}
export function roundTripPct(oneWayEff = 0.80) {
  return oneWayEff * oneWayEff * 100;
}
