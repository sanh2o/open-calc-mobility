export function airDensityRatio(elevM, tempC) {
  const T0 = 288.15, L = 0.0065;
  const pRatio = Math.pow(1 - (L * elevM) / T0, 5.25588);
  const tRatio = (tempC + 273.15) / T0;
  return pRatio / tRatio; // rho / rho0
}
export function takeoffRollFactor(elevM, tempC, exp = 2.0) {
  return Math.pow(1 / airDensityRatio(elevM, tempC), exp);
}
export function densityAltitudeM(elevM, tempC) {
  const isaTemp = 15 - 0.0065 * elevM;
  return elevM + 36.6 * (tempC - isaTemp);
}
