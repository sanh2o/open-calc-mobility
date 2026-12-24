export function areaPerCarM2(angleDeg, aisleM = 7.0, w = 2.6, l = 5.2) {
  const th = (Math.max(15, Math.min(90, angleDeg)) * Math.PI) / 180;
  const pitch = w / Math.sin(th);
  const proj = l * Math.sin(th) + w * Math.cos(th);
  return pitch * (proj + aisleM / 2);
}
export function carsPer1000M2(angleDeg, aisleM = 7.0, w = 2.6, l = 5.2) {
  return 1000 / areaPerCarM2(angleDeg, aisleM, w, l);
}
