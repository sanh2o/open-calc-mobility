export function speedStats(d, v, { exp = d.nilsson_exp } = {}) {
  const ratio = v / d.base_kmh;
  const roll = d.fuel_at_130_l100 * (1 - d.aero_share_at_130);
  const aero = d.fuel_at_130_l100 * d.aero_share_at_130 * (ratio ** 2);
  const fuelL100 = roll + aero;
  const minPer100 = (100 / v) * 60;
  const minSavedVs130 = ((100 / d.base_kmh) - (100 / v)) * 60;
  const fatalityMult = ratio ** exp;
  const fuelDeltaPct = ((fuelL100 / d.fuel_at_130_l100) - 1) * 100;
  return { v, fuelL100, fuelDeltaPct, minPer100, minSavedVs130, fatalityMult };
}
