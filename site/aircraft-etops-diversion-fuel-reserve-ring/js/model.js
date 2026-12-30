export function compute({ etopsMin, oneEngKn, headwindKn }) {
  const mins = Math.max(30, Number(etopsMin));
  const tas = Math.max(300, Number(oneEngKn));
  const hw = Math.max(0, Math.min(120, Number(headwindKn)));
  const radiusNm = (mins / 60) * tas;
  const effRadiusNm = (mins / 60) * Math.max(200, tas - hw);
  const areaMillionNm2 = (Math.PI * effRadiusNm * effRadiusNm) / 1e6;
  // Critical-point reserve fuel ~5.8 t/hr widebody OEI + 5% icing/contingency
  const reserveFuelT = (mins / 60) * 5.8 * 1.05;
  return { radiusNm, effRadiusNm, areaMillionNm2, reserveFuelT };
}
