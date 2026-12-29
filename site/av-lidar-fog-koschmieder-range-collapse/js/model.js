export function compute({ clearRangeM, visM, decelMs2 }) {
  const R0 = Math.max(30, Number(clearRangeM));
  const V = Math.max(15, Number(visM));
  const a = Math.max(2.0, Number(decelMs2));
  const sigma = 3.912 / V; // Koschmieder 2% contrast extinction coefficient (1/m)
  // Solve (R / R0)^2 * exp(2 * sigma * R) = 1 via deterministic bisection
  let lo = 0;
  let hi = R0;
  for (let i = 0; i < 60; i++) {
    const mid = 0.5 * (lo + hi);
    const lhs = Math.pow(mid / R0, 2) * Math.exp(2 * sigma * mid);
    if (lhs < 1) lo = mid;
    else hi = mid;
  }
  const effRangeM = 0.5 * (lo + hi);
  const retainedPct = (effRangeM / R0) * 100;
  const tReact = 0.35; // AV perception + brake actuation latency (s)
  // v*tReact + v^2/(2*a) = effRangeM
  const vSafeMs = (-tReact + Math.sqrt(tReact * tReact + (2 * effRangeM) / a)) * a;
  const safeSpeedKmh = vSafeMs * 3.6;
  const attenDb = (2 * sigma * effRangeM * 10) / Math.LN10;
  return { effRangeM, retainedPct, safeSpeedKmh, attenDb };
}
