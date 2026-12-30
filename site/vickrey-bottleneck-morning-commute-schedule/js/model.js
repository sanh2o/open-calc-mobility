export function compute({ commuters = 6000, capPerHr = 2000, valTime = 15 } = {}) {
  const N = Math.max(500, Number(commuters) || 6000);
  const s = Math.max(500, Number(capPerHr) || 2000);
  const a = Math.max(5, Number(valTime) || 15);
  // Standard Arnott-de Palma-Lindsey ratios: beta = 0.6*alpha, gamma = 1.6*alpha
  const beta = 0.6 * a, gamma = 1.6 * a;
  const delta = (beta * gamma) / (beta + gamma); // harmonic-ish schedule cost factor
  const rushHrs = N / s;
  const schedCostTotal = 0.5 * delta * N * rushHrs;
  // Without toll: queue cost === schedule delay cost! Total = 2 * schedCostTotal
  const queueWaste = schedCostTotal;
  const peakWaitMin = (queueWaste * 2 / (N * a)) * 60;
  const peakTollUsd = delta * rushHrs;
  return { rushHrs, peakWaitMin, queueWasteK: queueWaste / 1000, peakTollUsd };
}
