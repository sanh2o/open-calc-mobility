export function rollForceKN(tonnes, crr) {
  return (Math.max(0, tonnes) * 1000 * 9.81 * Math.max(0, crr)) / 1000;
}
export function rollPowerKW(tonnes, kmh, crr) {
  return rollForceKN(tonnes, crr) * (Math.max(0, kmh) / 3.6);
}
