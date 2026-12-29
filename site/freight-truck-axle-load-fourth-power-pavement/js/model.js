export function compute({ grossTons, axles, overloadPct }) {
  const baseW = Math.max(1, Number(grossTons));
  const nAx = Math.max(2, Math.round(Number(axles)));
  const ov = Math.max(0, Number(overloadPct)) / 100;
  const totalTons = baseW * (1 + ov);
  const axleTons = totalTons / nAx;
  const refAxle = 8.16; // standard 80 kN (18,000 lb) AASHO reference single axle
  const esal = nAx * Math.pow(axleTons / refAxle, 4);
  const baseEsal = nAx * Math.pow((baseW / nAx) / refAxle, 4);
  const overloadMult = esal / baseEsal;
  // Benchmark 1.8 t passenger car (2 axles × 0.9 t each)
  const carEsal = 2 * Math.pow(0.9 / refAxle, 4);
  const carEquiv = esal / carEsal;
  return { totalTons, axleTons, esal, overloadMult, carEquiv };
}
