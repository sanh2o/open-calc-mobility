export function pressureKpa(hM) { return 9.80665 * Math.max(0, hM); }
export function pressurePsi(hM) { return pressureKpa(hM) / 6.894757; }
export function energyKwh(hM, volM3 = 1000) { return (volM3 * 1000 * 9.80665 * Math.max(0, hM)) / 3.6e6; }
