export function compute({ density, widthM }) {
  const k = Math.max(0.05, Math.min(5.35, Number(density)));
  const W = Math.max(1.0, Number(widthM));
  // Weidmann (1993) fundamental relation: v(k) = v0 * (1 - exp(-gamma * (1/k - 1/kmax)))
  const v0 = 1.34, kMax = 5.4, gamma = 1.913;
  const speedMs = v0 * (1 - Math.exp(-gamma * (1 / k - 1 / kMax)));
  const flowPerMMin = k * speedMs * 60;
  const totalPaxMin = flowPerMMin * W;
  const areaPerPax = 1 / k;
  return { speedMs, flowPerMMin, totalPaxMin, areaPerPax };
}
