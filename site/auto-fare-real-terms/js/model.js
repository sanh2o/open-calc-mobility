export function fareEconomics(city, { cngOverride = null, deadheadOverride = null } = {}) {
  const cngCurr = cngOverride ?? city.curr_cng_kg;
  const dh = deadheadOverride ?? city.deadhead_share;
  const cpiRatio = city.curr_cpi / city.base_cpi;
  const realCurrFareInBase = city.curr_per_km / cpiRatio;
  const realFareChangePct = ((realCurrFareInBase - city.base_per_km) / city.base_per_km) * 100;
  const cngChangePct = ((cngCurr - city.base_cng_kg) / city.base_cng_kg) * 100;
  const fuelPerRevKmBase = city.base_cng_kg / (city.km_per_kg_cng * (1 - city.deadhead_share));
  const fuelPerRevKmCurr = cngCurr / (city.km_per_kg_cng * (1 - dh));
  const netBasePerKm = city.base_per_km - fuelPerRevKmBase;
  const netCurrPerKm = city.curr_per_km - fuelPerRevKmCurr;
  const realNetCurrInBase = netCurrPerKm / cpiRatio;
  const realNetChangePct = ((realNetCurrInBase - netBasePerKm) / netBasePerKm) * 100;
  const dailyNetCurrRs = netCurrPerKm * city.daily_rev_km;
  const fuelShareCurrPct = (fuelPerRevKmCurr / city.curr_per_km) * 100;
  return { cpiRatio, realCurrFareInBase, realFareChangePct, cngChangePct, fuelPerRevKmBase, fuelPerRevKmCurr, netBasePerKm, netCurrPerKm, realNetCurrInBase, realNetChangePct, dailyNetCurrRs, fuelShareCurrPct };
}
export function summarizeCities(cities, opts = {}) {
  return cities.map((c) => ({ ...c, ...fareEconomics(c, opts) }));
}
