export function pplPerMeterHr(pplHr, widthM) {
  return pplHr / Math.max(0.5, widthM);
}
export function equivMetersForDemand(demandPplHr, pplHr, widthM) {
  return demandPplHr / pplPerMeterHr(pplHr, widthM);
}
export function efficiencyVsCar(pplHr, widthM) {
  return pplPerMeterHr(pplHr, widthM) / pplPerMeterHr(1600, 3.5);
}
