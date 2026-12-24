export function erlangCWaitMin(arrPerMin, c, svcSec) {
  const mu = 60 / Math.max(5, svcSec);
  const a = arrPerMin / mu;
  const rho = a / Math.max(1, c);
  if (rho >= 0.99) return 30;
  let sum = 0, term = 1;
  for (let n = 0; n < c; n++) {
    if (n > 0) term *= a / n;
    sum += term;
  }
  const cTerm = (term * a / c) / (1 - rho);
  const pWait = cTerm / (sum + cTerm);
  return pWait / (c * mu - arrPerMin);
}
export function utilization(arrPerMin, c, svcSec) {
  return arrPerMin / (Math.max(1, c) * (60 / Math.max(5, svcSec)));
}
