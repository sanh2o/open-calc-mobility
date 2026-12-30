export function compute({ blockage = 0.20, speedKts = 12 } = {}) {
  const b = Math.max(0.005, Math.min(0.65, Number(blockage) || 0.2));
  const v = Math.max(2, Number(speedKts) || 12);
  // Continuity approx: return flow factor = 1 / (1 - b)
  const relVel = 1 / (1 - b);
  const dragMult = relVel * relVel;
  const powerMult = dragMult * relVel;
  const returnKts = v * (relVel - 1);
  return { relVel, dragMult, powerMult, returnKts };
}
