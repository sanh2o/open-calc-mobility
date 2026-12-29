export function compute({ tensionKn, massKgM, trainKmh }) {
  const T = Math.max(5, Number(tensionKn)) * 1000; // N
  const mL = Math.max(0.5, Number(massKgM)); // kg/m
  const v = Math.max(50, Number(trainKmh));
  const waveMs = Math.sqrt(T / mL);
  const waveKmh = waveMs * 3.6;
  const beta = v / waveKmh;
  const safeMaxKmh = 0.70 * waveKmh; // EN 50119 / UIC operational ceiling
  // Dynamic Doppler amplification factor 1 / (1 - beta^2), capped for display near resonance
  const dynAmp = beta < 0.98 ? 1 / (1 - beta * beta) : 25.0;
  return { waveKmh, beta, safeMaxKmh, dynAmp };
}
