export function compute({ massKg = 1000, diamM = 10 } = {}) {
  const m = Math.max(0.5, Number.isFinite(Number(massKg)) ? Number(massKg) : 1000);
  const D = Math.max(0.4, Number.isFinite(Number(diamM)) ? Number(diamM) : 10);
  const g = 9.80665, rho = 1.225;
  const thrustN = m * g;
  const areaM2 = (Math.PI * D * D) / 4;
  const diskLoad = thrustN / areaM2; // N/m^2
  const pIndW = Math.pow(thrustN, 1.5) / Math.sqrt(2 * rho * areaM2);
  const pIndKw = pIndW / 1000;
  const vIndMs = Math.sqrt(thrustN / (2 * rho * areaM2));
  return { pIndKw, diskLoad, vIndMs, wPerKg: pIndW / m };
}
