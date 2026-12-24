export function backupKm(nCars, lanesUsed = 1, spacingM = 7.5) {
  return (Math.max(0, nCars) / Math.max(1, lanesUsed)) * spacingM / 1000;
}
