export function compute({ angleDeg = 28.5, orbVelKms = 7.67 } = {}) {
  const th = Math.max(0, Math.min(180, Number.isFinite(Number(angleDeg)) ? Number(angleDeg) : 28.5)) * Math.PI / 180;
  const v = Math.max(0.5, Number.isFinite(Number(orbVelKms)) ? Number(orbVelKms) : 7.67);
  const dvKms = 2 * v * Math.sin(th / 2);
  const pctOfV = (dvKms / v) * 100;
  // Propellant fraction for typical Isp = 320 s (ve = 3.138 km/s)
  const propFracPct = (1 - Math.exp(-dvKms / 3.138)) * 100;
  return { dvKms, pctOfV, propFracPct };
}
