export function dropsPerHour(distKm, speedKmh, parkSec, handoffSec = 35) {
  const driveSec = (distKm / Math.max(1, speedKmh)) * 3600;
  return 3600 / (driveSec + parkSec + handoffSec);
}
export function breakevenDistKm(vanKmh, bikeKmh, vanParkS, bikeParkS) {
  const diffPark = vanParkS - bikeParkS;
  const invSpeedDiff = 3600 / bikeKmh - 3600 / vanKmh;
  if (diffPark <= 0 || invSpeedDiff <= 0) return 0;
  return diffPark / invSpeedDiff;
}
