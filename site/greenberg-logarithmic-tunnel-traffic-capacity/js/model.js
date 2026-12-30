export function compute({ density = 36.79, vOpt = 40, kJam = 100 } = {}) {
  const vm = Math.max(15, Number.isFinite(Number(vOpt)) ? Number(vOpt) : 40);
  const kj = Math.max(40, Number.isFinite(Number(kJam)) ? Number(kJam) : 100);
  const k = Math.max(2, Math.min(kj * 0.99, Number.isFinite(Number(density)) ? Number(density) : kj / Math.E));
  const speedKph = vm * Math.log(kj / k);
  const flowVph = k * speedKph;
  const kCap = kj / Math.E;
  const qMax = kCap * vm;
  return { speedKph, flowVph, qMax, capPct: (flowVph / qMax) * 100 };
}
