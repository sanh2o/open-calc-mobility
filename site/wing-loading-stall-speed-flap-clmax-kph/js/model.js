export function compute({ wingLoad = 600, clMax = 2.4, airRho = 1.225 } = {}) {
  const wl = Math.max(20, Number(wingLoad) || 600); // kg/m2
  const cl = Math.max(0.8, Number(clMax) || 2.4);
  const rho = Math.max(0.7, Number(airRho) || 1.225);
  const g = 9.80665;
  const vMs = Math.sqrt((2 * wl * g) / (rho * cl));
  const vKph = vMs * 3.6;
  const vKts = vMs * 1.94384;
  // Runway kinetic energy index ~ v^2
  const stopIdx = (vKph / 200) * (vKph / 200);
  return { vMs, vKph, vKts, stopIdx };
}
