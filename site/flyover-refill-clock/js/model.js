export function vcRatio(t, { capAdd = 0.5, growth = 0.05, eps = 0.85, tau = 5.0 } = {}) {
  const cMult = 1 + Math.max(0.01, capAdd);
  const induced = Math.pow(cMult, eps * (1 - Math.exp(-t / Math.max(0.5, tau))));
  const organic = Math.pow(1 + Math.max(0, growth), t);
  return (organic * induced) / cMult;
}
export function solveRefillYears(params, maxYears = 40) {
  if (vcRatio(maxYears, params) < 1) return maxYears;
  let lo = 0, hi = maxYears;
  for (let i = 0; i < 60; i++) {
    const mid = (lo + hi) / 2;
    if (vcRatio(mid, params) >= 1) hi = mid; else lo = mid;
  }
  return (lo + hi) / 2;
}
export function trajectory(params, years = 20) {
  const out = [];
  for (let t = 0; t <= years; t += 0.5) out.push({ t, vc: vcRatio(t, params) });
  return out;
}
export function refillWithoutInduced(params) {
  const g = Math.max(1e-6, params.growth);
  return Math.log(1 + params.capAdd) / Math.log(1 + g);
}
