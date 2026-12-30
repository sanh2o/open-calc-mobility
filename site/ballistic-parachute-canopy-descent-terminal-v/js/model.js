export function compute({ massKg = 80, areaM2 = 28, cd = 1.4, rho = 1.225 } = {}) {
  const m = Math.max(1, Number.isFinite(Number(massKg)) ? Number(massKg) : 80);
  const A = Math.max(0.5, Number.isFinite(Number(areaM2)) ? Number(areaM2) : 28);
  const c = Math.max(0.4, Number.isFinite(Number(cd)) ? Number(cd) : 1.4);
  const r = Math.max(0.005, Number.isFinite(Number(rho)) ? Number(rho) : 1.225);
  const g = 9.80665;
  const vMs = Math.sqrt((2 * m * g) / (r * c * A));
  const equivDropM = (vMs * vMs) / (2 * g);
  return { vMs, vKph: vMs * 3.6, equivDropM, energyJ: 0.5 * m * vMs * vMs };
}
