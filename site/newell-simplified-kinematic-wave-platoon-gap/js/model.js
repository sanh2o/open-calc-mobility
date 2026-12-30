export function compute({ tauSec = 1.2, jamSpaceM = 7, vFreeKph = 90 } = {}) {
  const tau = Math.max(0.25, Number.isFinite(Number(tauSec)) ? Number(tauSec) : 1.2);
  const d = Math.max(4, Number.isFinite(Number(jamSpaceM)) ? Number(jamSpaceM) : 7);
  const vf = Math.max(20, Number.isFinite(Number(vFreeKph)) ? Number(vFreeKph) : 90) / 3.6;
  const waveMs = d / tau;
  const waveKph = waveMs * 3.6;
  // Exact triangular FD capacity qMax = 1 / (tau + d / vf) veh/s
  const qMaxVph = 3600 / (tau + d / vf);
  const headwaySec = 3600 / qMaxVph;
  return { waveKph, qMaxVph, headwaySec, critSpaceM: d + vf * tau };
}
