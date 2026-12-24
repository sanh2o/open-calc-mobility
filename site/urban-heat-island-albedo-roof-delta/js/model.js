export function absorbedWm2(alpha, sunWm2 = 800) {
  return (1 - Math.max(0, Math.min(1, alpha))) * Math.max(0, sunWm2);
}
export function savedVsTarWm2(alpha, sunWm2 = 800, tarAlpha = 0.08) {
  return Math.max(0, absorbedWm2(tarAlpha, sunWm2) - absorbedWm2(alpha, sunWm2));
}
