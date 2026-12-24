export function legHours(distKm, airKmh, windKmh) {
  return distKm / Math.max(200, airKmh + windKmh);
}
export function roundtripTaxMin(distKm, airKmh, windKmh) {
  const calm = 2 * distKm / airKmh;
  const actual = legHours(distKm, airKmh, windKmh) + legHours(distKm, airKmh, -windKmh);
  return (actual - calm) * 60;
}
