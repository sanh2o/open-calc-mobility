export function compute({ speedKn, distNm, dispKt }) {
  const v = Math.max(6, Number(speedKn));
  const dist = Math.max(500, Number(distNm));
  const disp = Math.max(10, Number(dispKt)) * 1000; // tonnes
  const C = 580; // typical Admiralty coeff (disp^(2/3)*kn^3 / kW)
  const powerKw = (Math.pow(disp, 2 / 3) * Math.pow(v, 3)) / C;
  const days = dist / (v * 24);
  const fuelPerDayT = (powerKw * 0.00018 * 24); // SFOC ~180 g/kWh
  const totalFuelT = fuelPerDayT * days;
  return { powerMw: powerKw / 1000, days, fuelPerDayT, totalFuelT };
}
