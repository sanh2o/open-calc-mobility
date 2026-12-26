export function probableStops(nFloors, passengers = 10) {
  return nFloors * (1 - Math.pow((nFloors - 1) / nFloors, passengers));
}
export function roundTripTimeSec(nFloors, speedMs = 4, passengers = 10, floorHeightM = 3.5, stopOverheadSec = 10) {
  const s = probableStops(nFloors, passengers);
  const hAvg = nFloors * (1 - Math.pow(0.5, 1 / Math.max(1, passengers)));
  const travel = (2 * Math.max(1, nFloors * 0.85) * floorHeightM) / Math.max(0.5, speedMs);
  const doors = (s + 1) * stopOverheadSec + 2.4 * passengers;
  return travel + doors + 0 * hAvg;
}
export function handlingCap5Min(lifts, passengers, rttSec) {
  return (300 * lifts * passengers) / Math.max(1, rttSec);
}
