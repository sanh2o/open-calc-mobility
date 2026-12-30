export function compute({ density = 40, vf = 100, k0 = 40 } = {}) {
  const k = Math.max(0, Number.isFinite(Number(density)) ? Number(density) : 40);
  const vFree = Math.max(30, Number.isFinite(Number(vf)) ? Number(vf) : 100);
  const kOpt = Math.max(15, Number.isFinite(Number(k0)) ? Number(k0) : 40);
  const speedKph = vFree * Math.exp(-k / kOpt);
  const flowVph = k * speedKph;
  const qMax = kOpt * vFree / Math.E;
  return { speedKph, flowVph, qMax, capPct: (flowVph / qMax) * 100 };
}
