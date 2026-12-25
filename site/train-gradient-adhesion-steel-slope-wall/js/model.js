// Resistance in N per metric ton (1000 kg)
export function railGradeResistanceN(gradePct) {
  return 1000 * 9.80665 * (gradePct / 100);
}
export function totalRailResistanceN(gradePct, flatNPerTon = 25) {
  return flatNPerTon + railGradeResistanceN(gradePct);
}
export function maxHaulRatio(mu, locoTons, gradePct, flatNPerTon = 25) {
  const tractiveN = mu * locoTons * 1000 * 9.80665;
  const totalTons = tractiveN / totalRailResistanceN(gradePct, flatNPerTon);
  return Math.max(0, totalTons / locoTons - 1);
}
