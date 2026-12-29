export function compute({ lengthKm, airVelMs, areaM2, frictionF }) {
  const L = Math.max(0.2, Number(lengthKm)) * 1000;
  const v = Math.max(0.5, Number(airVelMs));
  const A = Math.max(20, Number(areaM2));
  const f = Math.max(0.01, Number(frictionF));
  const rho = 1.225;
  const zeta = 1.5; // portal entry + exit minor loss coefficient
  const eta = 0.65; // installed jet-fan system efficiency
  const dh = Math.sqrt((4 * A) / Math.PI);
  const deltaPa = (zeta + f * (L / dh)) * 0.5 * rho * v * v;
  const thrustKn = (deltaPa * A) / 1000;
  const powerKw = (deltaPa * A * v) / (eta * 1000);
  const jetFansNeeded = Math.ceil(thrustKn / 1.2); // typical 1.2 kN ceiling jet fan
  return { dh, deltaPa, thrustKn, powerKw, jetFansNeeded };
}
