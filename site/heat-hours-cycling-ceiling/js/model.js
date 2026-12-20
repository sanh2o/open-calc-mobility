export function stullWetBulb(T, rh) {
  return (
    T * Math.atan(0.151977 * Math.sqrt(rh + 8.313659)) +
    Math.atan(T + rh) -
    Math.atan(rh - 1.676331) +
    0.00391838 * Math.pow(rh, 1.5) * Math.atan(0.023101 * rh) -
    4.686035
  );
}
export function approxWbgt(T, rh, solarBoost = 0) {
  const tw = stullWetBulb(T, rh);
  return 0.7 * tw + 0.3 * T + solarBoost;
}
export function cityHeatHours(city, { thresholdWbgt = 28.0, solarPeak = 2.5 } = {}) {
  const days = [31,28,31,30,31,30,31,31,30,31,30,31];
  let unsafeTotal = 0, unsafePeakCommute = 0, unsafeMorning = 0;
  for (let m = 0; m < 12; m++) {
    for (let h = 0; h < 24; h++) {
      // diurnal cosine curve: min at 05:00, max at 14:00
      const phase = Math.cos(((h - 14) / 24) * 2 * Math.PI);
      const frac = 0.5 * (1 + phase);
      const T = city.low_t[m] + frac * (city.peak_t[m] - city.low_t[m]);
      const rh = Math.min(95, city.rh_min[m] + (1 - frac) * 25);
      const sun = (h >= 8 && h <= 17) ? solarPeak * Math.sin(((h - 7) / 11) * Math.PI) : 0;
      const wbgt = approxWbgt(T, rh, sun);
      if (wbgt >= thresholdWbgt) {
        unsafeTotal += days[m];
        if ((h >= 8 && h <= 10) || (h >= 17 && h <= 19)) unsafePeakCommute += days[m];
        if (h >= 6 && h <= 8) unsafeMorning += days[m];
      }
    }
  }
  return { unsafeTotal, unsafeSharePct: (unsafeTotal / 8760) * 100, unsafePeakCommute, unsafeMorning, safeCommutePct: (1 - unsafePeakCommute / (6 * 365)) * 100 };
}
export function summarizeHeatCities(cities, opts = {}) {
  return cities.map((c) => ({ ...c, ...cityHeatHours(c, opts) }));
}
