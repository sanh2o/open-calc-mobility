export function rttSec(floors, speedMs = 5, stops = 6) {
  return (2 * floors * 3.8) / Math.max(1, speedMs) + stops * 10;
}
export function shaftsNeeded(floors, pplPerFloor = 100, speedMs = 5, cabCap = 14) {
  const peak5Min = floors * pplPerFloor * 0.12;
  const rtt = rttSec(floors, speedMs, Math.min(10, Math.round(floors / 6 + 3)));
  const capPerCar5Min = (300 / rtt) * cabCap;
  return Math.ceil(peak5Min / Math.max(1, capPerCar5Min));
}
export function coreSharePct(floors, floorAreaM2 = 1500, speedMs = 5) {
  return Math.min(95, (shaftsNeeded(floors, 100, speedMs) * 6.5) / floorAreaM2 * 100);
}
