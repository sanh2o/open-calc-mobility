export function compute({ powerW, cadenceRpm, crankMm }) {
  const P = Math.max(50, Number(powerW));
  const rpm = Math.max(30, Number(cadenceRpm));
  const L = Math.max(140, Number(crankMm)) / 1000; // meters
  const omega = (2 * Math.PI * rpm) / 60;
  const torqueNm = P / omega;
  const avgTangForceN = torqueNm / L;
  // Peak downstroke force ~pi/2 * average tangential force (sinusoidal stroke on one side)
  const peakForceN = avgTangForceN * (Math.PI / 2);
  const strokesPerHr = rpm * 60;
  return { torqueNm, avgTangForceN, peakForceN, strokesPerHr };
}
