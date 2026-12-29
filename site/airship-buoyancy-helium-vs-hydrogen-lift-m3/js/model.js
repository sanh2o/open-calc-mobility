export function compute({ volM3, gasMw, altKm }) {
  const V = Math.max(100, Number(volM3));
  const mw = Math.max(2.0, Math.min(28.0, Number(gasMw)));
  const h = Math.max(0, Math.min(20, Number(altKm)));
  const rhoAir = 1.225 * Math.exp(-h / 8.5);
  const rhoGas = rhoAir * (mw / 28.964);
  const netLiftPerM3 = Math.max(0, rhoAir - rhoGas);
  const grossLiftTons = (netLiftPerM3 * V) / 1000;
  const h2Frac = (1 - mw / 28.964) / (1 - 2.016 / 28.964);
  return { rhoAir, netLiftPerM3, grossLiftTons, h2Frac };
}
