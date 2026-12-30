export function compute({ knots = 12, cb = 0.80, confined = 1 } = {}) {
  const V = Math.max(1, Number.isFinite(Number(knots)) ? Number(knots) : 12);
  const c = Math.max(0.45, Math.min(0.92, Number.isFinite(Number(cb)) ? Number(cb) : 0.80));
  const conf = Math.max(1, Math.min(2, Number.isFinite(Number(confined)) ? Number(confined) : 1));
  const squatM = (conf * c * V * V) / 100;
  return { squatM, squatFt: squatM * 3.28084, safeUkcM: squatM + 0.5 };
}
