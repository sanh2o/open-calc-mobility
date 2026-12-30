export function compute({ mach = 0.80 } = {}) {
  const M = Math.max(0, Math.min(0.96, Number.isFinite(Number(mach)) ? Number(mach) : 0.80));
  const beta = Math.sqrt(1 - M * M);
  const pgFactor = 1 / beta;
  const boostPct = (pgFactor - 1) * 100;
  return { pgFactor, boostPct, beta };
}
