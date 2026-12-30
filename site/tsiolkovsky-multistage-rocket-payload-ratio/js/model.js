export function compute({ deltaV, isp, stages, structFracPct }) {
  const dv = Math.max(500, Number(deltaV));
  const I = Math.max(200, Number(isp));
  const n = Math.max(1, Math.min(4, Math.round(Number(stages))));
  const eps = Math.max(0.03, Math.min(0.2, Number(structFracPct) / 100));
  const g0 = 9.80665;
  const ve = I * g0;
  const stageDv = dv / n;
  const stageMR = Math.exp(stageDv / ve);
  // Payload ratio per stage lambda_s = (1/stageMR - eps) / (1 - eps)
  const stagePay = (1 / stageMR - eps) / (1 - eps);
  const totalPayFrac = stagePay > 0 ? Math.pow(stagePay, n) : 0;
  const feasible = stagePay > 0 ? 1 : 0;
  return { stageMR, stagePayPct: stagePay * 100, totalPayPct: totalPayFrac * 100, feasible };
}
