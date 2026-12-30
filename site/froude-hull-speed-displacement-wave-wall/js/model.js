export function compute({ waterlineM = 9.0 } = {}) {
  const L = Math.max(1.5, Number.isFinite(Number(waterlineM)) ? Number(waterlineM) : 9.0);
  const lFt = L * 3.28084;
  const hullKt = 1.34 * Math.sqrt(lFt);
  const hullKph = hullKt * 1.852;
  const froudeNum = (hullKt * 0.514444) / Math.sqrt(9.80665 * L);
  return { hullKt, hullKph, froudeNum, lFt };
}
