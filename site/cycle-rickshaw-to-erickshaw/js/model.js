export function erickshawEmissions(kwhKm, gridKgKwh = 0.727) {
  return kwhKm * gridKgKwh * 1000; // g CO2 / km
}
export function modeSummary(modes, { gridKgKwh = 0.727, fleetM = 1.5 } = {}) {
  return modes.map((m) => {
    const gCo2Km = m.id === 'erickshaw' ? erickshawEmissions(m.kwh_km, gridKgKwh) : m.g_co2_km;
    const annualFleetT = m.id === 'erickshaw' ? (gCo2Km * m.km_day * 300 * fleetM * 1e6) / 1e6 : (gCo2Km * m.km_day * 300 * m.fleet_m * 1e6) / 1e6;
    const annualDriverHrsKm = m.km_day * 300;
    return { ...m, gCo2Km, annualFleetMt: annualFleetT / 1e6, annualDriverKm: annualDriverHrsKm };
  });
}
