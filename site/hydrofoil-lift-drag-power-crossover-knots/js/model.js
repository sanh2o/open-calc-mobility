export function compute({ massT, speedKt, foilLD, admC }) {
  const m = Math.max(2, Number(massT)); // metric tonnes
  const vKt = Math.max(5, Number(speedKt));
  const ld = Math.max(6, Number(foilLD));
  const C = Math.max(100, Number(admC)); // Admiralty coefficient
  const eta = 0.68; // propulsive efficiency
  const vMs = vKt * 0.514444;
  // Foil-borne shaft power (kW): Drag = m*g / (L/D)
  const foilKw = ((m * 9.81) / (ld * eta)) * vMs;
  // Reference displacement/semi-planing shaft power via Admiralty formula: P = m^(2/3) * V^3 / C
  const hullKw = (Math.pow(m, 2 / 3) * Math.pow(vKt, 3)) / C;
  const powerSavedPct = (1 - foilKw / hullKw) * 100;
  // Speed (kt) where hullKw == foilKw
  const crossoverKt = Math.sqrt(((m * 9.81 * 0.514444) / (ld * eta)) / (Math.pow(m, 2 / 3) / C));
  const kwhPerNmFoil = foilKw / vKt;
  return { foilKw, hullKw, powerSavedPct, crossoverKt, kwhPerNmFoil };
}
