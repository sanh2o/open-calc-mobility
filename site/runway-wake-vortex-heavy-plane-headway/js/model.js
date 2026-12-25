export function headwaySec(nm, kts) {
  return (nm / Math.max(60, kts)) * 3600;
}
export function runwayCap(nm, kts) {
  return 3600 / headwaySec(nm, kts);
}
export function capacityDropPct(baseNm, baseKts, wakeNm, wakeKts) {
  return 1 - runwayCap(wakeNm, wakeKts) / runwayCap(baseNm, baseKts);
}
