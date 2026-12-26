export function parkingAreaSqm(stalls, sqmPerStall = 30) {
  return Math.max(0, stalls) * sqmPerStall;
}
export function parkingToFloorRatio(stalls, unitSqm, sqmPerStall = 30) {
  return parkingAreaSqm(stalls, sqmPerStall) / Math.max(1e-6, unitSqm);
}
