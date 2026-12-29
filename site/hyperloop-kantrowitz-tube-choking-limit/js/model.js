function betaMaxAtMach(M) {
  const g = 1.4;
  const exp = (g + 1) / (2 * (g - 1)); // 3.0 for diatomic air
  const aStarOverA = M * Math.pow((g + 1) / 2, exp) * Math.pow(1 + ((g - 1) / 2) * M * M, -exp);
  return 1 - aStarOverA;
}
export function compute({ blockPct, podMach, soundKmh }) {
  const beta = Math.max(0.01, Math.min(0.85, Number(blockPct) / 100));
  const M = Math.max(0.05, Math.min(0.95, Number(podMach)));
  const aKmh = Math.max(1000, Number(soundKmh));
  // Solve betaMaxAtMach(Mcrit) = beta via bisection (monotonically decreasing on (0,1))
  let lo = 0.001, hi = 0.9999;
  for (let i = 0; i < 60; i++) {
    const mid = 0.5 * (lo + hi);
    if (betaMaxAtMach(mid) > beta) lo = mid;
    else hi = mid;
  }
  const critMach = 0.5 * (lo + hi);
  const critKmh = critMach * aKmh;
  const podKmh = M * aKmh;
  const maxBlockAtPodPct = betaMaxAtMach(M) * 100;
  const isChoked = M > critMach ? 1 : 0;
  const tubeToPodDia = 1 / Math.sqrt(beta);
  return { critMach, critKmh, podKmh, maxBlockAtPodPct, isChoked, tubeToPodDia };
}
