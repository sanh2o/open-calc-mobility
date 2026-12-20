export function voyageStats(d, vKt, { waccPct = d.wacc_pct } = {}) {
  const days = d.dist_nm / (vKt * 24);
  const refDays = d.dist_nm / (d.ref_kt * 24);
  const fuelPerDay = d.ref_fuel_t_day * ((vKt / d.ref_kt) ** 3);
  const tripFuelT = fuelPerDay * days;
  const refTripFuelT = d.ref_fuel_t_day * refDays;
  const fuelSavedPct = (1 - tripFuelT / refTripFuelT) * 100;
  const fuelCostUsd = tripFuelT * d.fuel_usd_t;
  const fuelSavedUsd = (refTripFuelT - tripFuelT) * d.fuel_usd_t;
  const extraDays = days - refDays;
  const invCostUsd = d.cargo_val_usd_m * 1e6 * (waccPct / 100) * (extraDays / 365);
  return { vKt, days, extraDays, fuelPerDay, tripFuelT, fuelSavedPct, fuelCostUsd, fuelSavedUsd, invCostUsd, netSaveUsd: fuelSavedUsd - invCostUsd };
}
