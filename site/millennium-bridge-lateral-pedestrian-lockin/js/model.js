export function compute({ modalMassT, freqHz, dampingPct }) {
  const M = Math.max(50, Number(modalMassT)) * 1000; // kg
  const f = Math.max(0.3, Number(freqHz));
  const zeta = Math.max(0.001, Number(dampingPct) / 100);
  const k = 300; // Arup empirical lateral pedestrian feedback coeff N*s/m
  const structDamp = 4 * Math.PI * f * zeta * M;
  const criticalN = (8 * Math.PI * f * zeta * M) / k;
  const ratioAt200 = 200 / Math.max(1, criticalN);
  return { criticalN, structDampKn: structDamp / 1000, ratioAt200 };
}
