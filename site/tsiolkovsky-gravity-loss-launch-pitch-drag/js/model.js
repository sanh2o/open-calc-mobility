export function compute({ twRatio = 1.4, burnSec = 150, avgPitchDeg = 50 } = {}) {
  const tw = Math.max(1.02, Math.min(4.0, Number.isFinite(Number(twRatio)) ? Number(twRatio) : 1.4));
  const t = Math.max(20, Math.min(400, Number.isFinite(Number(burnSec)) ? Number(burnSec) : 150));
  const gam = Math.max(5, Math.min(90, Number.isFinite(Number(avgPitchDeg)) ? Number(avgPitchDeg) : 50)) * Math.PI / 180;
  const g = 9.80665;
  const gravLossMs = g * Math.sin(gam) * t * (1 / Math.sqrt(tw / 1.4));
  const totalBudgetMs = 7670 + gravLossMs + 150; // +~150 m/s aero drag typical
  const lossSharePct = (gravLossMs / totalBudgetMs) * 100;
  return { gravLossMs, totalBudgetMs, lossSharePct, netAccelG: tw - Math.sin(gam) };
}
