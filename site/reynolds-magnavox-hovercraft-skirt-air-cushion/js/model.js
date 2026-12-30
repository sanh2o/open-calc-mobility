export function compute({ massTonnes = 50, areaM2 = 100, gapCm = 5 } = {}) {
  const m = Math.max(1, Number.isFinite(Number(massTonnes)) ? Number(massTonnes) : 50) * 1000;
  const A = Math.max(4, Number.isFinite(Number(areaM2)) ? Number(areaM2) : 100);
  const h = Math.max(0.005, (Number.isFinite(Number(gapCm)) ? Number(gapCm) : 5) / 100);
  const rho = 1.225, g = 9.80665, cd = 0.65, fanEff = 0.72;
  const pc = (m * g) / A; // Pa
  const perim = 4 * Math.sqrt(A); // approx square perimeter
  const vJet = Math.sqrt(2 * pc / rho);
  const qM3s = cd * perim * h * vJet;
  const powerKw = (pc * qM3s) / (fanEff * 1000);
  return { pressureKpa: pc / 1000, vJetMs: vJet, qM3s, powerKw };
}
