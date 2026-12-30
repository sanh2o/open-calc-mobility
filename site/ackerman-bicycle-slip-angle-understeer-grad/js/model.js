export function compute({ kUs = -2.0, wheelbaseM = 2.6, speedKph = 100 } = {}) {
  const k = Number.isFinite(Number(kUs)) ? Number(kUs) : -2.0; // deg/g
  const L = Math.max(1.2, Number.isFinite(Number(wheelbaseM)) ? Number(wheelbaseM) : 2.6);
  const v = Math.max(1, Number.isFinite(Number(speedKph)) ? Number(speedKph) : 100) / 3.6;
  const g = 9.80665;
  const kRad = k * Math.PI / 180; // rad / g => rad / (m/s^2) = kRad / g
  const denom = 1 + (kRad / (L * g)) * v * v;
  const yawGainRatio = denom > 0.05 ? 1 / denom : 20;
  const critKph = k < -0.05 ? Math.sqrt((L * g) / Math.abs(kRad)) * 3.6 : 999;
  const charKph = k > 0.05 ? Math.sqrt((L * g) / kRad) * 3.6 : 999;
  return { yawGainRatio, critKph, charKph, stable: denom > 0 ? 1 : 0 };
}
