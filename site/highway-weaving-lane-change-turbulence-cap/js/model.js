export function compute({ lanes, lengthM, weavePct }) {
  const N = Math.max(2, Math.round(Number(lanes)));
  const L = Math.max(100, Number(lengthM));
  const vr = Math.max(0, Math.min(0.6, Number(weavePct) / 100));
  const baseCap = 2200; // pc/h/ln basic freeway
  // HCM-style weaving capacity reduction: steeper for short L and high weaving volume ratio VR
  const lenFactor = Math.min(1, 300 / L);
  const reduction = Math.min(0.50, 0.72 * vr * (0.55 + 0.75 * lenFactor));
  const capPerLane = baseCap * (1 - reduction);
  const totalCap = capPerLane * N;
  const lanesLost = N * reduction;
  return { capPerLane, totalCap, reduction, lanesLost };
}
