export function potKwh(massKg, climbM) {
  return (Math.max(0, massKg) * 9.81 * Math.max(0, climbM)) / 3.6e6;
}
export function regenLedger(massKg, climbM, etaUp = 0.90, etaRegen = 0.70) {
  const pot = potKwh(massKg, climbM);
  const used = pot / Math.max(0.1, etaUp);
  const back = pot * Math.max(0, Math.min(1, etaRegen));
  return { pot, used, back, net: used - back, rtPct: (back / Math.max(1e-9, used)) * 100 };
}
