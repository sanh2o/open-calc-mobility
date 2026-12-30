export function compute({ trueWindKn, twaDeg, dragAngleDeg }) {
  const vw = Math.max(1, Number(trueWindKn));
  const gamma = (Math.max(20, Math.min(175, Number(twaDeg))) * Math.PI) / 180;
  const beta = (Math.max(5, Math.min(50, Number(dragAngleDeg))) * Math.PI) / 180;
  // Optimal sail/hull triangle: Vb/Vw = sin(gamma - beta) / sin(beta)
  const mult = Math.max(0.1, Math.sin(gamma - beta) / Math.sin(beta));
  const boatKn = vw * mult;
  // Apparent wind speed from law of cosines
  const appWindKn = Math.sqrt(vw * vw + boatKn * boatKn + 2 * vw * boatKn * Math.cos(gamma));
  return { mult, boatKn, appWindKn, vmgDownwindKn: -boatKn * Math.cos(gamma) };
}
