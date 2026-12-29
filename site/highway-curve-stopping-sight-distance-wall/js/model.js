export function compute({ speedKmh, radiusM, fric, clearAvailM }) {
  const v = Math.max(20, Number(speedKmh)) / 3.6;
  const R = Math.max(40, Number(radiusM));
  const f = Math.max(0.15, Math.min(0.65, Number(fric)));
  const mAvail = Math.max(1.0, Number(clearAvailM));
  const tReact = 2.5; // AASHTO Green Book perception-reaction time (s)
  const g = 9.81;
  const ssdM = v * tReact + (v * v) / (2 * g * f);
  const halfAngle = Math.min(Math.PI / 2, ssdM / (2 * R));
  const reqClearM = R * (1 - Math.cos(halfAngle));
  // Max sight distance available from barrier offset mAvail
  const availSsdM = 2 * R * Math.acos(Math.max(0, 1 - mAvail / R));
  // Solve v*tReact + v^2/(2*g*f) = availSsdM for safe sight-limited speed
  const vSafeMs = (-tReact + Math.sqrt(tReact * tReact + (2 * availSsdM) / (g * f))) * g * f;
  const safeSpeedKmh = vSafeMs * 3.6;
  const clearanceRatio = reqClearM / mAvail;
  return { ssdM, reqClearM, availSsdM, safeSpeedKmh, clearanceRatio };
}
