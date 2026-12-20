export function erlangCWaitMin(lambda, mu, c) {
  const rho = lambda / (c * mu);
  if (rho >= 0.999) return { rho, probWait: 1, waitMin: 999 };
  const a = lambda / mu;
  let sum = 0, term = 1;
  for (let n = 0; n < c; n++) { if (n > 0) term *= a / n; sum += term; }
  const top = (term * (a / c)) / (1 - rho);
  const probWait = top / (sum + top);
  const waitMin = probWait / (c * mu - lambda);
  return { rho, probWait, waitMin };
}
export function hallMetrics(d, desks, egateShare = 0.0) {
  const avgSec = (1 - egateShare) * d.manual_sec + egateShare * d.egate_sec;
  const mu = 60 / avgSec; // pax/min/desk
  return { desks, egateShare, avgSec, ...erlangCWaitMin(d.arrival_pax_min, mu, desks) };
}
