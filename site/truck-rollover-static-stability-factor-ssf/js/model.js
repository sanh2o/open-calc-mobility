export function compute({ trackM, cgHeightM, curveRadiusM }) {
  const T = Math.max(0.5, Number(trackM));
  const H = Math.max(0.2, Number(cgHeightM));
  const R = Math.max(10, Number(curveRadiusM));
  const g = 9.81;
  const ssf = T / (2 * H);
  // Real suspension compliance lowers dynamic rollover threshold by ~15%
  const dynThreshG = 0.85 * ssf;
  const vRollKmh = Math.sqrt(dynThreshG * g * R) * 3.6;
  const rollsBeforeSkid = dynThreshG < 0.80 ? 1 : 0;
  return { ssf, dynThreshG, vRollKmh, rollsBeforeSkid };
}
