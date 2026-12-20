function fact(n) { let r = 1; for (let i = 2; i <= n; i++) r *= i; return r; }
export function erlangC(c, arrVph, serviceS) {
  const mu = 3600 / Math.max(0.5, serviceS);
  const a = arrVph / mu;
  const rho = a / c;
  if (rho >= 0.999) return { rho, stable: false, waitS: Infinity, probWait: 1, capacityVph: c * mu };
  let sum = 0;
  for (let k = 0; k < c; k++) sum += Math.pow(a, k) / fact(k);
  const tail = (Math.pow(a, c) / fact(c)) * (1 / (1 - rho));
  const p0 = 1 / (sum + tail);
  const probWait = tail * p0;
  const wqS = (probWait / (c * mu - arrVph)) * 3600;
  return { rho, stable: true, waitS: wqS, totalS: wqS + serviceS, probWait, capacityVph: c * mu };
}
export function mixedPlazaQueue({ lanes = 6, arrVph = 1600, serviceS = 4.2, faultPct = 0.05, faultServiceS = 45 } = {}) {
  const effServiceS = (1 - faultPct) * serviceS + faultPct * faultServiceS;
  const main = erlangC(lanes, arrVph, effServiceS);
  const clean = erlangC(lanes, arrVph, serviceS);
  return { lanes, arrVph, serviceS, faultPct, faultServiceS, effServiceS, main, clean, faultPenaltyS: main.stable ? main.waitS - clean.waitS : Infinity };
}
