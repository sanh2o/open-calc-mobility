export function compute({ ratioR2 = 20, detourRb = 50 } = {}) {
  const r2 = Math.max(1.5, Number(ratioR2) || 20);
  const rb = Math.max(r2 * 1.1, Number(detourRb) || 50);
  // Dimensionless units: r1 = 1, mu = 1, v1 = 1
  const h1 = Math.sqrt(2 * r2 / (1 + r2)) - 1;
  const h2 = Math.sqrt(1 / r2) * (1 - Math.sqrt(2 / (1 + r2)));
  const hohmannDv = Math.abs(h1) + Math.abs(h2);

  const b1 = Math.sqrt(2 * rb / (1 + rb)) - 1;
  const b2 = Math.sqrt(2 * r2 / (rb * (rb + r2))) - Math.sqrt(2 / (rb * (1 + rb)));
  const b3 = Math.sqrt(1 / r2) - Math.sqrt(2 * rb / (r2 * (rb + r2)));
  const biDv = Math.abs(b1) + Math.abs(b2) + Math.abs(b3);
  const savedPct = ((hohmannDv - biDv) / hohmannDv) * 100;
  return { hohmannDv, biDv, savedPct: savedPct === 0 ? 0 : savedPct, biWins: biDv < hohmannDv ? 1 : 0 };
}
