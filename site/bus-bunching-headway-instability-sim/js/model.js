export function headwayAtStop(stopN, alpha = 0.25, initLag = 1.0, baseH = 10) {
  const delta = Math.min(baseH, initLag * Math.pow(1 + Math.max(0, alpha), Math.max(0, stopN)));
  return { lead: baseH + delta, trail: Math.max(0, baseH - delta), delta };
}
export function bunchStop(alpha = 0.25, initLag = 1.0, baseH = 10) {
  if (alpha <= 0) return 999;
  return Math.ceil(Math.log(baseH / Math.max(0.05, initLag)) / Math.log(1 + alpha));
}
