export function compute({ moves, cranes, singleRate, tandemPct }) {
  const Q = Math.max(100, Number(moves));
  const C = Math.max(1, Math.round(Number(cranes)));
  const R = Math.max(10, Number(singleRate));
  const f = Math.max(0, Math.min(1, Number(tandemPct) / 100));
  const delta = 0.18; // +18% cycle time penalty for dual-40ft tandem spreader alignment
  const singleDwellHr = Q / (C * R);
  // Single boxes take Q(1-f)/R crane-hr; tandem pairs take (Q*f/2)*(1+delta)/R crane-hr
  const tandemFactor = 1 - f * (1 - delta) / 2;
  const tandemDwellHr = singleDwellHr * tandemFactor;
  const hoursSaved = singleDwellHr - tandemDwellHr;
  const dwellCutPct = 1 - tandemFactor;
  const effMovesPerCraneHr = R / tandemFactor;
  return { singleDwellHr, tandemDwellHr, hoursSaved, dwellCutPct, effMovesPerCraneHr };
}
