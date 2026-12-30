export function compute({ heightM = 2, spanM = 20 } = {}) {
  const h = Math.max(0.2, Number(heightM) || 2);
  const b = Math.max(4, Number(spanM) || 20);
  const hb = h / b;
  const x = 16 * hb;
  const factor = (x * x) / (1 + x * x);
  const savedPct = (1 - factor) * 100;
  return { hb, dragFactorPct: factor * 100, savedPct, ldBoostMult: 1 / Math.max(0.05, factor) };
}
