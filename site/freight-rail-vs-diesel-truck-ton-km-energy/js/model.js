export function shipmentMj(tons, km, mjTkm) {
  return Math.max(0, tons) * Math.max(0, km) * mjTkm;
}
export function shipmentDieselLiters(tons, km, mjTkm) {
  return shipmentMj(tons, km, mjTkm) / 36.0; // ~36 MJ/L diesel LHV
}
export function shipmentCo2Kg(tons, km, co2GTkm) {
  return (Math.max(0, tons) * Math.max(0, km) * co2GTkm) / 1000;
}
