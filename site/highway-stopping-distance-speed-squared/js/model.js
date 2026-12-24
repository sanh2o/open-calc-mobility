export function stopDistM(kmh, mu = 0.70, tReact = 1.5) {
  const v = Math.max(0, kmh) / 3.6;
  return v * tReact + (v * v) / (2 * Math.max(0.05, mu) * 9.81);
}
export function brakeOnlyM(kmh, mu = 0.70) {
  const v = Math.max(0, kmh) / 3.6;
  return (v * v) / (2 * Math.max(0.05, mu) * 9.81);
}
