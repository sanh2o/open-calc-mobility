export function compute({ headwaySec, demandVph, greenShare }) {
  const h = Math.max(1.5, Number(headwaySec));
  const d = Math.max(50, Number(demandVph));
  const g = Math.max(0.2, Math.min(1.0, Number(greenShare)));
  const capVph = (3600 / h) * g;
  const vcRatio = d / capVph;
  const delaySec = vcRatio < 0.98 ? (1 / Math.max(0.02, 1 - vcRatio) - 1) * h * 2.5 : 300;
  return { capVph, vcRatio, delaySec: Math.min(300, delaySec), headroomVph: capVph - d };
}
