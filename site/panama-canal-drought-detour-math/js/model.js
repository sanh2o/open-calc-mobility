export function monthlyDetour(d, { transitsDay = d.drought_transits_day, fuelUsdT = d.fuel_usd_t } = {}) {
  const displacedDay = Math.max(0, d.normal_transits_day - transitsDay);
  const vesselsMo = displacedDay * 30;
  const detourDays = d.detour_nm / (d.speed_kt * 24);
  const vesselDaysMo = vesselsMo * detourDays;
  const extraFuelT = vesselDaysMo * d.fuel_t_day;
  const costFuelM = (extraFuelT * fuelUsdT) / 1e6;
  const costCharterM = (vesselDaysMo * d.charter_usd_day) / 1e6;
  const co2Kt = (extraFuelT * d.co2_per_t_fuel) / 1e3;
  return { displacedDay, vesselsMo, detourDays, vesselDaysMo, extraFuelT, costFuelM, costCharterM, totalUsdM: costFuelM + costCharterM, co2Kt };
}
