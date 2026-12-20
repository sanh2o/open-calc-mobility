export function heliComparison(d, roadMin, { pax = 2 } = {}) {
  const heliMin = d.heli_flight_min + d.heli_access_min;
  const savedMin = roadMin - heliMin;
  const heliUsd = d.heli_charter_usd / Math.max(1, pax);
  const extraUsd = heliUsd - d.car_cost_usd;
  const breakEvenWageUsdHr = savedMin > 0 ? extraUsd / (savedMin / 60) : Infinity;
  const heliCo2Pax = d.heli_total_co2_kg / Math.max(1, pax);
  const co2Mult = heliCo2Pax / d.car_co2_kg;
  return { roadMin, heliMin, savedMin, heliUsd, extraUsd, breakEvenWageUsdHr, heliCo2Pax, co2Mult };
}
