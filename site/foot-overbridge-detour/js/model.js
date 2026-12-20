export function fobEquivalence(profile, { hM = 6.0, spanM = 30, atGradeM = 18, signalWaitS = 40, ramp = false } = {}) {
  const crFlat = 3.4; // J/(kg*m) Minetti (2002)
  const crUp = 16.5 * (profile.climb_mult || 1.0); // vertical+horizontal climb equivalent per m vertical
  const crDown = 2.6;
  const steps = Math.round(hM / 0.15);
  const runM = ramp ? hM * 12 : steps * 0.30;
  const fobEnergyJkg = (runM * crFlat * 0.25 + hM * crUp) + spanM * crFlat + (runM * crFlat * 0.25 + hM * crDown);
  const flatEnergyDetourM = fobEnergyJkg / crFlat;
  const stairTimeS = ramp ? (2 * runM) / profile.climb_speed : (hM / 0.15 * 0.33 / profile.climb_speed) + (hM / 0.15 * 0.33 / profile.desc_speed);
  const fobTimeS = stairTimeS + spanM / profile.flat_speed;
  const gradeTimeS = atGradeM / profile.flat_speed + signalWaitS;
  const gradeEnergyDetourM = atGradeM;
  return {
    steps,
    flatEnergyDetourM,
    energyRatio: flatEnergyDetourM / Math.max(1, gradeEnergyDetourM),
    fobTimeS,
    gradeTimeS,
    timeDeltaS: fobTimeS - gradeTimeS,
    usesFobLikelihood: Math.max(0.05, Math.min(0.95, 1 / (1 + Math.exp(0.08 * (flatEnergyDetourM - 110))))),
  };
}
