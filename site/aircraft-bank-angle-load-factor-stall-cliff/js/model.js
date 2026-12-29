export function compute({ bankDeg, baseStallKts, airspeedKts }) {
  const phi = Math.max(1, Math.min(82, Number(bankDeg))) * Math.PI / 180;
  const vs1 = Math.max(20, Number(baseStallKts));
  const vKts = Math.max(30, Number(airspeedKts));
  const loadG = 1 / Math.cos(phi);
  const stallFactor = Math.sqrt(loadG);
  const bankStallKts = vs1 * stallFactor;
  const stallMarginKts = vKts - bankStallKts;
  const vMs = vKts * 0.514444;
  const turnRadiusM = (vMs * vMs) / (9.80665 * Math.tan(phi));
  return { loadG, stallFactor, bankStallKts, stallMarginKts, turnRadiusM };
}
