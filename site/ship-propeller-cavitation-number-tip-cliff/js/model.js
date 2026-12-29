export function compute({ diaM, rpm, shipKt, subM }) {
  const D = Math.max(1.0, Number(diaM));
  const N = Math.max(20, Number(rpm));
  const vShip = Math.max(1, Number(shipKt)) * 0.514444;
  const h = Math.max(1.0, Number(subM)); // shaft centerline immersion depth (m)
  const rho = 1025;    // seawater density (kg/m^3)
  const g = 9.81;
  const pAtm = 101325; // Pa
  const pVap = 2338;   // seawater vapor pressure at ~20C (Pa)
  const sigmaCrit = 0.30; // typical merchant blade-tip cavitation inception threshold
  const vRot = (Math.PI * D * N) / 60;
  const vTipMs = Math.hypot(vShip, vRot);
  const pHead = pAtm + rho * g * h - pVap;
  const sigma = pHead / (0.5 * rho * vTipMs * vTipMs);
  // Maximum cavitation-free RPM where sigma == sigmaCrit
  const vTipMaxSq = pHead / (0.5 * rho * sigmaCrit);
  const vRotMax = Math.sqrt(Math.max(0, vTipMaxSq - vShip * vShip));
  const maxSafeRpm = (vRotMax * 60) / (Math.PI * D);
  const marginRatio = sigma / sigmaCrit;
  return { vTipMs, sigma, maxSafeRpm, marginRatio };
}
