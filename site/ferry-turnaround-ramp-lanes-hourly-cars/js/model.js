export function ferryCycle(cars, sailMin, unloadSec, loadSec, lanes, tieMin = 4) {
  const turnMin = tieMin + (cars * (unloadSec + loadSec)) / (Math.max(1, lanes) * 60);
  const oneWayCycleMin = sailMin + turnMin;
  const carsPerHr = (cars * 60) / oneWayCycleMin;
  const utilPct = sailMin / oneWayCycleMin;
  return { turnMin, oneWayCycleMin, carsPerHr, utilPct };
}
