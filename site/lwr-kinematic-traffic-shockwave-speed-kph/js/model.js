function flowOf(k, vf, kJam) {
  return vf * k * (1 - k / kJam);
}
export function compute({ k1 = 40, k2 = 100, vf = 100, kJam = 120 } = {}) {
  const kj = Math.max(40, Number.isFinite(Number(kJam)) ? Number(kJam) : 120);
  const v = Math.max(20, Number.isFinite(Number(vf)) ? Number(vf) : 100);
  const d1 = Math.max(0, Math.min(kj, Number.isFinite(Number(k1)) ? Number(k1) : 40));
  const d2 = Math.max(0, Math.min(kj, Number.isFinite(Number(k2)) ? Number(k2) : 100));
  const q1 = flowOf(d1, v, kj);
  const q2 = flowOf(d2, v, kj);
  const waveKph = Math.abs(d2 - d1) < 1e-6 ? v * (1 - (2 * d1) / kj) : (q2 - q1) / (d2 - d1);
  return { waveKph, q1Vph: q1, q2Vph: q2, backward: waveKph < 0 ? 1 : 0 };
}
