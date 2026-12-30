export function compute({ aircraftCount, holdMinutes, burnKgPerMin }) {
  const n = Math.max(1, Math.round(Number(aircraftCount)));
  const min = Math.max(1, Number(holdMinutes));
  const rate = Math.max(15, Number(burnKgPerMin));
  const totalFuelT = (n * min * rate) / 1000;
  const co2T = totalFuelT * 3.16; // jet-A1 stoichiometric factor 3.16 kg CO2/kg fuel
  const fuelCostUsd = totalFuelT * 900; // ~$900/tonne jet fuel benchmark
  const perPlaneCo2Kg = min * rate * 3.16;
  return { totalFuelT, co2T, fuelCostUsd, perPlaneCo2Kg };
}
