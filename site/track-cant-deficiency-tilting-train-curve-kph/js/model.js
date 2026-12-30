export function compute({ radiusM, cantMm, deficiencyMm }) {
  const R = Math.max(150, Number(radiusM));
  const h = Math.max(0, Math.min(200, Number(cantMm)));
  const D = Math.max(0, Math.min(350, Number(deficiencyMm)));
  const g = 9.80665;
  const G = 1500; // standard gauge rail center-to-center mm (~1.50 m)
  const vEqKph = Math.sqrt((g * R * (h / G))) * 3.6;
  const vMaxKph = Math.sqrt((g * R * ((h + D) / G))) * 3.6;
  const latAccelG = D / G;
  const gainPct = vEqKph > 0 ? (vMaxKph - vEqKph) / vEqKph : 0;
  return { vEqKph, vMaxKph, latAccelG, gainPct };
}
