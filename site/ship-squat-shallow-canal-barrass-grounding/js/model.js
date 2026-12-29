export function compute({ blockCoef, blockage, speedKts, staticUkcM }) {
  const cb = Math.max(0.45, Math.min(0.92, Number(blockCoef)));
  const s = Math.max(0.02, Math.min(0.45, Number(blockage)));
  const v = Math.max(1, Number(speedKts));
  const ukc0 = Math.max(0.2, Number(staticUkcM));
  // Barrass III confined-channel empirical squat formula (meters)
  const squatM = (cb * Math.pow(s, 0.81) * Math.pow(v, 2.08)) / 30;
  const dynamicUkcM = ukc0 - squatM;
  const grounded = dynamicUkcM <= 0 ? 1 : 0;
  const maxSafeKts = Math.pow((30 * ukc0) / (cb * Math.pow(s, 0.81)), 1 / 2.08);
  return { squatM, dynamicUkcM, grounded, maxSafeKts };
}
